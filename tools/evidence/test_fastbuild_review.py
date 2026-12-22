"""The fast build's packet and record script, from packets to both committed records."""
import contextlib
import io
import json
from pathlib import Path
import sys
import tempfile
import unittest
import warnings

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "fastbuild"))
import difficulty
import review as r
import verify

URL = "https://www.example.gov/manual"
N = 12


class Page:
    """A source page. The real fetcher has its own tests."""
    def __init__(self):
        self.text = " ".join(f"Rule {i}: the limit in case {i} is {i + 20} metres exactly." for i in range(1, N + 1))

    def document(self, url):
        return self.text, "hash"

    def verify(self, url, quote):
        if quote not in self.text:
            raise ValueError("quotation absent from source")
        return "hash"


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory())).resolve()
        self.dir = self.root / "tools/next100/demo"
        self.dir.mkdir(parents=True)
        self.page = Page()
        self.rows = [dict(questionId=f"D-{i:03d}", category="demoA", question=f"What is the limit in case {i}?",
                          optionA=f"{i + 20} metres", optionB=f"{i + 40} metres", optionC=f"{i + 60} metres",
                          optionD=f"{i + 80} metres", correctAnswer="A", correctIndex=0,
                          explanation=f"The manual sets the limit for case {i}.") for i in range(1, N + 1)]
        self.save()
        verify.write(self.dir / "spec.json", dict(bankFile="data/demo-questions.json"))
        verify.write(self.dir / "keysources.json", {x["questionId"]: f"F{i:03d} manual rule {i}" for i, x in enumerate(self.rows, 1)})
        (self.dir / "sources.md").write_text(f"Original questions. {URL} fetched 2026-12-21")
        facts = [(f"F{i:03d}", "AAA", "number", f"The limit in case {i} is {i + 20} metres.", "manual rule") for i in range(1, N + 1)]
        cites = {f"F{i:03d}": dict(url=URL, edition="2026", locator=f"Rule {i}",
                                   quote=f"the limit in case {i} is {i + 20} metres exactly") for i in range(1, N + 1)}
        (self.dir / "facts.py").write_text(f"FACTS = {facts!r}\nEVIDENCE = {cites!r}\n")
        self.exam = r.Exam(self.dir, root=self.root, work=self.root / "work", live=self.page)
        live = verify.Sources
        verify.Sources = lambda: self.page
        self.addCleanup(setattr, verify, "Sources", live)
        self.enterContext(contextlib.redirect_stdout(io.StringIO()))
        self.enterContext(warnings.catch_warnings())
        warnings.simplefilter("ignore", ResourceWarning)  # options_only.py and blind_answers.py

    def save(self):
        verify.write(self.root / "data/demo-questions.json", self.rows)

    def answer(self, n, *, pick=None, why="K", novice="knowledge", skip=()):
        """Answer every packet. Readers pick the key unless told otherwise."""
        folder = self.exam.round(n)
        private = verify.read(folder / "private.json")
        views = self.exam.views()
        for name, path in r.READS.items():
            out = {}
            for token, m in private[name].items():
                if name in skip:
                    continue
                want = (pick or {}).get(m["id"], views[m["id"]]["key"])
                letter = next(c for c, k in m["options"].items() if k == want)
                out[token] = (dict(novice=novice, rule=f"Knowing the limit for {m['id']}") if name == "novice"
                              else dict(pick=letter, why=why, conf="high", read="ok", note=""))
            verify.write(folder / path, out)

    def judge(self, n, **change):
        folder = self.exam.round(n) / "evidence"
        for path in folder.glob("read-*.json"):
            part = verify.read(path)
            verify.write(folder / path.name.replace("read", "verdicts"), {q: {
                **dict.fromkeys(verify.CRITERIA, True), "math": "none", "reason": f"The quoted rule sets the limit for {q}",
                "mistakes": {c: f"Uses the limit of another case, {o}" for c, o in x["options"].items() if c != x["key"]},
                "defence": f"The figure for {q} has to be known" if x["defence_needed"] else "", **change}
                for q, x in part["items"].items()})

    def ready(self):
        r.packets(self.exam, 1, True)
        self.answer(1)
        r.seed(self.exam, 1)
        r.subject(self.exam, 1)

    def test_one_read_of_each_kind_makes_both_records(self):
        self.ready()
        self.judge(1)
        self.assertTrue(r.record(self.exam))
        log = verify.read(self.root / "audits/difficulty/demo-questions.json")
        difficulty.check(self.exam.views(), log)
        self.assertEqual(log["items"]["D-001"]["pick"], 0)
        self.assertEqual(set(r.verify.check(self.root, self.exam.bank, self.exam.rows()).values()), {"verified"})

    def test_readers_never_get_a_key_or_question_id(self):
        r.packets(self.exam, 1, True)
        for name in ("opts/blind.json", "novice/questions.json", "blind/rev/questions.json"):
            text = (self.exam.round(1) / name).read_text()
            for word in ("D-0", "correct", "explanation", "The manual sets", "F00"):
                self.assertNotIn(word, text, name)
        self.assertNotIn("What is", (self.exam.round(1) / "opts/blind.json").read_text())

    def test_only_changed_questions_are_read_again_and_old_reads_do_not_carry_over(self):
        self.ready()
        self.judge(1)
        self.rows[2]["optionB"] = "7 metres"
        self.rows[4]["explanation"] = "Reworded: the manual sets this limit for case 5."
        self.save()
        with self.assertRaisesRegex(ValueError, "2 of 12"):
            r.record(self.exam)
        self.assertEqual(r.packets(self.exam, 2), 1)  # readers do not see explanations
        self.answer(2)
        self.assertEqual(r.seed(self.exam, 2)["needCitations"], [])
        self.assertEqual(r.subject(self.exam, 2)["items"], 2)
        with self.assertRaisesRegex(ValueError, "no verdict"):
            r.record(self.exam)
        self.judge(2)
        self.assertTrue(r.record(self.exam))

    def test_a_changed_fact_sheet_sends_the_whole_bank_back(self):
        self.ready()
        self.judge(1)
        with (self.dir / "facts.py").open("a") as f:
            f.write("# corrected\n")
        r.packets(self.exam, 2)
        r.seed(self.exam, 2)
        self.assertEqual(r.subject(self.exam, 2)["items"], N)

    def test_objections_giveaways_and_confirmed_cues_block_the_record(self):
        self.ready()
        self.judge(1, alternatives=False)
        with self.assertRaisesRegex(ValueError, "objection"):
            r.record(self.exam)
        self.judge(1, mistakes={"B": "Uses the limit of another case"})
        with self.assertRaisesRegex(ValueError, "per wrong option"):
            r.record(self.exam)
        self.judge(1)
        self.answer(1, novice="giveaway")
        with self.assertRaisesRegex(ValueError, "giveaway"):
            r.record(self.exam)
        self.answer(1, why="S")
        verify.write(self.exam.round(1) / "opts/confirm.json", {"D-001": dict(cue=True, why="longest")})
        with self.assertRaisesRegex(ValueError, "confirmed giveaway"):
            r.record(self.exam)

    def test_a_reader_can_check_its_own_file_before_handing_it_in(self):
        self.ready()
        self.assertIn("no verdicts file", r.lint(self.exam, 1, 1)[0])
        self.judge(1, defence="The same words every time")
        self.assertEqual(len(r.lint(self.exam, 1, 1)), 1)
        self.judge(1, defence="")
        self.assertEqual(len(r.lint(self.exam, 1, 1)), N)
        self.judge(1, answer=False, reason="Case 4 has two limits")  # an objection is a finished read
        self.assertEqual(r.lint(self.exam, 1, 1), [])
        self.judge(1)
        self.assertEqual(r.lint(self.exam, 1, 1), [])

    def test_a_packet_reader_can_check_its_own_answers(self):
        folder = self.root / "round-1/blind/rev"
        folder.mkdir(parents=True)
        questions, answers = folder / "questions.json", folder / "answers.json"
        options = dict(A="1", B="2", C="3", D="4")
        verify.write(questions, [dict(id=f"Q00{i}", question="Which limit?", options=options) for i in (1, 2, 3)])
        self.assertEqual(r.answered(questions, answers), ["Q001", "Q002", "Q003"])  # nothing saved
        verify.write(answers, dict(Q001=dict(pick="B", conf="high"), Q002=dict(pick="Z")))
        self.assertEqual(r.answered(questions, answers), ["Q002", "Q003"])
        verify.write(answers, {f"Q00{i}": dict(pick="B", conf="high") for i in (1, 2, 3)})
        self.assertEqual(r.answered(questions, answers), [])
        with self.assertRaises(ValueError):
            r.answered(questions, self.root / "answers.json")

    def test_score_reports_unfinished_reads_and_keeps_unfixed_items_open(self):
        r.packets(self.exam, 1, True)
        self.answer(1, skip=("blind",))
        self.assertEqual(r.score(self.exam, 1, ["opts", "novice", "blind"]), dict(complete=False, missing={"blind": N}))
        self.answer(1, novice="giveaway", pick={"D-002": 3}, why="S")
        first = r.score(self.exam, 1, ["opts", "novice", "blind"])
        self.assertEqual((len(first["confirm"]), first["disagreements"], len(first["giveaways"])), (N - 1, ["D-002"], N))
        verify.write(self.exam.round(1) / "opts/confirm.json",
                     {q: dict(cue=q == "D-001", why="longest") for q in first["confirm"]})
        self.assertEqual(r.score(self.exam, 1, ["opts"])["cues"], ["D-001"])
        self.assertEqual(r.packets(self.exam, 2), 0)  # nothing rewritten
        again = r.score(self.exam, 2, ["opts", "novice", "blind"])
        self.assertEqual((again["cues"], len(again["giveaways"])), (["D-001"], N))

    def test_a_sample_is_read_before_the_bank_exists(self):
        spec = dict(bankFile="data/later.json", stateCode="DEMO", questionIdPrefix="D-",
                    categories=[dict(key="demoA", segment="AAA", perTest=50)])
        verify.write(self.dir / "spec.json", spec)
        q = lambda k: [(f"What is the limit in case {i}?", f"{i} m", [f"{i + j} m" for j in (100, 200, 300)], "Why.", "F001 manual") for i in range(k)]
        (self.dir / "q_aaa.py").write_text(f"Q = {q(10)!r}")
        with self.assertRaisesRegex(ValueError, "needs 36"):
            r.sample(self.exam)
        (self.dir / "q_aaa.py").write_text(f"Q = {q(40)!r}")
        self.assertEqual(r.sample(self.exam), 40)
        self.assertFalse((self.root / "data/later.json").exists())
        opts = self.exam.work / "sample/opts"
        key = verify.read(opts / "private-key.json")
        self.assertFalse(r.sample_score(self.exam)["complete"])
        for i, name in enumerate(r.SAMPLE_READS):  # three readers, three different finds each
            verify.write(opts / f"{name}.json", {t: dict(pick=k["key"], why="S" if i * 3 <= n < i * 3 + 3 else "K")
                                                 for n, (t, k) in enumerate(key.items())})
        found = r.sample_score(self.exam)["confirm"]
        self.assertEqual(len(found), 9)
        verify.write(opts / "confirm.json", {x: dict(cue=True, why="longest") for x in found})
        self.assertFalse(r.sample_score(self.exam)["pass"])
        verify.write(opts / "confirm.json", {x: dict(cue=n < 6, why="longest") for n, x in enumerate(found)})
        self.assertTrue(r.sample_score(self.exam)["pass"])

    def test_scouts_add_cues_to_fix_but_do_not_move_the_gate(self):
        r.packets(self.exam, 1, True)
        self.answer(1)
        folder = self.exam.round(1)
        before = r.score(self.exam, 1, ["opts"])
        private = verify.read(folder / "private.json")["opts"]
        views = self.exam.views()
        scout = {t: dict(pick=next(c for c, k in m["options"].items() if (k == views[m["id"]]["key"]) == (m["id"] != "D-002")),
                         why="S" if m["id"] in ("D-001", "D-002") else "K") for t, m in private.items()}
        verify.write(folder / "opts/scout-1.json", scout)
        self.assertEqual(r.score(self.exam, 1, ["opts"])["confirm"], ["D-001"])  # D-002 was a miss
        verify.write(folder / "opts/confirm.json", {"D-001": dict(cue=True, why="longest")})
        after = r.score(self.exam, 1, ["opts"])
        self.assertEqual(after["cues"], ["D-001"])
        for field in ("pass", "overall", "verdict"):
            self.assertEqual(after[field], before[field])

    def test_a_ledger_from_an_earlier_run_is_not_trusted_for_changed_questions(self):
        path = self.root / "audits/evidence/demo-questions.json"
        old = dict(claim="old", url=URL, edition="2020", locator="p1", quote="an old passage about something else")
        verify.write(path, dict(bank=self.exam.bank, sources="tools/next100/demo/sources.md", items={
            x["questionId"]: dict(author="earlier", citations=[old], calculations=[], review={}) for x in self.rows}
            | {"D-001": dict(author="earlier", citations=[old], calculations=[])}))
        r.packets(self.exam, 1, True)
        self.rows[1]["question"] = "In case 2, what is the limit?"
        self.save()
        r.packets(self.exam, 2)
        r.seed(self.exam, 2)
        claims = {q: e["citations"][0]["claim"] for q, e in verify.read(path)["items"].items()}
        self.assertEqual([q for q, c in claims.items() if c != "old"], ["D-001", "D-002"])

    def test_bad_quotes_fail_early_and_the_collector_keeps_manual_work(self):
        self.assertTrue(r.quotes(self.exam))
        self.page.text = self.page.text.replace("case 3 is", "case 3 was")
        self.assertFalse(r.quotes(self.exam))
        r.packets(self.exam, 1, True)
        r.seed(self.exam, 1)
        with self.assertRaisesRegex(ValueError, "D-003"):
            r.subject(self.exam, 1)
        path = self.root / "audits/evidence/demo-questions.json"
        book = verify.read(path)
        book["items"]["D-003"]["citations"][0]["quote"] = "the limit in case 3 was 23 metres exactly"
        verify.write(path, book)
        r.seed(self.exam, 1)
        self.assertEqual(r.subject(self.exam, 1)["items"], N)


if __name__ == "__main__":
    unittest.main()
