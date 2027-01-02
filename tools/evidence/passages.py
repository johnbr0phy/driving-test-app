"""Fetch a public document once per verification run and locate verbatim passages.

The caller and independent reader check the authority of each source. A match
here confirms the words exist, not that they establish the answer.
"""
import hashlib
import http.client
import ipaddress
import json
from pathlib import Path
import re
import socket
import subprocess
import sys
import threading
import time
import unicodedata
from html.parser import HTMLParser
from urllib.request import getproxies
from urllib.parse import quote as encode_path, urldefrag, urljoin, urlsplit

import bwb
import rechtspraak

MAX_BYTES = 32 * 1024 * 1024
# Allow illustrated survey manuals. The extracted text still has the smaller cap.
MAX_PDF_BYTES = 40 * 1024 * 1024
MAX_CACHE_BYTES = 128 * 1024 * 1024
MIN_QUOTE = 20
# Failures on the source's side, never in the citation. HTTP 404 and 410 stay
# hard failures, because a moved page needs a new citation.
_TRANSIENT = re.compile(r"source timed out|source exceeds size or time limit|incomplete source body"
                        r"|source returned HTTP (403|408|425|429|5\d\d)")


class Unreachable(ValueError):
    """The source could not be fetched. Nothing about the quote was checked."""


class RateLimited(ValueError):
    """HTTP 429. The site answered and asked this client to slow down."""

    def __init__(self, retry_after):
        super().__init__("source returned HTTP 429")
        text = (retry_after or "").strip()
        self.delay = int(text) if re.fullmatch(r"[0-9]{1,6}", text) else 60


# After a 429, wait as long as the site asks, then keep to a slower pace for the
# rest of the run. codes.ohio.gov asks for 60 seconds and allows about one page a
# second (measured Jan 2 2027). A bank can cite 70 of its pages.
SLOW_PACE = 1.5
MAX_RATE_WAIT = 180  # seconds per host and run, then the source counts as unreachable


# Bot-check pages that some sites serve to CI runners in place of the document.
# A short page with one of these phrases is the site's gate, not the source.
_CHALLENGE = re.compile(r"request is being verified|checking your browser|verify you are human"
                        r"|just a moment\.\.\.|attention required!? \| cloudflare", re.IGNORECASE)


# MediaWiki footers count page views, so the text changes on every refresh of
# the counter. Drop that sentence so a review binds to the page content.
_VIEW_COUNT = re.compile(r" ?This page has been accessed [\d,.]+ times\.")


def _challenge(text):
    return len(text) < 1000 and _CHALLENGE.search(text) is not None


def _transient(error):
    if isinstance(error, (OSError, http.client.HTTPException)):
        return True
    return isinstance(error, ValueError) and _TRANSIENT.fullmatch(str(error)) is not None


def normalize(text: str) -> str:
    """Keep digits, case, symbols and punctuation significant."""
    return " ".join(unicodedata.normalize("NFC", text).split())


class _HTML(HTMLParser):
    # Preserve words split across inline tags, and boundaries between cells.
    blocks = set("address article aside blockquote br caption dd div dl dt fieldset figcaption figure "
                 "footer form h1 h2 h3 h4 h5 h6 header hr li main nav ol p pre section table td th tr ul".split())
    inert = {"head", "script", "style", "template", "noscript"}

    def __init__(self):
        super().__init__()
        self.parts = []
        self.ignore = []

    def handle_starttag(self, tag, attrs):
        if tag in self.inert:
            self.ignore.append(tag)
        elif tag in self.blocks and not self.ignore:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if self.ignore and self.ignore[-1] == tag:
            self.ignore.pop()
        elif tag in self.blocks and not self.ignore:
            self.parts.append(" ")

    def handle_data(self, data):
        if not self.ignore:
            self.parts.append(data)


