"""New exams must establish which edition applies, even after a recent fetch."""
import datetime as dt
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

TOOLS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOLS))
import check_sources as sources


TODAY = dt.date(2026, 3, 4)
EXAM = dict(kind="exam", topic="G1 outline and format", edition="Class G1",
            authority="https://example.org/outline", crossCheck="https://example.org/notices",
            checked=str(TODAY), effective=None, outcome="confirmed",
            finding="The owner still lists this outline for G1 candidates.")
LAW = dict(kind="law", topic="Warn-range suspensions", edition="Highway Traffic Act s. 48(14)",
           authority="https://example.org/law", crossCheck="https://example.org/amendment",
           checked=str(TODAY), effective="2026-01-01", outcome="resolved",
           conflict="https://example.org/handbook",
           finding="The first suspension rose from three to seven days on January 1.")


def manifest(*entries):
    return ("All questions are original.\n" +
            "\n".join(f"https://example.org/{p} fetched {TODAY}" for p in
                      ["outline", "notices", "law", "amendment", "handbook"]) +
            "\n```source-review\n" + json.dumps(entries) + "\n```\n")


class SourceReviewTests(unittest.TestCase):
    def test_recent_handbook_does_not_clear_ontario_penalty(self):
        for field in ("question", "stem", "explanation"):
            rows = {"CAON-LIC-027": {field: "The roadside suspension is:"}}
            with self.subTest(field=field), self.assertRaisesRegex(ValueError, "CAON-LIC-027.*law"):
                sources.require_current(manifest(EXAM), today=TODAY, rows=rows)
            sources.require_current(manifest(EXAM, LAW), today=TODAY, rows=rows)

    def test_check_every_topic_even_when_the_outline_was_read_today(self):
        for field, value in [("checked", "2026-02-01"), ("checked", "2026-03-05"),
                             ("effective", "2026-03-05"), ("effective", None),
                             ("effective", "2026-02-29"), ("until", str(TODAY))]:
            with self.subTest(field=field, value=value), self.assertRaises(ValueError):
                sources.require_current(manifest(EXAM, dict(LAW, **{field: value})), today=TODAY)
        sources.require_current(manifest(EXAM, dict(LAW, checked="2026-02-02", until="2026-03-05")),
                                today=TODAY)

    def test_unresolved_conflicts_and_missing_edition(self):
        for edit in (dict(outcome="unresolved"), dict(outcome="confirmed"), dict(finding=" "),
                     dict(conflict=LAW["authority"]), dict(edition=""), dict(kind="book")):
            with self.subTest(edit=edit), self.assertRaises(ValueError):
                sources.require_current(manifest(EXAM, dict(LAW, **edit)), today=TODAY)
        with self.assertRaisesRegex(ValueError, "conflicting source"):
            sources.require_current(manifest(EXAM, {k: v for k, v in LAW.items() if k != "conflict"}), today=TODAY)

    def test_only_distinct_listed_primary_pages(self):
        for url in ("https://example.org/outline#part-2", "https://www.example.org/outline/",
                    "https://reddit.com/notes", "https://wikipedia.org/changes",
                    "https://user@example.org/updates", "http://example.org/announcements"):
            with self.subTest(url=url), self.assertRaises(ValueError):
                sources.require_current(url + "\n" + manifest(dict(EXAM, crossCheck=url)), today=TODAY)
        with self.assertRaisesRegex(ValueError, "outside the review"):
            sources.require_current(manifest(dict(EXAM, crossCheck="https://example.org/unlisted")), today=TODAY)

    def test_missing_duplicate_malformed_and_incomplete_records(self):
        good = manifest(EXAM)
        for text in ("fetched 2026-03-04", good * 2, manifest(), manifest(LAW), manifest("pending"),
                     good.replace('"kind":', '"kind":"law","kind":'), good.replace("[{", "["),
                     manifest(dict(EXAM, expiry="2026-02-28"))):
            with self.subTest(text=text[:25]), self.assertRaises(ValueError):
                sources.require_current(text, today=TODAY)

    def test_documented_example(self):
        example = (TOOLS.parent / "docs/current-exam-sources.md").read_text()
        sources.require_current(example, today=TODAY)

    def test_cli_keeps_legacy_lists_and_checks_the_requested_file(self):
        today = dt.datetime.now(dt.timezone.utc).date()
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "sources.md"
            cmd = [sys.executable, "-I", str(TOOLS / "check_sources.py"), "--file", str(path)]
            text = manifest(EXAM).replace(str(TODAY), str(today))
            path.write_text(text.split("```")[0])
            subprocess.run(cmd, capture_output=True, check=True)
            blocked = subprocess.run(cmd + ["--new"], capture_output=True, text=True)
            self.assertEqual(blocked.returncode, 1)
            self.assertIn("source-review", blocked.stdout)
            path.write_text(text)
            subprocess.run(cmd + ["--new"], capture_output=True, check=True)
