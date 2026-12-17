import unittest

from calculations import verify


DOSE = {"expression": "12 * 2.5", "unit": "mg", "result": "30", "target": "answer"}
ITEM = {"optionA": "30 mg", "optionB": "3 mg", "correctIndex": 0, "explanation": "Growth was 53.3%."}


class CalculationTests(unittest.TestCase):
    def test_exact_and_rounded(self):
        percent = {"expression": "(23-15)/15*100", "places": 1, "unit": "%",
                   "result": "53.3", "target": "explanation"}
        verify([DOSE, percent], ITEM)
        percent.pop("places")
        with self.assertRaisesRegex(ValueError, "calculation 2"):
            verify([DOSE, percent], ITEM)

    def test_decimal_inputs_and_negative_tie(self):
        verify([dict(DOSE, expression="(.1 + .2) * 100")], ITEM)
        verify([dict(DOSE, expression="-9/4", result="-2.3", unit="", places=1)],
               {"numeric": {"answers": ["-2.3"]}})

    def test_euro_cents(self):
        check = {"expression": "325 * .21", "unit": "€", "result": "68,25", "target": "answer"}
        item = dict(ITEM, optionA="€ 68,25")
        verify([check], item)
        for text in ["€ 68.25", "€ 68,250", "€ 168,25", "€ 68,26", "68,25", "£ 68,25"]:
            with self.subTest(text=text), self.assertRaises(ValueError):
                verify([check], dict(item, optionA=text))
        for amount in ["68,250", "68,2", "68,24", "0.068,25", "6,8,25"]:
            with self.subTest(amount=amount), self.assertRaises(ValueError):
                verify([dict(check, result=amount)], dict(item, optionA="€ " + amount))
        with self.assertRaises(ValueError):
            verify([dict(check, unit="£")], dict(item, optionA="£ 68,25"))

    def test_dates(self):
        item = {"correct": [1], "options": ["2024-03-02", "2024-03-01"]}
        check = {"start": "2024-02-28", "days": 2, "result": "2024-03-01", "target": "answer"}
        verify([check], item)
        for change in ({"days": 3}, {"days": False}, {"start": "2023-02-29"},
                       {"days": 99999999999999}, {"result": "2024-03-02"}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                verify([dict(check, **change)], item)

    def test_wrong_field_or_distractor(self):
        with self.assertRaises(ValueError):
            verify([DOSE], dict(ITEM, correctIndex=1, explanation="30 mg"))
        with self.assertRaises(ValueError):
            verify([dict(DOSE, target="explanation")], ITEM)

    def test_number_and_unit_boundaries(self):
        for text in ["-30 mg", "−30 mg", "130 mg", "0.30 mg", "30 mg/kg", "30 mgx", "30 g"]:
            with self.subTest(text=text), self.assertRaises(ValueError):
                verify([DOSE], dict(ITEM, optionA=text))
        for text in ["30,000", "30.5", "30/4", "30 %", "30%"]:
            with self.subTest(text=text), self.assertRaises(ValueError):
                verify([dict(DOSE, unit="")], dict(ITEM, optionA=text))

    def test_rejects_invalid_checks(self):
        for checks in [None, [], [{}], ["pass"], [dict(DOSE, places=True)],
                       [dict(DOSE, result=30)], [dict(DOSE, unit=None)],
                       [dict(DOSE, target="optionA")], [dict(DOSE, places=100000000)]]:
            with self.subTest(checks=checks), self.assertRaises(ValueError):
                verify(checks, ITEM)

    def test_restricted_expressions(self):
        for expression in ["__import__('os')", "30", "(30)", "30 + 1", "30 *", "1 / 0", "10 ** 12",
                           "61//2", "0x1e + 0", "3e1 + 0", "1+" * 1000 + "30"]:
            with self.subTest(expression=expression), self.assertRaises(ValueError):
                verify([dict(DOSE, expression=expression)], ITEM)

    def test_quiz_basics_and_rich_choices(self):
        for item in [{"options": ["30 mg"], "correctIndex": 0},
                     {"options": ["30 mg"], "answer": 0},
                     {"blanks": [["3 mg", "30 mg"]], "correct": [1]},
                     {"format": "matrix", "columns": ["30 mg", "unknown"], "correct": [0]},
                     {"format": "highlight", "stem": "{{3 mg}} {{30 mg}}", "correct": [1]},
                     {"groups": [{"options": ["30 mg"]}], "correct": [0]}]:
            with self.subTest(item=item):
                verify([DOSE], item)
