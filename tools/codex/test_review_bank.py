"""Run with python3 -I tools/codex/test_review_bank.py."""
import importlib.util
import io
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

spec = importlib.util.spec_from_file_location("review_bank", Path(__file__).with_name("review_bank.py"))
review = importlib.util.module_from_spec(spec)
spec.loader.exec_module(review)


def item(n, question, key):
    return dict(questionId=f"STATE-{n}", sourceQuestionId=f"BASE-{n}", category="benefits",
                question=question, explanation="A licensed practitioner must certify the need for 90 days.",
                optionA=key, optionB="Seven", optionC="Eight", optionD="Three",
                correctAnswer="A", correctIndex=0)


class ReviewTests(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.folder = Path(t.name) / "run"
        self.bank = Path(t.name) / "bank.json"
        self.rows = [item(i, f"Which rule applies in scenario {i}?", f"Coverage {i}") for i in range(10)]
        review.write(self.bank, self.rows)
        with redirect_stdout(io.StringIO()):
            review.prepare(self.bank, self.folder)
        self.form = review.read(self.folder / "review.json")
        self.form.update(outline="Checked the benefits domain", sources=[
            dict(first="STATE-0", last="STATE-9", reference="Benefits handbook section 2")],
            decisions={q["questionId"]: "Time is additional context" for q in self.rows})
        for stage in ("blind", "options"):
            path = self.folder / stage
            key = review.read(path / "private-key.json")
            answers = {}
            for i, (token, row) in enumerate(key.items()):
                # Deliberately miss some options-only picks, maintaining the full denominator.
                if stage == "blind":
                    answers[token] = dict(pick=row["key"], conf="med", read="ok")
                else:
                    answers[token] = dict(pick=row["key"] if i < 5 else self.other(row["key"]), why="G")
            review.write(path / "rev/answers.json", answers)

    @staticmethod
    def other(letter):
        return "A" if letter != "A" else "B"

    def check(self):
        review.write(self.folder / "review.json", self.form)
        with redirect_stdout(io.StringIO()):
            review.verify(self.bank, self.folder)

    def test_complete_inherited_form_and_anonymous_files(self):
        self.check()
        audit = review.read(self.folder / "audit.json")
        self.assertEqual(len(audit["inherited"]), len(self.rows))
        self.assertIn("90 days", audit["flags"]["STATE-0"][0])
        for path, fields in [("options/rev/blind.json", {"id", "options"}),
                             ("blind/rev/questions.json", {"id", "question", "options"})]:
            for entry in review.read(self.folder / path):
                self.assertEqual(set(entry), fields)

    def test_skipped_inherited_item_and_unresolved_flag(self):
        self.form["sources"][0]["last"] = "STATE-8"
        with self.assertRaisesRegex(ValueError, "Unreviewed"):
            self.check()
        self.form["sources"][0]["last"] = "STATE-9"
        del self.form["decisions"]["STATE-2"]
        with self.assertRaisesRegex(ValueError, "Unresolved wording"):
            self.check()

    def test_changed_explanation_invalidates_old_review(self):
        self.rows[0]["explanation"] += " Only in emergencies."
        review.write(self.bank, self.rows)
        with self.assertRaisesRegex(ValueError, "Bank changed"):
            self.check()

    def test_saved_choice_and_mapping_cannot_move(self):
        for changes in [dict(correctIndex=1, correctAnswer="B"), dict(sourceQuestionId="other")]:
            review.write(self.bank, [{**self.rows[0], **changes}, *self.rows[1:]])
            with self.assertRaisesRegex(ValueError, "slots changed"):
                review.prepare(self.bank, self.folder, self.folder / "items.json")

    def test_shortcut_and_near_repetitions(self):
        flags, _ = review.screen([
            item(1, "Who can approve use of an STC?", "STC holder"),
            item(2, "With $1,000 deductible, 80/20 and $6,000 in costs, how much?", "$2,000"),
            item(3, "How much of $6,000 with 80/20 and a $1,000 deductible?", "$2,000"),
            item(4, "How can a client lower a disability premium?", "Longer elimination period"),
            item(5, "To lower a disability premium, what would help?", "Increase elimination period"),
        ])
        self.assertIn("stc", str(flags["STATE-1"]))
        self.assertIn("STATE-3", str(flags["STATE-2"]))
        self.assertIn("STATE-5", str(flags["STATE-4"]))

    def test_missing_conditions_need_a_source_review(self):
        cases = [
            ("Who will the insurer pay if Pat owns the policy?", "Pay Pat", "Pat owns it.", "entitlement"),
            ("What comes before disinfectant?", "Wash", "Wash then immerse.", "drying"),
            ("What is the pilot's role during a tow?", "Monitor brakes", "Apply the brakes.", "command"),
            ("Which process cools steel in still air?", "Normalizing", "It air cools.", "temperature"),
        ]
        for stem, key, explanation, signal in cases:
            q = dict(item(1, stem, key), explanation=explanation)
            self.assertIn(signal, str(review.screen([q])[0]))
        q["question"] = "Steel cools in still air from above the upper critical temperature. Which process?"
        self.assertNotIn("starting temperature", str(review.screen([q])[0]))

    def test_single_modal_and_reused_choices_in_another_order(self):
        first = dict(item(1, "How does the value change?", "It can fall"),
                     optionB="It must rise", optionC="It must double", optionD="It must fall")
        other = dict(first, questionId="STATE-2", question="What would a fixed policy do?",
                     optionB=first["optionC"], optionC=first["optionB"])
        flags, _ = review.screen([first, other])
        self.assertIn("certainty", str(flags["STATE-1"]))
        self.assertIn("Same four options as STATE-1", str(flags["STATE-2"]))

    def test_unexpectedly_good_options_only_picks_block_signoff(self):
        directory = self.folder / "options"
        picks = {token: dict(pick=answer["key"], why="K")
                 for token, answer in review.read(directory / "private-key.json").items()}
        review.write(directory / "rev/answers.json", picks)
        with self.assertRaisesRegex(ValueError, "score failed"):
            self.check()

    def test_recheck_carries_only_identical_rows_and_remaps_letters(self):
        self.rows[4]["explanation"] += " An exception applies."
        review.write(self.bank, self.rows)
        current = self.folder.with_name("new")
        with redirect_stdout(io.StringIO()):
            review.prepare(self.bank, current, previous=self.folder)
        for mode in ("options", "blind"):
            directory = current / mode
            self.assertEqual(len(review.read(directory / "carried.json")), 9)
            [changed] = review.read(directory / "rev/changed.json")
            token = changed["id"]
            rec = review.read(directory / "private-key.json")[token]
            self.assertIn("STATE-4", rec.values())
            choice = dict(pick=rec["key"], why="K", read="ok", conf="high")
            review.write(directory / "rev/answers.json", {token: choice})
        self.folder = current
        self.check()
        with redirect_stdout(io.StringIO()):
            self.assertEqual(review.verify_packets(self.rows, current, "blind"), ([], 0))

    def test_shortest_pick_and_duplicate_stem(self):
        self.rows[0]["question"] = self.rows[1]["question"]
        with self.assertRaisesRegex(ValueError, "Identical stems"):
            review.screen(self.rows)
        row = item(4, "Pick the right answer", "OK")
        with self.assertRaisesRegex(ValueError, "short keys"):
            review.verify_sources([row], dict(sources=[dict(first="STATE-4", last="STATE-4",
                reference="Section 2")], decisions={"STATE-4": "Review"}, outline="Topic", length_review=""))

    def test_missing_or_inconsistent_responses(self):
        p = self.folder / "blind/rev/answers.json"
        answers = review.read(p)
        review.write(p, {})
        with self.assertRaisesRegex(ValueError, "Incomplete"):
            self.check()
        answers["Q001"]["pick"] = self.other(answers["Q001"]["pick"])
        review.write(p, answers)
        with self.assertRaisesRegex(ValueError, "Unresolved blind"):
            self.check()
        self.form["blind_resolutions"]["STATE-0"] = "Checked the cited policy"
        self.check()
        answers["Q002"]["pick"] = self.other(answers["Q002"]["pick"])
        review.write(p, answers)
        with self.assertRaisesRegex(ValueError, "below 90%"):
            self.check()

    def test_confirmed_cue_or_required_reread_stops_review(self):
        p = self.folder / "options/rev/answers.json"
        a = review.read(p)
        token = next(iter(a))
        qid = review.read(self.folder / "options/private-key.json")[token]["questionId"]
        a[token]["why"] = "S"
        review.write(p, a)
        self.form["surface_resolutions"][qid] = dict(cue=True, why="Only plausible role")
        with self.assertRaisesRegex(ValueError, "cues"):
            self.check()
        self.form["surface_resolutions"][qid] = dict(cue=False, why="Requires the stated policy threshold")
        p = self.folder / "blind/rev/answers.json"
        a = review.read(p)
        a["Q006"]["read"] = "reread"
        review.write(p, a)
        with self.assertRaisesRegex(ValueError, "re-read"):
            self.check()


if __name__ == "__main__":
    unittest.main()
