"""No network or system PDF reader required."""
import hashlib
import io
import socket
import subprocess
import sys
import unittest
from email.message import Message
from unittest.mock import Mock, patch

import passages

URL = "https://manual.example.org/handbook"
LAW = ("https://repository.officiele-overheidspublicaties.nl/bwb/"
       "BWBR0005290/2026-01-01_0/xml/BWBR0005290_2026-01-01_0.xml")
BWB = ('<toestand bwb-id="BWBR0005290" inwerkingtreding="2026-01-01">'
       '<bwb-wijzigingen>Unofficial revision history</bwb-wijzigingen>'
       '<wetgeving label="A long attribute value">{}</wetgeving></toestand>')
QUOTE = "The maximum distance is 30 metres."


def response(data=b"", kind="text/html", status=200, location=None):
    result = io.BytesIO(data)
    result.headers = Message()
    result.headers["Content-Type"] = kind
    if location:
        result.headers["Location"] = location
    result.length = len(data)
    result.getheader = result.headers.get
    result.status = status
    return result


class PassagesTest(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch.object(passages, "getproxies", return_value={}))
        self.sources = passages.Sources()
        self.https = self.enterContext(patch.object(passages, "_HTTPS"))
        self.get = self.https.return_value.getresponse

    def test_verbatim_and_digest(self):
        self.get.return_value = response(
            b"<script>not included in the document</script>"
            b"<p>The maxi<b>mum</b> distance is 30&nbsp;metres.</p><p>Valid until 31 December 2027.</p>"
        )
        text = QUOTE + " Valid until 31 December 2027."
        digest = hashlib.sha256(text.encode()).hexdigest()
        self.assertEqual(self.sources.verify(URL, QUOTE), digest)
        self.assertEqual(self.sources.verify(URL + "#anchor", "Valid until\n31 December 2027."), digest)
        for quote in ["not included in the document", QUOTE.replace("30", "31"), QUOTE.upper()]:
            with self.assertRaisesRegex(ValueError, "absent"):
                self.sources.verify(URL, quote)
        self.get.assert_called_once()
        self.get.return_value = response(QUOTE.encode(), "text/plain")
        self.assertNotEqual(passages.Sources().verify(URL, QUOTE), digest)

    def test_versioned_pmc_text(self):
        url = "https://pmc-oa-opendata.s3.amazonaws.com/PMC123.2/PMC123.2.txt"
        data = ("\nJOURNAL INFORMATION\n===\n\nARTICLE INFORMATION\n===\nPMCID: PMC123\n"
                "Article version: 2\n\n" + QUOTE + "\n").encode()
        self.get.return_value = response(data, "binary/octet-stream")
        digest = hashlib.sha256(passages.normalize(data.decode()).encode()).hexdigest()
        self.assertEqual(self.sources.verify(url, QUOTE), digest)
        with self.assertRaisesRegex(ValueError, "absent"):
            self.sources.verify(url, QUOTE.replace("30", "40"))

    def test_pmc_requires_direct_matching_text(self):
        url = "https://pmc-oa-opendata.s3.amazonaws.com/PMC123.2/PMC123.2.txt"
        data = b"JOURNAL INFORMATION\n===\n\nARTICLE INFORMATION\n===\nPMCID: PMC123\nArticle version: 2\n\n"
        for target, content in [
            (url.replace("s3.amazonaws.com", "example.org"), data),
            (url.replace("123.2.txt", "123.1.txt"), data),
            (url + "?other", data),
            (url, data.replace(b"PMC123", b"PMC124")),
            (url, data.replace(b"version: 2", b"version: 1")),
            (url, data.replace(b"PMCID:", b"\n\nPMCID:")),
            (url, data + b"\x00"),
            (url, data + b"\xff"),
        ]:
            with self.subTest(target=target, content=content):
                self.get.return_value = response(content, "binary/octet-stream")
                with self.assertRaises(ValueError):
                    passages.Sources().document(target)
        self.get.return_value = response(status=302, location=url + ".html")
        with self.assertRaisesRegex(ValueError, "direct"):
            passages.Sources().document(url)
        self.get.side_effect = [response(status=302, location=url), response(data, "binary/octet-stream")]
        with self.assertRaisesRegex(ValueError, "direct"):
            passages.Sources().document(url.rsplit("/", 1)[0] + "/redirect")

    def test_legacy_html_declared_windows_encoding(self):
        html = (b'<html>\r\n<head><meta http-equiv="content-type" '
                b'content="text/html; charset=windows-1252"></head><body>\x93Act\x94</body></html>')
        self.assertEqual(passages.normalize(passages._extract(html, "text/html", None)), "“Act”")
        for data, kind, charset in [(html, "text/html", "UTF-8"), (html, "text/plain", None),
                                    (b"<p>\x93Act\x94</p>", "text/html", None)]:
            with self.assertRaises(UnicodeDecodeError):
                passages._extract(data, kind, charset)

    def test_dutch_consolidation(self):
        self.get.return_value = response(
            BWB.format(
                '<artikel><kop><label>Artikel</label><nr>10</nr></kop>'
                '<lid><lidnr>1.</lidnr><al>Een ver<intref>zekering</intref> met '
                'een <nadruk>termijn</nadruk> van acht jaar.</al></lid>'
                '<meta-data>Unrelated historical wording</meta-data>'
                '<bwb-wijzigingen>Nested revision history</bwb-wijzigingen></artikel>'
            ).encode(), "application/xml"
        )
        content = "Artikel 10 1. Een verzekering met een termijn van acht jaar."
        self.assertEqual(self.sources.document(LAW), (content, hashlib.sha256(content.encode()).hexdigest()))
        self.sources.verify(LAW, "Een verzekering met een termijn van acht jaar.")
        for quote in ["Nested revision history", "Unrelated historical wording", "Unofficial revision history", "A long attribute value",
                      "Een verzekering met een termijn van vier jaar."]:
            with self.assertRaisesRegex(ValueError, "absent"):
                self.sources.verify(LAW, quote)

    def test_xml_is_restricted_to_exact_publication(self):
        for url in [URL, LAW.replace("BWBR0005290", "BWBR0005291", 1),
                    LAW.replace("BWBR0005290", "BWBR0005291"),
                    LAW.replace("2026-01-01", "2025-01-01"), LAW + "?download=1"]:
            self.get.return_value = response(BWB.format(QUOTE).encode(), "text/xml")
            with self.assertRaises(ValueError):
                self.sources.verify(url, QUOTE)
        self.get.side_effect = [response(status=302, location=LAW), response(BWB.format(QUOTE).encode(), "text/xml")]
        with self.assertRaisesRegex(ValueError, "directly"):
            passages.Sources().verify(LAW.replace("2026-01-01", "2025-01-01"), QUOTE)

    def test_legislative_url_cannot_fall_back_to_html_or_text(self):
        for kind in ("text/plain", "text/html", "application/pdf"):
            self.get.return_value = response(BWB.format(QUOTE).encode(), kind)
            with self.assertRaisesRegex(ValueError, "expected a legislative XML"):
                passages.Sources().document(LAW)
        self.get.side_effect = [response(status=302, location=LAW), response(BWB.format(QUOTE).encode(), "text/xml")]
        with self.assertRaisesRegex(ValueError, "directly"):
            passages.Sources().document(LAW)
        self.assertEqual(self.get.call_count, 4)

    def test_reject_invalid_consolidations(self):
        for doc in [BWB.format(QUOTE)[:-4], BWB.format(""), BWB.format(QUOTE).replace("wetgeving", "other"),
                    BWB.format(QUOTE + "</wetgeving><wetgeving>" + QUOTE),
                    BWB.format("<al>" * 130 + QUOTE + "</al>" * 130),
                    '<!DOCTYPE toestand [<!ENTITY x "extra">]>' + BWB.format("&x;" + QUOTE)]:
            self.get.return_value = response(doc.encode(), "application/xml")
            with self.assertRaises(ValueError):
                passages.Sources().document(LAW)

    def test_empty_and_unsafe_inputs(self):
        for url, quote in [(URL, "  "), (URL, "30 metres"), (URL, None), (None, QUOTE),
                           ("https://user:pass@a.org", QUOTE), ("https://a.org:123", QUOTE),
                           ("file:///etc/passwd", QUOTE), ("http://a.org", QUOTE)]:
            with self.assertRaises(ValueError):
                self.sources.verify(url, quote)
        self.https.assert_not_called()

    def test_redirects(self):
        self.get.side_effect = [response(status=302, location="/new"),
                                response(QUOTE.encode(), "text/plain")]
        self.sources.verify(URL, QUOTE)
        self.assertEqual(self.get.call_count, 2)
        for target in ("http://manual.example.org/", "https://other.example.org/", "//127.0.0.1"):
            self.get.side_effect = [response(status=301, location=target)]
            with self.assertRaises(ValueError):
                passages.Sources().verify(URL, QUOTE)

    @patch("time.sleep")
    def test_transient_gateway_error_still_requires_valid_source(self, sleep):
        self.get.side_effect = [response(status=503), response(status=502), response(QUOTE.encode())]
        self.sources.verify(URL, QUOTE)
        self.assertEqual(sleep.call_count, 2)
        self.get.side_effect = [response(status=504) for _ in range(3)]
        with self.assertRaisesRegex(ValueError, "504"):
            passages.Sources().verify(URL, QUOTE)
        busy = response(status=503)
        busy.headers["Retry-After"] = "180"
        self.get.side_effect = [busy]
        with self.assertRaisesRegex(ValueError, "503"):
            passages.Sources().verify(URL, QUOTE)
        self.get.side_effect = [response(status=503), response(BWB.format(QUOTE).encode(), "text/xml")]
        passages.Sources().verify(LAW, QUOTE)

    def test_timeout_retries_once_and_still_requires_the_quote(self):
        self.get.side_effect = [TimeoutError(), response(QUOTE.encode())]
        self.sources.verify(URL, QUOTE)
        self.get.side_effect = [TimeoutError(), response(b"Other text")]
        with self.assertRaisesRegex(ValueError, "absent"):
            passages.Sources().verify(URL, QUOTE)
        self.get.side_effect = [TimeoutError(), TimeoutError()]
        with self.assertRaises(ValueError):
            passages.Sources().verify(URL, QUOTE)

    @patch("time.sleep")
    def test_site_failures_are_unreachable_and_citation_faults_are_not(self, _):
        for reply in [TimeoutError, ConnectionResetError, lambda: response(status=403),
                      lambda: response(status=429), lambda: response(status=503)]:
            self.get.side_effect = [reply() for _ in range(3)]
            src = passages.Sources()
            for _ in range(2):  # the remembered failure keeps its kind
                with self.assertRaises(passages.Unreachable):
                    src.verify(URL, QUOTE)
        for reply in [response(status=404), response(status=410), response(b"Other text"),
                      response(QUOTE.encode(), "image/png")]:
            self.get.side_effect = [reply]
            with self.assertRaises(ValueError) as caught:
                passages.Sources().verify(URL, QUOTE)
            self.assertNotIsInstance(caught.exception, passages.Unreachable)

    def limited(self, retry_after):
        result = response(status=429)
        if retry_after:
            result.headers["Retry-After"] = retry_after
        return result

    def waits(self, sleep):
        return [round(c.args[0], 1) for c in sleep.call_args_list if c.args[0] > 0]

    @patch("time.monotonic", return_value=1000)
    @patch("time.sleep")
    def test_rate_limit_waits_as_asked_then_slows_down(self, sleep, _):
        page = lambda: response(QUOTE.encode(), "text/plain")
        self.get.side_effect = [self.limited("60"), page(), page()]
        self.assertTrue(self.sources.verify(URL, QUOTE))
        self.assertTrue(self.sources.verify(URL + "/2", QUOTE))
        self.assertEqual(self.waits(sleep), [60, passages.SLOW_PACE])

    @patch("time.sleep")
    def test_rate_limited_page_still_needs_the_quote(self, _):
        self.get.side_effect = [self.limited("1"), response(b"The maximum distance is 40 metres.", "text/plain")]
        with self.assertRaisesRegex(ValueError, "quotation absent") as caught:
            self.sources.verify(URL, QUOTE)
        self.assertNotIsInstance(caught.exception, passages.Unreachable)

    @patch("time.sleep")
    def test_rate_limit_that_never_lifts_stays_unreachable_and_stops_asking(self, sleep):
        for header, asked in (("60", 4), (None, 4), ("3600", 1)):
            with self.subTest(header):
                self.sources = passages.Sources()
                self.get.reset_mock()
                self.get.side_effect = lambda header=header: self.limited(header)
                for url in (URL, URL + "/2"):
                    with self.assertRaisesRegex(passages.Unreachable, "HTTP 429"):
                        self.sources.verify(url, QUOTE)
                self.assertEqual(self.get.call_count, asked)

    def test_wiki_view_counter_does_not_change_the_fingerprint(self):
        page = "<html><body><p>" + QUOTE + "</p><footer>This page has been accessed {} times.</footer></body></html>"
        self.get.side_effect = [response(page.format("108,789").encode())]
        first = passages.Sources().verify(URL, QUOTE)
        self.get.side_effect = [response(page.format("108,794").encode())]
        self.assertEqual(passages.Sources().verify(URL, QUOTE), first)

    def test_bot_check_page_is_unreachable_not_a_missing_quote(self):
        page = b"<html><body><div>Loader</div><p>Please wait while your request is being verified...</p></body></html>"
        self.get.side_effect = [response(page)]
        with self.assertRaises(passages.Unreachable):
            passages.Sources().verify(URL, QUOTE)
        long_page = page.replace(b"</p>", b" " + QUOTE.encode() * 40 + b"</p>")
        self.get.side_effect = [response(long_page)]
        passages.Sources().verify(URL, QUOTE)  # a real page that mentions the phrase still counts

    def test_invalid_downloads(self):
        with patch.object(passages, "MAX_BYTES", 64):
            truncated = response(QUOTE.encode())
            truncated.length += 1
            for reply in [response(status=500), response(QUOTE.encode(), "image/png"),
                          response(b"a" * 65), response(b""), truncated]:
                self.get.side_effect = [reply]
                src = passages.Sources()
                for _ in range(2):
                    with self.assertRaises(ValueError):
                        src.verify(URL, QUOTE)

    @patch.object(subprocess, "run")
    def test_larger_pdf_limit_requires_signature_and_bounds_text(self, run):
        pdf = b"%PDF-" + b"p" * 75
        streamed = response(pdf + b"x")
        streamed.length = None
        with patch.object(passages, "MAX_BYTES", 64), patch.object(passages, "MAX_PDF_BYTES", 80):
            run.return_value = Mock(stdout=QUOTE.encode())
            self.get.side_effect = [response(pdf), response(b"p" * 80, "application/pdf"),
                                    response(pdf + b"x"), streamed, response(pdf)]
            self.sources.verify(URL, QUOTE)
            for _ in range(3):
                with self.assertRaisesRegex(ValueError, "size|large"):
                    passages.Sources().verify(URL, QUOTE)
            run.return_value = Mock(stdout=b"x" * 65)
            with self.assertRaisesRegex(ValueError, "PDF text too large"):
                passages.Sources().verify(URL, QUOTE)

    @patch.object(subprocess, "run")
    def test_pdf_binds_file_and_rechecks_text(self, run):
        pdf = b"%PDF-document"
        self.get.side_effect = [response(pdf, "application/pdf"), response(pdf, "application/octet-stream"),
                                response(pdf + b"changed", "application/pdf"), response(pdf, "application/pdf")]
        run.return_value = Mock(stdout=QUOTE.encode())
        digest = hashlib.sha256(pdf).hexdigest()
        self.assertEqual(self.sources.verify(URL, QUOTE), digest)
        run.return_value = Mock(stdout=("Header " + QUOTE).encode())
        self.assertEqual(passages.Sources().verify(URL, QUOTE), digest)
        self.assertNotEqual(passages.Sources().verify(URL, QUOTE), digest)
        run.return_value = Mock(stdout=b"Only the header")
        with self.assertRaisesRegex(ValueError, "absent"):
            passages.Sources().verify(URL, QUOTE)

    @patch.object(subprocess, "run")
    def test_pdf(self, run):
        run.return_value = Mock(stdout=QUOTE.encode())
        self.get.side_effect = [response(b"%PDF-test", "application/pdf") for _ in range(2)]
        self.sources.verify(URL, QUOTE)
        self.assertEqual(run.call_args.kwargs["input"], b"%PDF-test")
        run.side_effect = FileNotFoundError()
        with self.assertRaisesRegex(ValueError, "pdftotext"):
            passages.Sources().verify(URL, QUOTE)

    @patch("socket.getaddrinfo")
    @patch("time.sleep")
    def test_dns_retries_remain_bounded_and_validated(self, sleep, dns):
        failure = socket.gaierror(socket.EAI_NONAME, "lookup failed")
        dns.side_effect = [failure, [(0, 0, 0, "", ("127.0.0.1",))]]
        with self.assertRaisesRegex(ValueError, "not public"):
            passages._addresses("manual.example.org")
        self.assertEqual(dns.call_count, 2)
        dns.reset_mock()
        dns.side_effect = failure
        with self.assertRaises(socket.gaierror):
            passages._addresses("manual.example.org")
        self.assertEqual(dns.call_count, 3)

    def test_cache_keeps_interleaved_handbooks_for_one_run(self):
        with patch.object(passages, "MAX_CACHE_BYTES", 10 * sys.getsizeof(QUOTE)):
            self.get.side_effect = [response(QUOTE.encode(), "text/plain") for _ in range(13)]
            for i in range(10):
                self.sources.verify(URL + str(i), QUOTE)
            self.sources.verify(URL + "0", QUOTE)
            self.assertEqual(self.get.call_count, 10)
            self.sources.verify(URL + "10", QUOTE)
            self.sources.verify(URL + "0", QUOTE)
            self.assertEqual(self.get.call_count, 12)
            passages.Sources().verify(URL + "0", QUOTE)
            self.assertEqual(self.get.call_count, 13)

    @patch("socket.getaddrinfo")
    def test_privacy(self, dns):
        for address in ("127.0.0.1", "192.168.0.2", "169.254.169.254", "::1", "::ffff:7f00:1",
                        "fd00::1", "224.1.2.3", "fe80::1", "64:ff9b::a00:1", "2002:7f00:1::"):
            dns.return_value = [(0, 0, 0, "", ("8.8.8.8",)), (0, 0, 0, "", (address,))]
            with self.assertRaisesRegex(ValueError, "not public"):
                passages._addresses("manual.example.org")


