"""Exercise both change checks against the same base used by a PR."""
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import build_review as review
import changes
import difficulty
import verify
from verify import ledger, read, write


def current_manifest():
    entry = dict(kind="exam", topic="Example scope and format", authority="https://example.org/outline",
                 crossCheck="https://example.org/updates", edition="Example 2025",
                 checked=datetime.now(timezone.utc).date().isoformat(),
                 effective="2025-01-01", outcome="confirmed",
                 finding="The owner lists the 2025 outline for current sittings.")
    return (f"{entry['authority']}\n{entry['crossCheck']}\n"
            f"```source-review\n{json.dumps([entry])}\n```\n")


class InitialReviewTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.git("init", "-q")
        self.git("commit", "--allow-empty", "-qm", "base")
        self.bank = "data/example-questions.json"
        self.src = self.root / "tools/next100/example"
        self.report = review.target(self.root, self.bank)
        self.rows = [dict(questionId=f"EX-{i}", type="EX", state="ALL", question=f"Which rule {i}?",
                          optionA="One", optionB="Two", optionC="Three", optionD="Four",
                          correctAnswer="A", correctIndex=0, explanation="Section 1.") for i in range(10)]
        write(self.root / self.bank, self.rows)
        write(self.src / "spec.json", dict(id="example", stateCode="EX", questionIdPrefix="EX-",
                                           bankFile=self.bank, sourcesDir="tools/next100/example"))
        write(self.src / "keysources.json", {q["questionId"]: "F001 Rule 1" for q in self.rows})
        (self.src / "sources.md").write_text("https://example.org/rules\n" + current_manifest())
        (self.src / "facts.py").write_text("# F001 Rule 1")
        review.record(self.root, self.bank, "example", self.rows, dict(blind=9, options=8))
        self.git("add", ".")

    def git(self, *args):
        subprocess.run(["git", "-c", "user.name=Tests", "-c", "user.email=test@example.org", *args],
                       check=True, cwd=self.root)

    def rejected(self, message):
        for gate in (changes.gate, difficulty.gate):
            with self.subTest(check=gate.__module__), self.assertRaisesRegex(ValueError, message):
                gate(self.root, "HEAD")

    def test_new_build_and_changed_answer(self):
        with patch("passages._download") as download:
            self.assertTrue(changes.gate(self.root, "HEAD"))
            difficulty.gate(self.root, "HEAD")
            download.assert_not_called()
        self.rows[0].update(correctAnswer="B", correctIndex=1)
        write(self.root / self.bank, self.rows)
        self.rejected("stale")

    def test_scaffold_accepts_initial_review_but_audit_stays_strict(self):
        self.git("update-ref", "refs/remotes/origin/main", "HEAD")
        bank = str(self.root / self.bank)
        with patch.object(verify, "ROOT", self.root), patch("sys.argv", ["verify.py", "scaffold", bank]):
            self.assertTrue(verify.main())
            with patch("sys.argv", ["verify.py", "verify", bank]):
                self.assertFalse(verify.main())
            self.git("commit", "-qm", "released")
            self.git("update-ref", "refs/remotes/origin/main", "HEAD")
            self.assertFalse(verify.main())

    def test_changed_sources_and_missing_question_tag(self):
        (self.src / "sources.md").write_text("https://example.org/revised\n" + current_manifest())
        self.rejected("stale")
        write(self.src / "keysources.json", {})
        self.rejected("fact reference")

    def test_new_build_requires_review_on_its_own_source_list_even_with_valid_digest(self):
        other = self.root / "tools/other/example/sources.md"
        other.parent.mkdir(parents=True)
        other.write_text(current_manifest())
        (self.src / "sources.md").write_text("https://example.org/rules")
        scores = dict(blind=9, options=8)
        with self.assertRaisesRegex(ValueError, "sources.md"):
            review.record(self.root, self.bank, "example", self.rows, scores)
        # Simulate an old summary that bound the correct files but lacked the check.
        with patch.object(verify.check_sources, "require_current"):
            review.record(self.root, self.bank, "example", self.rows, scores)
        with patch("passages._download") as download:
            self.rejected("sources.md")
            download.assert_not_called()

    def test_new_build_cannot_cover_a_statutory_penalty_with_only_the_exam_outline(self):
        self.rows[4]["question"] = "Which violation results in a licence suspension?"
        write(self.root / self.bank, self.rows)
        with self.assertRaisesRegex(ValueError, "EX-4"):
            review.record(self.root, self.bank, "example", self.rows, dict(blind=9, options=8))

    def test_new_state_copy_and_wrong_bank(self):
        self.rows[0].update(state="CA", sourceQuestionId="BASE-1")
        write(self.root / self.bank, self.rows)
        self.rejected("standalone")
        other = "data/copy-questions.json"
        write(self.root / other, self.rows[1:])
        write(review.target(self.root, other), read(self.report))
        self.git("add", ".")
        self.rejected("Wrong build spec")

    def test_scores_still_must_pass(self):
        report = read(self.report)
        for scores in (dict(blind=8, options=4), dict(blind=10, options=9)):
            write(self.report, dict(report, scores=scores))
            self.rejected("scores")

    def test_build_summary_cannot_cover_a_later_edit_or_addition(self):
        self.git("commit", "-qm", "first release")
        self.rows[0]["explanation"] = "Different rule."
        write(self.root / self.bank, self.rows)
        self.assertFalse(changes.gate(self.root, "HEAD"))
        write(self.root / self.bank, self.rows + [dict(self.rows[0], questionId="EX-10")])
        with self.assertRaisesRegex(ValueError, "missing"):
            difficulty.gate(self.root, "HEAD")

    def test_a_state_list_needs_a_review_and_evidence_for_every_question(self):
        self.git("commit", "-qm", "national bank already live")
        categories = {"rules": ["EX-1", "EX-2"]}

        def passes(review_row, status):
            write(self.root / "data/universal/example-pa.json",
                  dict(exam="example-pa", bank=self.bank, categories=categories, review=review_row))
            self.git("add", ".")
            with patch.object(changes, "check", return_value={"EX-1": status, "EX-2": status}) as check:
                result = changes.gate(self.root, "HEAD")
            self.assertEqual(set(check.call_args.args[2]), {"EX-1", "EX-2"})
            return result

        # A new list may not use the old digest of just the selected IDs.
        legacy = dict(reader="fresh reader", date="2026-12-24", list=changes.digest(categories))
        self.assertFalse(passes(legacy, "verified"))
        text = {q["questionId"]: [q.get(field) for field in changes.READ]
                for q in self.rows if q["questionId"] in categories["rules"]}
        reviewed = dict(legacy, list=changes.digest(dict(categories=categories, questions=text)))
        # A single source is identical whether the list uses a string or array.
        book = dict(exam="example-pa", bank=self.bank, categories=categories)
        read_bank = lambda _: self.rows
        single = changes.universal_selection(book, "list", {self.bank}, read_bank)
        array = changes.universal_selection(dict(book, bank=[self.bank]), "list", {self.bank}, read_bank)
        self.assertEqual(single, array)
        self.assertEqual(single[1], reviewed["list"])
        self.assertTrue(passes(reviewed, "verified"))
        self.assertFalse(passes(reviewed, "missing"))
        self.assertFalse(passes(None, "verified"))
        self.assertFalse(passes(dict(reviewed, list="an older list"), "verified"))
        categories["rules"][1] = "EX-404"
        with self.assertRaisesRegex(ValueError, "missing from"):
            passes(reviewed, "verified")

    def test_single_national_bank_legacy_review_only_survives_unchanged_listed_text(self):
        name = "data/universal/example-pa.json"
        categories = {"rules": ["EX-1", "EX-2"]}
        review_row = dict(reader="old reader", date="2026-12-24", list=changes.digest(categories))
        book = dict(exam="example-pa", bank=self.bank, categories=categories, review=review_row)
        write(self.root / name, book)
        self.git("add", ".")
        self.git("commit", "-qm", "old state list already reviewed and live")

        def gate():
            def check(root, path, asked, **_):
                return dict.fromkeys(asked, "verified")
            with patch.object(changes, "check", side_effect=check):
                return changes.gate(self.root, "HEAD")

        # The existing review is untouched. A source edit outside the list
        # does not impose a new state-fit read, even though bank evidence is checked.
        self.assertTrue(gate())
        self.rows[3]["question"] = "An unlisted question changed?"
        write(self.root / self.bank, self.rows)
        self.assertTrue(gate())
        # An altered selection with a newly calculated legacy ID-only digest
        # cannot borrow the trusted base's old approval on a new branch.
        other = {"rules": ["EX-1", "EX-4"]}
        write(self.root / name, dict(book, categories=other,
                                     review=dict(review_row, list=changes.digest(other))))
        self.assertFalse(gate())
        write(self.root / name, book)
        # A listed question's text change alone is enough, including options,
        # keys and explanations, even when the list file itself is unchanged.
        for field, value in (("question", "A changed question?"), ("optionB", "Two or more"),
                             ("correctAnswer", "B"), ("explanation", "A changed rule.")):
            with self.subTest(field=field):
                old = self.rows[1][field]
                self.rows[1][field] = value
                write(self.root / self.bank, self.rows)
                self.assertFalse(gate())
                self.rows[1][field] = old
        self.rows[1]["explanation"] = "A changed rule."
        write(self.root / self.bank, self.rows)
        # Editing the date alone is not a new review of the changed text.
        book["review"] = dict(review_row, date="2026-12-25")
        write(self.root / name, book)
        self.assertFalse(gate())
        text = {q["questionId"]: [q.get(field) for field in changes.READ]
                for q in self.rows if q["questionId"] in categories["rules"]}
        book["review"] = dict(reader="new independent reader", date="2026-12-25",
                              list=changes.digest(dict(categories=categories, questions=text)))
        write(self.root / name, book)
        self.assertTrue(gate())
        self.git("add", ".")
        self.git("commit", "-qm", "new text reviewed and approved")

        # Once migrated, the recorded text digest cannot be replaced by a
        # category-only digest, even if the selected rows did not change.
        book["review"] = review_row
        write(self.root / name, book)
        self.assertFalse(gate())
        # Removing a referenced question or its source bank fails closed.
        self.rows.pop(1)
        write(self.root / self.bank, self.rows)
        with self.assertRaisesRegex(ValueError, "missing from"):
            gate()
        (self.root / self.bank).unlink()
        with self.assertRaisesRegex(ValueError, "unknown bank"):
            gate()

    def test_a_list_over_sibling_banks_checks_each_question_in_its_own_bank(self):
        siblings = {st: f"data/example-{st}-questions.json" for st in ("al", "tx")}
        rows = {st: [dict(questionId=f"EX{st.upper()}-{n}", question=f"Question {n}?", optionA="One", optionB="Two",
                          optionC="Three", optionD="Four", correctAnswer="A", explanation="Because.") for n in (1, 2)]
                for st in siblings}
        for st, path in siblings.items():
            write(self.root / path, rows[st])
            write(ledger(self.root, path), dict(bank=path, sources="docs/sources.md", items={f"EX{st.upper()}-1": {}}))
        self.git("add", ".")
        self.git("commit", "-qm", "sibling banks already live")
        book = dict(exam="example-pa", bank=list(siblings.values()),
                    categories={"rules": ["EXAL-1", "EXTX-2"]}, review=None)

        def gate(status="verified"):
            write(self.root / "data/universal/example-pa.json", book)
            self.git("add", ".")
            checked = {}

            def check(root, path, asked, **_):
                checked[path] = set(asked)
                return dict.fromkeys(asked, status)

            with patch.object(changes, "check", side_effect=check), patch("builtins.print") as printed:
                result = changes.gate(self.root, "HEAD")
            digests = [found[1] for call in printed.call_args_list
                       if (found := re.search(r"current list \((\w+)\)", str(call.args[0])))]
            return result, checked, digests

        passed, checked, digests = gate()
        self.assertFalse(passed)  # nobody has read the list for the state yet
        # Only the listed questions, each against the ledger of the bank that holds it.
        self.assertEqual(checked, {siblings["al"]: {"EXAL-1"}, siblings["tx"]: {"EXTX-2"}})
        book["review"] = dict(reader="fresh reader", date="2026-12-24", list=digests[0])
        self.assertTrue(gate()[0])
        self.assertFalse(gate("missing")[0])
        self.git("commit", "-qm", "list live")

        # The list itself does not change from here on: an edit to a bank it uses is enough.
        rows["al"][1]["question"] = "A question no state lists?"
        write(self.root / siblings["al"], rows["al"])
        self.assertTrue(gate()[0])
        rows["al"][0]["optionB"] = "Two or more"
        write(self.root / siblings["al"], rows["al"])
        passed, _, digests = gate()
        self.assertFalse(passed)
        self.assertNotEqual(digests[0], book["review"]["list"])
        write(self.root / siblings["al"], rows["al"][1:])
        write(ledger(self.root, siblings["al"]), dict(bank=siblings["al"], sources="docs/sources.md", items={}))
        with self.assertRaisesRegex(ValueError, "EXAL-1|no listed question"):
            gate()

    def test_detailed_records_still_require_full_verification(self):
        write(ledger(self.root, self.bank), {})
        self.git("add", ".")
        self.assertFalse(review.accepted(self.root, self.bank, set()))
        with self.assertRaisesRegex(ValueError, "missing"):
            difficulty.gate(self.root, "HEAD")