def _extract(body, kind, charset):
    if kind == "application/pdf":
        try:
            body = subprocess.run(
                ["pdftotext", "-q", "-enc", "UTF-8", "-", "-"], input=body,
                stdout=subprocess.PIPE, timeout=30, check=True,
            ).stdout
        except (OSError, subprocess.SubprocessError) as error:
            raise ValueError("cannot extract PDF, check pdftotext and the document") from error
        if len(body) > MAX_BYTES:
            raise ValueError("PDF text too large")
        return body.decode("utf-8")
    if kind not in {"text/plain", "text/html", "application/xhtml+xml"}:
        raise ValueError("unsupported source type")
    # Some enactments declare their encoding only in a legacy HTML meta tag.
    # Give the HTTP charset and any UTF-8 BOM precedence. Never guess on failure.
    if kind == "text/html" and not charset and re.match(
        rb'''\s*<html>\s*<head>\s*<meta\s+http-equiv=["']content-type["']\s+'''
        rb'''content=["']text/html;\s*charset=windows-1252["']\s*/?>''', body[:1024], re.I
    ):
        charset = "cp1252"
    text = body.decode(charset or "utf-8-sig")
    if kind == "text/plain":
        return text
    parser = _HTML()
    parser.feed(text)
    parser.close()
    return "".join(parser.parts)


def _target(url):
    if not isinstance(url, str) or any(c.isspace() or ord(c) < 32 for c in url) or "\\" in url:
        raise ValueError("invalid source URL")
    parts = urlsplit(url)
    if (parts.scheme != "https" or not parts.hostname or parts.username is not None
            or parts.port not in (None, 443) or "%" in parts.hostname):
        raise ValueError("use a public HTTPS source on port 443 without credentials")
    return parts


def _addresses(host):
    # Public resolvers can briefly return no records. Validate the full answer
    # after every lookup, and never retry a rejected address.
    for attempt in range(3):
        try:
            records = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
            break
        except socket.gaierror as error:
            if attempt == 2 or error.errno not in (socket.EAI_AGAIN, socket.EAI_NONAME):
                raise
            time.sleep(0.25 * (attempt + 1))
    addresses = []
    for _, _, _, _, sockaddr in records:
        ip = ipaddress.ip_address(sockaddr[0])
        if (not ip.is_global or ip.is_multicast or ip.is_reserved or
                (ip.version == 6 and (ip.is_site_local or ip.sixtofour or ip.teredo))):
            raise ValueError("source address is not public")
        addresses.append(str(ip))
    if not addresses:
        raise ValueError("no public source address")
    return addresses


class _HTTPS(http.client.HTTPSConnection):
    def connect(self):
        # Pin the actual connection to a checked IP. A second lookup of the
        # hostname could return a private address. Keep the hostname for TLS.
        for address in _addresses(self.host)[:2]:
            try:
                raw = socket.create_connection((address, 443), self.timeout)
                break
            except OSError as error:
                last = error
        else:
            raise last
        with raw:
            self.sock = self._context.wrap_socket(raw, server_hostname=self.host)


def _managed_destination(proxy, host):
    """The restricted Cloud proxy resolves its approved public hosts remotely."""
    if not re.fullmatch(r"[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}", host) or host.endswith(".localhost"):
        return False
    try:
        policy = json.loads(Path("/etc/codex/network-policy.json").read_text())
        network = policy["http_network_policy"]
        return (proxy == policy["http_proxy"] and network["type"] == "restricted"
                and {"host": host} in network["egress_rules"])
    except (OSError, ValueError, KeyError, TypeError):
        return False


def _connection(host):
    host = host.encode("idna").decode()
    proxy = getproxies().get("https")
    if not proxy:
        return _HTTPS(host, port=443, timeout=12)
    # A managed runner may require CONNECT. Trust only the machine's proxy
    # configuration, never a value from a bank, redirect or source manifest.
    parsed = urlsplit(proxy)
    if parsed.scheme != "http" or not parsed.hostname or parsed.username is not None:
        raise ValueError("unsupported HTTPS proxy")
    # On restricted Cloud runners DNS is available only through CONNECT.
    # Keep the local address check for every other proxy and destination.
    try:
        _addresses(host)
    except socket.gaierror as error:
        if error.errno != socket.EAI_AGAIN or not _managed_destination(proxy, host):
            raise
    conn = http.client.HTTPSConnection(parsed.hostname, parsed.port or 80, timeout=12)
    conn.set_tunnel(host, 443)
    return conn


