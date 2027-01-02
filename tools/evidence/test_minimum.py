"""Exercise the production entry point independently of the source review."""
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import verify


class MinimumTest(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.git("init", "-q")
        self.git("commit", "--allow-empty", "-qm", "base")
        self.path = "data/example-questions.json"
        self.rows = [dict(questionId=f"Q{i}", question=f"Which rule applies in case {i}?",
                          optionA="One", optionB="Two", optionC="Three", optionD="Four")
                     for i in range(201)]

    def git(self, *args):
        subprocess.run(["git", "-c", "user.name=Test", "-c", "user.email=test@example.org", *args],
                       cwd=self.root, check=True)

    def put(self, path, rows):
        verify.write(self.root / path, rows)
        self.git("add", path)

    def check(self):
        with patch.object(verify, "ROOT", self.root), patch("changes.gate", return_value=True), \
                patch("sys.argv", ["verify.py", "changed", "--base", "HEAD"]):
            self.assertTrue(verify.main())

    def test_guanajuato_pilot(self):
        from minimum import require_size
        pilot = Path("data/mxgto-questions.json")
        require_size(pilot, 120)
        for path, size in [(pilot, 119), (pilot, 121), (self.path, 120)]:
            with self.assertRaises(ValueError):
                require_size(path, size)

    def test_new_bank_boundary(self):
        for size in (199, 200, 201):
            with self.subTest(size=size):
                self.put(self.path, self.rows[:size])
                if size < 200:
                    with self.assertRaisesRegex(ValueError, "199 distinct.*at least 200"):
                        self.check()
                else:
                    self.check()

    def test_renumbered_repeat_with_shuffled_options_does_not_count(self):
        copy = dict(self.rows[0], questionId="copy", question=" Which rule applies in case 0? ",
                    optionA="Two", optionB="One")
        self.put(self.path, self.rows[:199] + [copy])
        with self.assertRaisesRegex(ValueError, "199 distinct"):
            self.check()

    def test_v2_counts_all_sections_of_one_exam_only(self):
        rows = [dict(id=f"Q{i}", stem=f"What is {i} squared?") for i in range(200)]
        self.put("data/v2/demo/test1.json", rows[:100])
        self.put("data/v2/demo/test2.json", {"questions": rows[100:]})
        self.check()
        self.put("data/v2/other/test1.json", rows[:199])
        with self.assertRaisesRegex(ValueError, "data/v2/other: 199"):
            self.check()

    def test_existing_bank_edits_and_translation_do_not_create_an_exam(self):
        self.put(self.path, self.rows[:12])
        self.git("commit", "-qm", "old bank")
        self.put(self.path, self.rows[:13])
        self.put("data/example-questions_es.json", self.rows[:13])
        self.check()

    def test_state_selection_uses_only_the_chosen_rows(self):
        self.put(self.path, self.rows)
        self.git("commit", "-qm", "national bank")
        for size in (199, 200):
            ids = [row["questionId"] for row in self.rows[:size]]
            self.put("data/universal/demo-ca.json", dict(bank=self.path, categories={"rules": ids}))
            if size == 199:
                with self.assertRaisesRegex(ValueError, "demo-ca.json: 199"):
                    self.check()
            else:
                self.check()

    def test_new_state_counts_its_own_file_and_its_list_together(self):
        self.put(self.path, self.rows)
        self.git("commit", "-qm", "national bank")
        own = [dict(row, questionId=f"CA{i}", question=f"What does California ask in case {i}?")
               for i, row in enumerate(self.rows[:130])]
        ids = [row["questionId"] for row in self.rows]

        def listing(count):
            self.put("data/universal/demo-ca.json",
                     dict(exam="demo-ca", bank=self.path, categories={"rules": ids[:count]}))

        self.put("data/example-ca-questions.json", own)
        for count, short in ((69, "199"), (70, None)):
            listing(count)
            if short:
                with self.assertRaisesRegex(ValueError, f"example-ca-questions.json: {short}"):
                    self.check()
            else:
                self.check()
        # A listed question the state already asks is one question, not two.
        self.put("data/example-ca-questions.json", own[:-1] + [dict(self.rows[0], questionId="CA129")])
        with self.assertRaisesRegex(ValueError, "199"):
            self.check()

    def test_fast_build_rejects_short_plan_before_writing(self):
        spec = dict(bankFile=self.path, categories=[dict(perTest=50, pool=199)])
        verify.write(self.root / "spec.json", spec)
        result = subprocess.run(["python3", "-I", "tools/fastbuild/check_bank.py", self.root, "--new"],
                                text=True, capture_output=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("at least 200", result.stderr)
