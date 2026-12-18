"""Offline cases for the public Hoge Raad judgment endpoint."""
import hashlib
import unittest
from unittest.mock import patch

import passages
from test_passages import response

ECLI = "ECLI:NL:HR:2022:1789"
URL = "https://data.rechtspraak.nl/uitspraken/content?id=" + ECLI
XML = f"""<open-rechtspraak xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
    xmlns:dc="http://purl.org/dc/terms/" xmlns:rs="http://www.rechtspraak.nl/schema/rechtspraak-1.0">
  <rdf:RDF>
    <rdf:Description><dc:identifier>{ECLI}</dc:identifier></rdf:Description>
    <rdf:Description rdf:about="html"><dc:identifier>HTML version identifier</dc:identifier></rdf:Description>
  </rdf:RDF>
  <rs:inhoudsindicatie><rs:para>This is a summary only.</rs:para></rs:inhoudsindicatie>
  <rs:uitspraak id="{ECLI}:DOC" lang="nl">
    <rs:section role="procesverloop"><rs:para>The procedural history.</rs:para></rs:section>
    <rs:section role="overwegingen"><rs:paragroup><rs:nr>3.2</rs:nr>
      <rs:para>Een voor<rs:emphasis>beeld</rs:emphasis> van<?linebreak?>een zin.</rs:para>
    </rs:paragroup></rs:section>
    <rs:section role="beslissing"><rs:para>De Hoge Raad beslist.</rs:para></rs:section>
    <rs:footnote><rs:para>This is a footnote reference.</rs:para></rs:footnote>
  </rs:uitspraak>
</open-rechtspraak>"""


class JudgmentTests(unittest.TestCase):
    def setUp(self):
        self.get = self.enterContext(patch.object(passages, "_connection")).return_value.getresponse

    def test_only_reasoning_and_decision_match(self):
        self.get.return_value = response(XML.encode(), "application/xml")
        source = passages.Sources()
        text = "3.2 Een voorbeeld van een zin. De Hoge Raad beslist."
        digest = hashlib.sha256(text.encode()).hexdigest()
        self.assertEqual(source.document(URL), (text, digest))
        self.assertEqual(source.verify(URL, "Een voorbeeld van een zin."), digest)
        for quote in ("This is a summary only.", "The procedural history.", "This is a footnote reference.",
                      "HTML version identifier", ECLI):
            with self.subTest(quote=quote), self.assertRaisesRegex(ValueError, "absent"):
                source.verify(URL, quote)

    def test_only_official_endpoint_and_exact_ecli(self):
        for url in (URL.replace("data.", "www."), URL.replace("content", "other"),
                    URL.replace("1789", "1788"), URL.replace("HR", "PHR"), URL + "&format=html",
                    URL + "&id=" + ECLI, URL.replace(":", "%3A")):
            self.get.return_value = response(XML.encode(), "text/xml")
            with self.subTest(url=url), self.assertRaises(ValueError):
                passages.Sources().document(url)

    def test_reject_wrong_document_and_unsafe_xml(self):
        node = f"<dc:identifier>{ECLI}</dc:identifier>"
        doc = XML[XML.index("<rs:uitspraak "):XML.index("</rs:uitspraak>") + len("</rs:uitspraak>")]
        for index, bad in enumerate((XML[:-4], XML.replace(ECLI, "wrong", 1), XML.replace(":DOC", ":INH"),
                    XML.replace(node, ""), XML.replace(node, node * 2), XML.replace(doc, doc * 2),
                    XML.replace('lang="nl"', 'lang="fr"'), XML.replace("rechtspraak-1.0", "wrong"),
                    XML.replace("purl.org", "wrong"), XML.replace("rdf-syntax-ns#", "wrong"),
                    XML.replace("rs:para", "para"), XML.replace("rs:emphasis", "dc:identifier"),
                    XML.replace("rs:section", "section"), "<!DOCTYPE open-rechtspraak>" + XML,
                    XML.replace(node, "<a>" * 130 + "</a>" * 130 + node))):
            self.get.return_value = response(bad.encode(), "application/xml")
            with self.subTest(index=index), self.assertRaises(ValueError):
                passages.Sources().document(URL)

    def test_no_redirects_or_non_xml_fallback(self):
        for kind in ("application/pdf", "text/html", "text/plain"):
            self.get.return_value = response(XML.encode(), kind)
            with self.subTest(kind=kind), self.assertRaisesRegex(ValueError, "judgment XML"):
                passages.Sources().document(URL)
        self.get.side_effect = [response(status=302, location=URL)]
        with self.assertRaisesRegex(ValueError, "directly"):
            passages.Sources().document(URL)
        self.get.side_effect = [response(status=302, location=URL), response(XML.encode(), "application/xml")]
        with self.assertRaisesRegex(ValueError, "judgment XML"):
            passages.Sources().document(URL.replace("content", "other"))
