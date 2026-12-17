import json
import subprocess
import tempfile
import unittest
from pathlib import Path

from banks import discover, items


class BanksTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def put(self, path, data):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(data if isinstance(data, str) else json.dumps(data), encoding="utf-8")

    def test_identity_includes_bank(self):
        for path in ("data/questions.json", "data/questions_zh.json",
                     "data/exam-tx-questions.json", "data/questions_proof.json"):
            self.put(path, [{"questionId": "A", "sourceQuestionId": "B"}])
        self.put("data/dmvStateSources.json", {})
        self.put("data/v2/basics/gcse.json", [])
        files = discover(self.root)
        self.assertEqual(files, ["data/exam-tx-questions.json", "data/questions.json", "data/questions_zh.json"])
        for path in files:
            self.assertEqual(items(self.root, path), [("A", {"questionId": "A", "sourceQuestionId": "B"})])

    def test_shared_context_and_study_key(self):
        first = "data/v2/exam/one.json"
        second = "data/v2/exam/two.json"
        study = "data/v2-study/exam.es.json"
        self.put(first, {"stimuli": [{"id": "S", "text": "Table"}], "questions": [{"id": "Q1"}]})
        self.put(second, [{"id": "Q2", "stimulusId": "S", "format": "numeric", "numeric": {"answers": ["3"]}}])
        self.put(study, {"Q2": {"stem": "¿Cuántos?"}})
        self.assertEqual(len(discover(self.root)), 3)
        for file in (second, study):
            [(qid, row)] = items(self.root, file)
            self.assertEqual(qid, "Q2")
            self.assertEqual(row["_stimulus"]["text"], "Table")
            self.assertEqual(row["numeric"]["answers"], ["3"])
        self.assertEqual(row["_studyTranslation"]["stem"], "¿Cuántos?")
        self.put(study, '{"Q2":{"stem":"one"},"Q2":{"stem":"two"}}')
        with self.assertRaisesRegex(ValueError, "Repeated"):
            items(self.root, study)
        self.put(first, [{"id": "Q1"}])
        with self.assertRaises(ValueError):
            items(self.root, second)

    def test_assets_and_sibling_files_from_same_revision(self):
        path = "data/questions.json"
        self.put(path, [{"questionId": "A"}])
        self.put("lib/signImages.ts", '''export const SIGN_BY_QUESTION_ID: Record<string, string> = {
            // "A": "old",
            "A": "stop",
};
export const SIGN_DESCRIPTIONS: Record<string, string> = {
            "stop": "Octagon",
};
''')
        self.put("public/signs/stop.svg", "old")
        self.put("data/v2/x/a.json", {"stimuli": [{"id": "S", "text": "old"}], "questions": [{"id": "Q"}]})
        v2 = "data/v2/x/b.json"
        self.put(v2, [{"id": "B", "stimulusId": "S", "figure": {"src": "/figures/a.png"}}])
        self.put("public/figures/a.png", "old")
        for args in (["init", "-q"], ["add", "."],
                     ["-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "base"]):
            subprocess.run(["git", *args], cwd=self.root, check=True)
        self.put("public/signs/stop.svg", "new")
        self.put("public/figures/a.png", "new")
        self.put("data/v2/x/a.json", {"stimuli": [{"id": "S", "text": "new"}], "questions": [{"id": "Q"}]})
        for file, name in [(path, "_sign"), (v2, "figure")]:
            [(qid, old)] = items(self.root, file, "HEAD")
            [(new_id, new)] = items(self.root, file)
            self.assertEqual(qid, new_id)
            self.assertNotEqual(old[name]["sha256"], new[name]["sha256"])
        self.assertEqual(old["_stimulus"]["text"], "old")
        self.assertEqual(new["_stimulus"]["text"], "new")

    def test_supplements(self):
        self.put("data/quizzes/x.json", {"questions": [{"correctIndex": 0}]})
        self.put("data/v2/basics/gcse.json", [{"id": "lesson", "rule": "a rule", "questions": [{"answer": 1}]}])
        quiz, basics = discover(self.root)
        self.assertEqual(items(self.root, quiz), [("1", {"correctIndex": 0})])
        self.assertEqual(items(self.root, basics),
                         [("lesson-1", {"answer": 1, "_lesson": {"id": "lesson", "rule": "a rule"}})])

    def test_never_return_partial_bank(self):
        path = "data/demo-questions.json"
        for bad in ([], [{}], [{"questionId": "Q"}, {"questionId": "Q"}], [{"questionId": "Q"}, None], "{"):
            self.put(path, bad)
            with self.subTest(doc=bad), self.assertRaises(ValueError):
                items(self.root, path)
