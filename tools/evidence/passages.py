"""Fetch a public document once per verification run and locate verbatim passages.

The caller and independent reader check the authority of each source. A match
here confirms the words exist, not that they establish the answer.
"""
import hashlib
import http.client
import ipaddress
import socket
import subprocess
import time
import unicodedata
from html.parser import HTMLParser
from urllib.request import getproxies
from urllib.parse import quote as encode_path, urldefrag, urljoin, urlsplit

import bwb

MAX_BYTES = 32 * 1024 * 1024
MIN_QUOTE = 20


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
    records = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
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
    _addresses(host)
    conn = http.client.HTTPSConnection(parsed.hostname, parsed.port or 80, timeout=12)
    conn.set_tunnel(host, 443)
    return conn


def _download(url):
    original = _target(url)
    legislative = bwb.is_consolidation(original)
    deadline = time.monotonic() + 45
    for redirects in range(5):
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
                    if legislative:
                        raise ValueError("cite the dated legislative URL directly")
                    url = urljoin(url, response.getheader("Location") or "")
                    continue
                if response.status != 200:
                    raise ValueError(f"source returned HTTP {response.status}")
                if response.getheader("Content-Encoding", "identity").lower() != "identity":
                    raise ValueError("unsupported source encoding")
                expected = response.length
                if expected is not None and expected > MAX_BYTES:
                    raise ValueError("source too large")
                body = bytearray()
                while chunk := response.read1(65536):
                    body.extend(chunk)
                    if len(body) > MAX_BYTES or time.monotonic() > deadline:
                        raise ValueError("source exceeds size or time limit")
                if expected is not None and len(body) != expected:
                    raise ValueError("incomplete source body")
                kind = "application/pdf" if body.startswith(b"%PDF-") else response.headers.get_content_type()
                if legislative or kind in {"application/xml", "text/xml"} or bwb.is_consolidation(parts):
                    if redirects:
                        raise ValueError("cite the dated legislative URL directly")
                    if kind not in {"application/xml", "text/xml"}:
                        raise ValueError("expected a legislative XML document")
                return body, kind, response.headers.get_content_charset()
        finally:
            conn.close()
    raise ValueError("too many source redirects")


class Sources:
    def __init__(self):
        self.docs = {}
        self.failures = {}

    def document(self, url: str) -> tuple[str, str]:
        _target(url)
        url = urldefrag(url).url
        if url in self.failures:
            raise ValueError(self.failures[url])
        if url not in self.docs:
            try:
                body, kind, charset = _download(url)
                if kind in {"application/xml", "text/xml"}:
                    text = normalize(bwb.extract(body, _target(url)))
                else:
                    text = normalize(_extract(body, kind, charset))
                if not text:
                    raise ValueError("empty source text")
                # Different Poppler releases can order the same page differently.
                # Bind the review to every byte of the PDF, including diagrams.
                # Each quote must still occur in the current extraction.
                fingerprint = hashlib.sha256(body if kind == "application/pdf" else text.encode()).hexdigest()
                # Sibling banks often cite one handbook. Bound memory when a
                # full inventory visits many different sources in one run.
                if len(self.docs) >= 8:
                    self.docs.pop(next(iter(self.docs)))
                self.docs[url] = text, fingerprint
            except (OSError, http.client.HTTPException, ValueError, LookupError, AssertionError) as error:
                self.failures[url] = f"cannot verify source on {urlsplit(url).hostname} ({error})"
                raise ValueError(self.failures[url]) from error
        return self.docs[url]

    def verify(self, url: str, quote: str) -> str:
        quote = normalize(quote) if isinstance(quote, str) else ""
        if len(quote) < MIN_QUOTE:
            raise ValueError(f"quote at least {MIN_QUOTE} characters of source text")
        text, digest = self.document(url)
        if quote not in text:
            raise ValueError("quotation absent from source")
        return digest
