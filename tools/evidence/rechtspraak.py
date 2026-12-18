"""Read the reasoning and decision of a Hoge Raad judgment in Rechtspraak XML."""
from io import StringIO
import re
from xml.etree import ElementTree

HOST = "data.rechtspraak.nl"
QUERY = re.compile(r"id=(ECLI:NL:HR:[0-9]{4}:[1-9][0-9]{0,6})")
RS = "{http://www.rechtspraak.nl/schema/rechtspraak-1.0}"
RDF = "{http://www.w3.org/1999/02/22-rdf-syntax-ns#}"
IDENTIFIER = "{http://purl.org/dc/terms/}identifier"


def is_endpoint(parts):
    return parts.hostname == HOST and parts.path == "/uitspraken/content"


class _Judgment:
    blocks = {RS + name for name in ("title", "nr", "paragroup", "parablock", "para",
                                      "orderedlist", "itemizedlist", "listitem")}

    def __init__(self, ecli):
        self.ecli = ecli
        self.stack = []
        self.primary = self.inside = self.found = False
        self.identifier = None
        self.text = StringIO()

    def doctype(self, *args):
        raise ValueError("document types are not allowed in judgments")

    def start(self, tag, attrs):
        self.stack.append(tag)
        depth = len(self.stack)
        if depth > 128:
            raise ValueError("excessive XML nesting")
        if depth == 1 and tag != "open-rechtspraak":
            raise ValueError("invalid Rechtspraak root")
        # The second RDF description identifies the HTML version, not the XML.
        if depth == 3 and self.stack[1:] == [RDF + "RDF", RDF + "Description"]:
            self.primary = RDF + "about" not in attrs
        if depth == 4 and self.primary and tag == IDENTIFIER:
            if self.identifier is not None:
                raise ValueError("ambiguous judgment identifier")
            self.identifier = StringIO()
        if depth == 2 and tag == RS + "uitspraak":
            if self.found or attrs.get("id") != self.ecli + ":DOC" or attrs.get("lang") != "nl":
                raise ValueError("expected a single Dutch judgment matching the ECLI")
            self.found = True
        if depth == 3 and self.stack[1:] == [RS + "uitspraak", RS + "section"]:
            self.inside = attrs.get("role") in {"overwegingen", "beslissing"}
        elif self.inside:
            if tag in self.blocks:
                self.text.write(" ")
            elif tag not in {RS + "emphasis", RS + "footnote-ref"}:
                raise ValueError("unsupported judgment markup")

    def end(self, tag):
        if len(self.stack) == 3:
            self.primary = self.inside = False
        if self.inside and tag in self.blocks:
            self.text.write(" ")
        self.stack.pop()

    def data(self, value):
        if self.primary and len(self.stack) == 4 and self.stack[-1] == IDENTIFIER:
            self.identifier.write(value)
        if self.inside and self.stack[-1] in {RS + "para", RS + "emphasis", RS + "nr", RS + "title"}:
            self.text.write(value)

    def pi(self, target, data):
        if self.inside and target == "linebreak":
            self.text.write(" ")

    def close(self):
        if self.identifier is None or self.identifier.getvalue() != self.ecli:
            raise ValueError("judgment identifier does not match URL")
        if not self.found or not self.text.getvalue().strip():
            raise ValueError("missing judgment text")
        return self.text.getvalue()


def extract(body, parts):
    match = QUERY.fullmatch(parts.query)
    if not is_endpoint(parts) or parts.netloc != HOST or parts.scheme != "https" or not match:
        raise ValueError("unsupported judgment URL")
    parser = ElementTree.XMLParser(target=_Judgment(match[1]))
    try:
        parser.feed(body.decode("utf-8-sig"))
        return parser.close()
    except ElementTree.ParseError as error:
        raise ValueError("invalid judgment XML") from error
