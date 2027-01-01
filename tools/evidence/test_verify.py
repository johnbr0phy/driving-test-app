import io
import subprocess
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import verify as v
from changes import gate, new_exam_bank
from test_build_review import current_manifest

URL = "https://example.org/handbook"
QUOTE = "The minimum age is eighteen on the date of application."
BANK = "data/example-questions.json"
SOURCES = "tools/next100/example/sources.md"


class EvidenceTests(unittest.TestCase):
    def setUp(self):
        self.enterContext(redirect_stdout(io.StringIO()))
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.out = Path(temp.name)
        self.root = self.out / "repo"
        self.src = self.root / SOURCES
        self.src.parent.mkdir(parents=True)
        self.src.write_text(URL + " fetched 2026-12-01\n")
        self.bank = self.root / BANK
        self.log = v.ledger(self.root, BANK)
        self.packet = self.out / "reader.json"
        self.download = self.enterContext(patch("passages._download", return_value=(QUOTE.encode(), "text/plain", None)))
        self.rows = {i: dict(questionId=i, question="How old?", optionA="18", optionB="20",
                             optionC="22", optionD="26", correctAnswer="A", correctIndex=0,
                             explanation="The minimum age is 18.") for i in ["one", "two"]}
        v.write(self.bank, list(self.rows.values()))
        self.git("init", "-q")
        self.commit()
        v.prepare(self.root, BANK, self.rows, "writer", SOURCES)
        book = v.read(self.log)
        for entry in book["items"].values():
            entry["citations"].append(dict(claim="Age at filing", quote=QUOTE, url=URL,
                                           edition="2026", locator="Section 7"))
        v.write(self.log, book)

    def git(self, *args):
        subprocess.run(["git", *args], cwd=self.root, check=True)

    def commit(self):
        self.git("add", ".")
        self.git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "base")

    def reviews(self, rows):
        v.make_packet(self.root, BANK, rows, self.packet)
        packet = v.read(self.packet)
        for p in packet.values():
            p["review"].update(reviewer="reader", reason="Section 7 expressly fixes this age.",
                               math="checked" if p["evidence"]["calculations"] else "none", **dict.fromkeys(v.CRITERIA, True))
        v.write(self.packet, packet)
        return packet

    def complete(self):
        self.reviews(self.rows)
        v.record(self.root, BANK, self.rows, self.packet)

    def status(self):
        return v.check(self.root, BANK, self.rows)

    def test_live_recheck_and_partial_resume(self):
        part = {"one": self.rows["one"]}
        self.reviews(part)
        v.record(self.root, BANK, part, self.packet)
        self.assertEqual(self.status()["one"], "verified")
        self.assertIn("blocked", self.status()["two"])
        batch = v.next_batch(self.root, [BANK], 10)
        self.assertEqual(list(batch["items"]), ["two"])
        self.assertFalse(v.next_batch(self.root, [BANK], 10, batch["through"])["items"])
        self.assertFalse(v.audit(self.root, [BANK], self.out / "out"))
        report = v.read(self.out / "out/summary.json")
        self.assertEqual(report["counts"], dict(verified=1, blocked=1))
        self.assertEqual(report["scope"], "all")
        self.download.return_value = ((QUOTE + " Except in winter.").encode(), "text/plain", None)
        self.assertIn("stale", self.status()["one"])
        self.download.return_value = (b"This passage has been removed.", "text/plain", None)
        self.assertIn("absent", self.status()["one"])
        self.download.side_effect = TimeoutError()
        self.assertIn("cannot verify", self.status()["one"])

    def test_parallel_record_rechecks_live_sources_and_rejects_whole_incomplete_batch(self):
        book = v.read(self.log)
        for qid in ("three", "four", "five"):
            self.rows[qid] = dict(self.rows["one"], questionId=qid)
            book["items"][qid] = book["items"]["one"]
        v.write(self.log, book)
        packet = self.reviews(self.rows)
        self.assertEqual(list(packet), list(self.rows))
        self.download.assert_called_once()
        packet["five"]["review"]["answer"] = False
        v.write(self.packet, packet)
        with self.assertRaisesRegex(ValueError, "five"):
            v.record(self.root, BANK, self.rows, self.packet)
        self.assertEqual(v.read(self.log), book)
        self.assertEqual(self.download.call_count, 2)
        packet["five"]["review"]["answer"] = True
        v.write(self.packet, packet)
        v.record(self.root, BANK, self.rows, self.packet)
        self.assertEqual(self.download.call_count, 3)
        self.assertEqual(self.status(), dict.fromkeys(self.rows, "verified"))

    def test_parallel_verification_keeps_every_row_and_checks_shared_source_once(self):
        self.complete()
        book = v.read(self.log)
        for n in range(10):
            qid = str(n)
            self.rows[qid] = dict(self.rows["one"], questionId=qid)
            book["items"][qid] = book["items"]["one"]
        self.rows["missing"] = self.rows["one"]
        v.write(self.log, book)
        self.download.reset_mock()
        statuses = self.status()
        self.assertEqual(list(statuses), list(self.rows))
        self.assertEqual(statuses["missing"], "missing")
        self.assertEqual(statuses["one"], "verified")
        self.assertEqual(statuses["two"], "verified")
        for n in range(10):
            self.assertIn("stale", statuses[str(n)])
        self.download.assert_called_once()
        self.download.side_effect = TimeoutError()
        self.assertTrue(all(value.startswith("blocked") for key, value in self.status().items() if key != "missing"))
        self.assertEqual(self.download.call_count, 2)

    def test_no_implicit_pass_for_review_errors(self):
        response = self.reviews(self.rows)
        for field, value in (("reviewer", " Writer "), ("alternatives", False), ("question", 1),
                             ("explanation", None), ("math", "checked"), ("reason", ""),
                             ("revision", "old"), ("official", False)):
            updated = v.read(self.packet)
            updated["two"]["review"][field] = value
            v.write(self.packet, updated)
            with self.assertRaises(ValueError):
                v.record(self.root, BANK, self.rows, self.packet)
            self.assertNotIn("review", v.read(self.log)["items"]["one"])
            v.write(self.packet, response)
        response.pop("two")
        v.write(self.packet, response)
        with self.assertRaisesRegex(ValueError, "IDs"):
            v.record(self.root, BANK, self.rows, self.packet)

    def test_item_and_source_inputs_are_bound(self):
        self.complete()
        self.assertEqual(self.status(), {"one": "verified", "two": "verified"})
        for field in ("correctAnswer", "optionC", "question", "explanation", "_stimulus"):
            changed = {**self.rows["one"], field: "edited"}
            result = v.check(self.root, BANK, {"one": changed}, full=False)
            self.assertIn("stale", result["one"])
        self.src.write_text(URL + " changed edition")
        self.assertIn("stale", self.status()["one"])
        self.src.write_text(URL + "-unrelated")
        self.assertIn("missing from", self.status()["one"])

    def test_question_with_its_own_source_list(self):
        own = self.root / "tools/next100/other/sources.md"
        own.parent.mkdir(parents=True)
        other = "https://example.org/statute"
        own.write_text(other + " fetched 2027-01-01\n")
        book = v.read(self.log)
        book["items"]["two"]["sources"] = str(own.relative_to(self.root))
        v.write(self.log, book)
        with self.assertRaises(ValueError):
            v.make_packet(self.root, BANK, self.rows, self.packet)  # its URL is only in the bank's list
        book["items"]["two"]["citations"][0]["url"] = other
        v.write(self.log, book)
        self.complete()
        self.assertEqual({"one": "verified", "two": "verified"}, self.status())
        self.commit()
        own.write_text(own.read_text() + "edited\n")
        self.assertEqual("verified", self.status()["one"])
        self.assertNotEqual("verified", self.status()["two"])
        self.assertFalse(gate(self.root, "HEAD"))
        own.write_text(other + " fetched 2027-01-01\n")
        self.src.write_text(self.src.read_text() + "edited\n")
        self.assertNotEqual("verified", self.status()["one"])
        self.assertEqual("verified", self.status()["two"])

    def test_fact_sheet_and_tag_changes(self):
        v.write(self.src.with_name("spec.json"), dict(bankFile=BANK))
        self.src.with_name("facts.py").write_text("FACTS = []")
        with self.assertRaisesRegex(ValueError, "keysources"):
            self.status()
        v.write(self.src.with_name("keysources.json"), dict(one="F001 section 7", two="F002 section 8"))
        self.complete()
        self.src.with_name("facts.py").write_text("# revised")
        self.assertIn("stale", self.status()["one"])
        v.write(self.src.with_name("keysources.json"), dict(one="bad"))
        self.assertIn("mapping", self.status()["one"])

    def test_math_and_prep_sources(self):
        self.rows["one"]["explanation"] = "9 + 9 = 18."
        self.rows["two"]["numeric"] = dict(answers=["18"])
        self.assertIn("equation", self.status()["one"])
        self.assertIn("answer calculation", self.status()["two"])
        book = v.read(self.log)
        for entry in book["items"].values():
            entry["calculations"] = [dict(expression="9+9", result="18", unit="", target=t)
                                     for t in ("answer", "explanation")]
        v.write(self.log, book)
        self.complete()
        self.assertEqual(self.status()["one"], "verified")
        self.src.write_text("https://quizlet.com/example")
        self.log.write_text(self.log.read_text().replace(URL, "https://quizlet.com/example"))
        self.assertIn("unacceptable", self.status()["one"])

    def test_change_gate_incremental_and_no_evidence_deletion(self):
        self.assertTrue(gate(self.root, "HEAD"))  # untracked drafts are not committed
        self.git("add", "audits")
        self.assertFalse(gate(self.root, "HEAD"))
        self.complete()
        self.assertTrue(gate(self.root, "HEAD"))
        self.commit()
        self.src.write_text(URL + " amended")
        self.assertFalse(gate(self.root, "HEAD"))
        self.log.unlink()
        self.assertFalse(gate(self.root, "HEAD"))

    def test_unrelated_image_does_not_refetch_or_mask_source_and_ledger_edits(self):
        self.complete()
        self.commit()
        self.download.reset_mock()
        image = self.root / "public/signs/other.svg"
        image.parent.mkdir(parents=True)
        image.write_text("unrelated")
        self.git("add", "public")
        self.assertTrue(gate(self.root, "HEAD"))
        self.download.assert_not_called()

        original = self.src.read_text()
        self.src.write_text(original + "amended")
        self.assertFalse(gate(self.root, "HEAD"))
        self.src.write_text(original)
        self.log.unlink()
        self.assertFalse(gate(self.root, "HEAD"))

    def test_new_sign_mapping_requires_evidence_for_a_legacy_question(self):
        image = self.root / "public/signs/stop.svg"
        image.parent.mkdir(parents=True)
        image.write_text("original")
        self.log.unlink()
        self.commit()
        mapping = self.root / "lib/signImages.ts"
        mapping.parent.mkdir()
        mapping.write_text('''export const SIGN_BY_QUESTION_ID: Record<string, string> = {
  "one": "stop",
};
export const SIGN_DESCRIPTIONS: Record<string, string> = {
  "stop": "Octagon",
};
''')
        self.git("add", "lib")
        self.assertFalse(gate(self.root, "HEAD"))

    def test_image_only_edit_rechecks_the_entire_affected_ledger(self):
        image = self.root / "public/figures/one.png"
        image.parent.mkdir(parents=True)
        image.write_bytes(b"original")
        self.rows["one"]["figure"] = {"src": "/figures/one.png"}
        v.write(self.bank, list(self.rows.values()))
        self.rows = dict(v.banks.items(self.root, BANK))
        self.complete()
        self.commit()

        image.write_bytes(b"replacement")
        with patch("changes.check", wraps=v.check) as check:
            self.assertFalse(gate(self.root, "HEAD"))
            self.assertEqual(set(check.call_args.args[2]), {"one", "two"})

    def test_change_gate_can_warn_on_unreachable_sources_only(self):
        self.git("add", "audits")
        self.complete()
        self.download.side_effect = ValueError("source returned HTTP 429")
        self.assertFalse(gate(self.root, "HEAD"))
        self.assertTrue(gate(self.root, "HEAD", allow_unreachable=True))
        statuses = v.check(self.root, BANK, self.rows, unreachable=True).values()
        self.assertTrue(all(r.startswith("unreachable: cannot verify source") for r in statuses))
        self.download.side_effect = ValueError("source returned HTTP 404")
        self.assertFalse(gate(self.root, "HEAD", allow_unreachable=True))
        self.download.side_effect = None
        book = v.read(self.log)
        book["items"]["one"]["review"]["revision"] = "stale"
        v.write(self.log, book)
        self.assertFalse(gate(self.root, "HEAD", allow_unreachable=True))

    def test_unreachable_source_only_warns_for_a_question_the_change_left_alone(self):
        self.src.write_text(URL + "\n" + current_manifest())
        self.complete()
        self.commit()
        # Edit question one and review it again. Question two is as it was in the base.
        self.rows["one"]["question"] = "How old must an applicant be?"
        v.write(self.bank, list(self.rows.values()))
        one = {"one": self.rows["one"]}
        self.packet.unlink()
        self.reviews(one)
        v.record(self.root, BANK, one, self.packet)
        self.assertTrue(gate(self.root, "HEAD"))
        good = v.read(self.log)

        # The site refuses the runner: the edited question still needs its source.
        self.download.side_effect = ValueError("source returned HTTP 403")
        out = io.StringIO()
        with redirect_stdout(out):
            self.assertFalse(gate(self.root, "HEAD"))
        self.assertRegex(out.getvalue(), r"\n  one: unreachable")
        self.assertRegex(out.getvalue(), r"::warning title=Source not checked::\S+ two: unreachable")
        self.git("add", ".")
        self.git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "edit")

        # Both questions now match the base. A new one without evidence still fails.
        v.write(self.bank, [*self.rows.values(), dict(self.rows["two"], questionId="three")])
        self.assertFalse(gate(self.root, "HEAD"))
        v.write(self.bank, list(self.rows.values()))
        self.bank.write_text(self.bank.read_text() + "\n")
        self.assertTrue(gate(self.root, "HEAD"))

        # Changed evidence, an edited source list or an absent page always fails.
        changed = v.read(self.log)
        changed["items"]["two"]["review"]["reason"] = "A different reason."
        v.write(self.log, changed)
        self.assertFalse(gate(self.root, "HEAD"))
        v.write(self.log, good)
        text = self.src.read_text()
        self.src.write_text(text + "\nAnother note.\n")
        self.assertFalse(gate(self.root, "HEAD"))
        self.src.write_text(text)
        self.download.side_effect = ValueError("source returned HTTP 404")
        self.assertFalse(gate(self.root, "HEAD"))

    def test_unreachable_source_never_excuses_an_unfinished_review_in_the_base(self):
        self.src.write_text(URL + "\n" + current_manifest())
        self.complete()
        good = v.read(self.log)
        self.download.side_effect = ValueError("source returned HTTP 403")
        for field in ("review", "documents"):
            with self.subTest(field=field):
                book = v.read(self.log)
                del book["items"]["two"][field]
                v.write(self.log, book)
                self.commit()
                self.bank.write_text(self.bank.read_text() + "\n")
                self.assertEqual(v.settled(self.root, BANK, self.rows), {"one"})
                self.assertFalse(gate(self.root, "HEAD"))
                v.write(self.log, good)

    def test_shared_handbook_is_live_once_per_run_and_each_bank_is_checked(self):
        self.src.write_text(URL + "\n" + current_manifest())
        self.complete()
        sibling = "data/sibling-questions.json"
        v.write(self.root / sibling, list(self.rows.values()))
        v.write(v.ledger(self.root, sibling), dict(v.read(self.log), bank=sibling))
        self.git("add", "data", "audits")
        self.download.reset_mock()
        # Copying the verdict to a different bank must still fail.
        self.assertFalse(gate(self.root, "HEAD"))
        self.download.assert_called_once_with(URL)
        self.download.side_effect = TimeoutError()
        out = self.out / "audit"
        self.assertFalse(v.audit(self.root, [BANK, sibling], out))
        self.assertEqual(self.download.call_count, 2)
        self.assertEqual(v.read(out / "summary.json")["counts"], {"blocked": 4})
        self.assertIn("example.org", v.read(out / "example-questions.json")["results"]["one"])
        self.download.side_effect = None
        self.assertFalse(v.audit(self.root, [BANK, sibling], out))
        self.assertEqual(self.download.call_count, 3)
        self.assertEqual(v.read(out / "summary.json")["counts"], {"verified": 2, "blocked": 2})

    def test_new_state_and_v2_exams_check_the_ledger_source_before_fetching(self):
        # The example bank already existed. Its original manifest is unchanged.
        self.complete()
        self.commit()
        state = "data/example-ca-questions.json"
        second = "data/v2/other/test1.json"
        for bank, row in [
            (state, dict(self.rows["one"], state="CA", sourceQuestionId="one")),
            (second, dict(id="one", stem="How old?", options=["18", "20"], correct=[0],
                          explanation="The minimum age is 18.")),
        ]:
            with self.subTest(path=bank):
                source = f"tools/references/{Path(bank).stem}/sources.md"
                manifest = self.root / source
                manifest.parent.mkdir(parents=True)
                manifest.write_text(URL)
                v.write(self.root / bank, [row])
                v.write(v.ledger(self.root, bank), dict(bank=bank, sources=source,
                                                        items={"one": v.read(self.log)["items"]["one"]}))
                self.git("add", ".")
                self.download.reset_mock()
                with self.assertRaisesRegex(ValueError, source):
                    gate(self.root, "HEAD", allow_unreachable=True)
                self.download.assert_not_called()

                manifest.write_text(URL + "\n" + current_manifest())
                rows = dict(v.banks.items(self.root, bank))
                packet = self.out / (Path(bank).stem + ".json")
                v.make_packet(self.root, bank, rows, packet)
                data = v.read(packet)
                data["one"]["review"].update(reviewer="reader", reason="Section 7 expressly fixes this age.",
                                             math="none", **dict.fromkeys(v.CRITERIA, True))
                v.write(packet, data)
                v.record(self.root, bank, rows, packet)
                with patch.object(v.check_sources, "require_current", wraps=v.check_sources.require_current) as verify:
                    self.assertTrue(gate(self.root, "HEAD"))
                    verify.assert_called_once_with(manifest.read_text(), rows=rows)
                self.commit()

    def test_current_source_scope_does_not_backfill_or_treat_a_split_as_a_new_exam(self):
        prior = {BANK, "data/v2/old/test1.json", "data/v2/new/notes.md"}
        for path in (BANK, "data/example-questions_en.json", "data/questions_es.json",
                     "data/v2/old/test2.json", "data/v2/basics/new.json", "data/v2-study/new.es.json",
                     "data/quizzes/example.json"):
            self.assertFalse(new_exam_bank(path, prior), path)
        for path in ("data/new-questions.json", "data/new-tx-questions.json", "data/v2/new/test1.json",
                     "data/v2/new/test2.json"):
            self.assertTrue(new_exam_bank(path, prior), path)

    def test_new_or_modified_unverified_row_blocks_legacy_bank(self):
        self.log.unlink()
        v.write(self.bank, [self.rows["one"], dict(self.rows["two"], explanation="Changed.")])
        self.assertFalse(gate(self.root, "HEAD"))
        v.write(self.bank, list(self.rows.values()))
        v.write(self.root / "data/new.json", [self.rows["one"]])
        self.git("add", "data")
        self.assertFalse(gate(self.root, "HEAD"))

    def test_unreadable_files_and_unsafe_report_directory(self):
        with self.assertRaises(ValueError):
            v.audit(self.root, [BANK], self.root / "data")
        self.bank.write_text("[]")
        folder = self.out / "out"
        self.assertFalse(v.audit(self.root, [BANK], folder))
        self.assertEqual(v.read(folder / "summary.json")["unreadable"], [BANK])
        self.log.write_text('{"items": {}, "items": {}}')
        with self.assertRaisesRegex(ValueError, "duplicate"):
            self.status()