def _pmc_text(parts, body, kind, charset, redirects):
    """The NIH open data bucket serves versioned plain text as binary/octet-stream."""
    match = re.fullmatch(r"/(PMC[1-9][0-9]*)\.([1-9][0-9]*)/\1\.\2\.txt", parts.path)
    if (not match or redirects or parts.query or kind not in {"binary/octet-stream", "text/plain"}
            or (charset and charset.lower() != "utf-8")):
        raise ValueError("expected a direct, versioned PMC text file")
    text = body.decode("utf-8")
    if any(ord(char) < 32 and char not in "\n\r\t" for char in text):
        raise ValueError("unexpected control character in PMC text")
    # Check the article metadata block, never a mention in the bibliography.
    journal, marker, article = text.lstrip().partition("\nARTICLE INFORMATION\n")
    metadata = article.partition("\n\n")[0].splitlines()
    if (not journal.startswith("JOURNAL INFORMATION\n") or not marker
            or [s for s in metadata if s.startswith("PMCID:")] != ["PMCID: " + match[1]]
            or [s for s in metadata if s.startswith("Article version:")] != ["Article version: " + match[2]]):
        raise ValueError("PMC article or version does not match the URL")
    return body, "text/plain", "utf-8"


def _download(url):
    original = _target(url)
    pmc = original.hostname == "pmc-oa-opendata.s3.amazonaws.com" and original.path.endswith(".txt")
    legislative = bwb.is_consolidation(original)
    judgment = rechtspraak.is_endpoint(original)
    deadline = time.monotonic() + 45
    redirects = retries = 0
    while redirects < 5:
        parts = _target(url)
        if parts.hostname != original.hostname:
            raise ValueError("cross-host redirect, cite the final official URL directly")
        path = (parts.path or "/") + ("?" + parts.query if parts.query else "")
        path = encode_path(path, safe="/%?=&+:@,;!$'()*~-._[]")
        if time.monotonic() > deadline:
            raise ValueError("source timed out")
        conn = _connection(original.hostname)
        try:
            conn.request("GET", path, headers={"User-Agent": "Tigertest source verification/1.0"})
            with conn.getresponse() as response:
                if response.status in (301, 302, 303, 307, 308):
                    if pmc:
                        raise ValueError("cite the PMC text URL directly")
                    if legislative:
                        raise ValueError("cite the dated legislative URL directly")
                    if judgment:
                        raise ValueError("cite the judgment URL directly")
                    url = urljoin(url, response.getheader("Location") or "")
                    redirects += 1
                    continue
                if response.status in (502, 503, 504) and retries < 2:
                    delay = response.getheader("Retry-After")
                    if delay is None:
                        delay = str(2 ** retries)
                    if (delay.isascii() and delay.isdigit() and len(delay) <= 2
                            and time.monotonic() + int(delay) < deadline):
                        retries += 1
                        time.sleep(int(delay))
                        continue
                if response.status == 429:
                    raise RateLimited(response.getheader("Retry-After"))
                if response.status != 200:
                    raise ValueError(f"source returned HTTP {response.status}")
                if response.getheader("Content-Encoding", "identity").lower() != "identity":
                    raise ValueError("unsupported source encoding")
                expected = response.length
                if expected is not None and expected > MAX_PDF_BYTES:
                    raise ValueError("source too large")
                body = bytearray()
                while chunk := response.read1(65536):
                    body.extend(chunk)
                    limit = MAX_PDF_BYTES if body.startswith(b"%PDF-") else MAX_BYTES
                    if len(body) > limit or time.monotonic() > deadline:
                        raise ValueError("source exceeds size or time limit")
                if expected is not None and len(body) != expected:
                    raise ValueError("incomplete source body")
                kind = "application/pdf" if body.startswith(b"%PDF-") else response.headers.get_content_type()
                if parts.hostname == "pmc-oa-opendata.s3.amazonaws.com" and parts.path.endswith(".txt"):
                    return _pmc_text(parts, body, kind, response.headers.get_content_charset(), redirects)
                if judgment or rechtspraak.is_endpoint(parts):
                    if redirects or kind not in {"application/xml", "text/xml"}:
                        raise ValueError("expected a direct judgment XML document")
                if legislative or kind in {"application/xml", "text/xml"} or bwb.is_consolidation(parts):
                    if redirects:
                        raise ValueError("cite the dated legislative URL directly")
                    if kind not in {"application/xml", "text/xml"}:
                        raise ValueError("expected a legislative XML document")
                return body, kind, response.headers.get_content_charset()
        except TimeoutError:
            # Retry a dropped connection once, within the original deadline.
            # Always start a fresh GET. Never retain a partial response.
            if retries or time.monotonic() + 12 >= deadline:
                raise
            retries += 1
        finally:
            conn.close()
    raise ValueError("too many source redirects")