class ConnectionTest(unittest.TestCase):
    @patch("socket.create_connection")
    @patch("socket.getaddrinfo")
    def test_connects_only_to_validated_address(self, dns, connect):
        dns.return_value = [(0, 0, 0, "", ("8.8.8.8",))]
        conn = passages._HTTPS("manual.example.org", timeout=12)
        with patch.object(conn._context, "wrap_socket") as tls:
            conn.connect()
        dns.assert_called_once()
        connect.assert_called_once_with(("8.8.8.8", 443), 12)
        tls.assert_called_once_with(connect.return_value, server_hostname="manual.example.org")

    @patch("passages.getproxies", return_value={"https": "http://proxy:8080"})
    @patch("passages.Path.read_text")
    @patch("passages._addresses")
    def test_managed_connect_requires_exact_proxy_and_destination(self, addresses, config, proxies):
        config.return_value = ('{"http_proxy":"http://proxy:8080","http_network_policy":'
                               '{"type":"restricted","egress_rules":[{"host":"manual.example.org"}]}}')
        addresses.side_effect = socket.gaierror(socket.EAI_AGAIN, "local DNS unavailable")
        conn = passages._connection("manual.example.org")
        self.assertEqual((conn.host, conn.port), ("proxy", 8080))
        self.assertEqual((conn._tunnel_host, conn._tunnel_port), ("manual.example.org", 443))
        with self.assertRaises(socket.gaierror):
            passages._connection("other.example.org")
        proxies.return_value = {"https": "http://another-proxy:8080"}
        with self.assertRaises(socket.gaierror):
            passages._connection("manual.example.org")
        proxies.return_value = {"https": "http://proxy:8080"}
        addresses.side_effect = ValueError("source address is not public")
        with self.assertRaisesRegex(ValueError, "not public"):
            passages._connection("manual.example.org")
        addresses.side_effect = socket.gaierror(socket.EAI_NONAME, "no such name")
        with self.assertRaises(socket.gaierror):
            passages._connection("manual.example.org")
