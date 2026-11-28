"""Guard shared wording and saved answer positions when a state reorders options."""
import runpy
import unittest
from pathlib import Path

resolve = runpy.run_path(str(Path(__file__).with_name("build.py")))["resolve_entry"]


class InheritanceTest(unittest.TestCase):
    def setUp(self):
        self.base = {"questionId": "RE-EXAMPLE-001", "question": "Shared question?",
                     "optionA": "Correct", "optionB": "Wrong one", "optionC": "Wrong two",
                     "optionD": "Wrong three", "correctAnswer": "A", "correctIndex": 0}
        self.lookup = {self.base["questionId"]: self.base}
        self.row = {"nationalId": self.base["questionId"],
                    "optionMap": {"optionA": "optionB", "optionB": "optionA"},
                    "overrides": {"questionId": "REXX-EXAMPLE-001",
                                  "correctAnswer": "B", "correctIndex": 1}}

    def test_national_edit_follows_state_answer_order(self):
        self.base["optionA"] = "Shorter correct answer"
        result = resolve(self.row, self.lookup)
        self.assertEqual(result["optionB"], "Shorter correct answer")
        self.assertEqual(result["optionA"], "Wrong one")
        self.assertEqual(result["correctAnswer"], "B")
        self.assertEqual(result["questionId"], "REXX-EXAMPLE-001")

    def test_mapping_cannot_silently_move_key(self):
        del self.row["overrides"]["correctAnswer"]
        del self.row["overrides"]["correctIndex"]
        with self.assertRaises(ValueError):
            resolve(self.row, self.lookup)

    def test_state_specific_wording_wins(self):
        self.row["overrides"]["question"] = "State-specific question?"
        self.row["overrides"]["optionB"] = "State-specific correct answer"
        result = resolve(self.row, self.lookup)
        self.assertEqual(result["question"], "State-specific question?")
        self.assertEqual(result["optionB"], "State-specific correct answer")


if __name__ == "__main__":
    unittest.main()