class Sources:
    def __init__(self):
        self.docs = {}
        self.cache_bytes = 0
        self.cache_lock = threading.Lock()
        self.host_locks = {}
        self.failures = {}
        self.limited = {}  # host: (seconds waited after 429s, time of the next request or None)

    def _fetch(self, url, host):
        """Download at the pace the site asks for. The caller holds the host's lock."""
        while True:
            waited, ready = self.limited.get(host, (0, 0))
            if ready is None:
                raise RateLimited(None)  # out of time, so stop asking this site
            pause = ready - time.monotonic()
            if pause > 0:
                time.sleep(pause)
            try:
                result = _download(url)
            except RateLimited as error:
                delay = max(error.delay, SLOW_PACE)
                if waited + delay > MAX_RATE_WAIT:
                    self.limited[host] = (waited, None)
                    raise
                self.limited[host] = (waited + delay, time.monotonic() + delay)
                continue
            if host in self.limited:
                self.limited[host] = (waited, time.monotonic() + SLOW_PACE)
            return result

    def document(self, url: str) -> tuple[str, str]:
        _target(url)
        url = urldefrag(url).url
        # Fetch at most one document per authority at a time, including when
        # several rows cite the same source. Keep network I/O outside cache_lock.
        host = urlsplit(url).hostname
        with self.cache_lock:
            host_lock = self.host_locks.setdefault(host, threading.Lock())
        with host_lock:
            with self.cache_lock:
                if url in self.failures:
                    kind, message = self.failures[url]
                    raise kind(message)
                if url in self.docs:
                    return self.docs[url]
            fetching = True
            try:
                body, kind, charset = self._fetch(url, host)
                fetching = False
                if kind in {"application/xml", "text/xml"}:
                    parts = _target(url)
                    source = rechtspraak if rechtspraak.is_endpoint(parts) else bwb
                    text = normalize(source.extract(body, parts))
                else:
                    text = normalize(_extract(body, kind, charset))
                text = _VIEW_COUNT.sub("", text)
                if _challenge(text):
                    raise Unreachable("source served a bot check")
                if not text:
                    raise ValueError("empty source text")
                # Different Poppler releases can order the same page differently.
                # Bind the review to every byte of the PDF, including diagrams.
                # Each quote must still occur in the current extraction.
                fingerprint = hashlib.sha256(body if kind == "application/pdf" else text.encode()).hexdigest()
                # Keep interleaved citations to many manuals affordable in one
                # run. No documents or decisions are cached across runs.
                with self.cache_lock:
                    self._remember(url, text, fingerprint)
                return text, fingerprint
            except (OSError, http.client.HTTPException, ValueError, LookupError, AssertionError) as error:
                message = f"cannot verify source on {host} ({error})"
                kind = Unreachable if isinstance(error, Unreachable) or (fetching and _transient(error)) else ValueError
                with self.cache_lock:
                    self.failures[url] = kind, message
                raise kind(message) from error

    def _remember(self, key, text, fingerprint):
        size = sys.getsizeof(text)
        if size > MAX_CACHE_BYTES:
            return
        while self.cache_bytes + size > MAX_CACHE_BYTES or len(self.docs) >= 512:
            old, _ = self.docs.pop(next(iter(self.docs)))
            self.cache_bytes -= sys.getsizeof(old)
        self.docs[key] = text, fingerprint
        self.cache_bytes += size

    def verify(self, url: str, quote: str) -> str:
        quote = normalize(quote) if isinstance(quote, str) else ""
        if len(quote) < MIN_QUOTE:
            raise ValueError(f"quote at least {MIN_QUOTE} characters of source text")
        text, digest = self.document(url)
        if quote not in text:
            raise ValueError("quotation absent from source")
        return digest
