"""Read a dated Dutch Basiswettenbestand consolidation, not arbitrary XML."""
import re
from datetime import date
from io import StringIO
from xml.etree import ElementTree

HOST = "repository.officiele-overheidspublicaties.nl"
PATH = re.compile(
    r"/bwb/(?P<law>BWBR[0-9]{7})/(?P<version>(?P<day>[0-9]{4}-[0-9]{2}-[0-9]{2})_0)"
    r"/xml/(?P=law)_(?P=version)\.xml"
)


def is_consolidation(parts):
    return parts.hostname == HOST and parts.path.startswith("/bwb/") and parts.path.endswith(".xml")


class _Legislation:
    # Separate paragraphs, headings, list labels and cells. Inline references
    # and emphasis may divide a single word, just as in the HTML reader.
    blocks = {"kop", "label", "nr", "titel", "artikel", "lid", "lidnr", "al", "li", "li.nr", "entry"}

    def __init__(self, law, day):
        self.law, self.day = law, day
        self.depth = self.skipped = 0
        self.started = self.inside = False
        self.text = StringIO()

    def doctype(self, *args):
        raise ValueError("document types are not allowed in legislation")

    def start(self, tag, attrs):
        self.depth += 1
        if self.depth > 128:
            raise ValueError("excessive XML nesting")
        if self.depth == 1:
            if (tag != "toestand" or attrs.get("bwb-id") != self.law or
                    attrs.get("inwerkingtreding") != self.day):
                raise ValueError("Dutch legislative edition does not match URL")
        elif self.depth == 2 and tag == "wetgeving":
            if self.started:
                raise ValueError("ambiguous legislative text")
            self.started = self.inside = True
        elif self.inside:
            if self.skipped or tag in {"meta-data", "bwb-wijzigingen", "redactionele-correcties"}:
                self.skipped += 1
            elif tag in self.blocks:
                self.text.write(" ")

    def end(self, tag):
        if self.depth == 2:
            self.inside = False
        elif self.skipped:
            self.skipped -= 1
        elif self.inside and tag in self.blocks:
            self.text.write(" ")
        self.depth -= 1

    def data(self, value):
        if self.inside and not self.skipped:
            self.text.write(value)

    def close(self):
        if not self.started:
            raise ValueError("missing legislative text")
        return self.text.getvalue()


def extract(body, parts):
    match = PATH.fullmatch(parts.path)
    if parts.hostname != HOST or not match or parts.query:
        raise ValueError("unsupported XML source")
    day = match["day"]
    date.fromisoformat(day)
    # Stream character data only. Never load schemas, document types or
    # external resources. Comments, attributes and revision logs are not law.
    parser = ElementTree.XMLParser(target=_Legislation(match["law"], day))
    try:
        parser.feed(body.decode("utf-8-sig"))
        return parser.close()
    except ElementTree.ParseError as error:
        raise ValueError("invalid Dutch legislation XML") from error
