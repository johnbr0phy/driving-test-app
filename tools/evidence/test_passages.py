"""No network or system PDF reader required."""
import hashlib
import io
import subprocess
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

    def test_invalid_downloads(self):
        with patch.object(passages, "MAX_BYTES", 64):
            truncated = response(QUOTE.encode())
            truncated.length += 1
            for reply in [response(status=500), response(QUOTE.encode(), "image/png"),
                          response(b"a" * 65), response(b""), TimeoutError(), truncated]:
                self.get.side_effect = [reply]
                src = passages.Sources()
                for _ in range(2):
                    with self.assertRaises(ValueError):
                        src.verify(URL, QUOTE)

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
