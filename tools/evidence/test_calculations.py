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

    def test_exact_display_conventions(self):
        for form, result, unit, expression, answer in [
            ("grouped-en", "1,380", "kN", "46*30", "1,380 kN and 164 kN·m"),
            ("grouped-en", "1,012,000", "₱", "1000000+12000", "₱1,012,000"),
            ("grouped-en", "1,999.50", "m", "2000-.50", "1,999.50 m"),
            ("grouped-nl", "28.000", "€", "280*100", "€ 28.000"),
            ("grouped-nl", "1.000.000,25", "€", "1000000+.25", "€ 1.000.000,25"),
            ("cardinal-en", "Three", "", "2+1", "Three"),
            ("cardinal-en", "six", "loads", "3*2", "six loads"),
            ("cardinal-nl", "één", "cent", "3-2", "één cent"),
            ("cardinal-nl", "Eén", "cent", "3-2", "Eén cent"),
            ("cardinal-nl", "Twee", "", "4/2", "Twee"),
            ("multiplier-en", "Double", "", "12000/6000", "Double widths"),
            ("station-100", "26+00", "", "2780-180", "Station 26+00"),
            ("station-1000", "2+503", "m", "2375+128", "2+503 m"),
            ("deg-min", "356°35′", "", "360+3+20/60-6-45/60", "356°35′"),
            ("deg-min", "-3°25′", "", "3+20/60-6-45/60", "-3°25′"),
            ("fraction", "5/3", "", "(9-4)/(4-1)", "The ratio is 5/3."),
        ]:
            with self.subTest(result=result):
                item = dict(ITEM, optionA=answer)
                check = dict(DOSE, expression=expression, unit=unit, format=form, result=result)
                verify([check], item)
                with self.assertRaises(ValueError):
                    verify([dict(check, expression=expression + "+1")], item)
                with self.assertRaises(ValueError):
                    verify([check], dict(item, optionA=answer.replace(result, "9" + result)))

    def test_no_inferred_or_malformed_grouping(self):
        for form, result in [("grouped-en", "13,80"), ("grouped-en", "1,38,000"),
                             ("grouped-nl", "1.38.000"), ("grouped-nl", "1.380,0"),
                             ("cardinal-en", "Threefold"), ("cardinal-en", "tHree"),
                             ("other", "1380"), (None, "1380")]:
            with self.subTest(result=result), self.assertRaisesRegex(ValueError, "display format"):
                verify([dict(DOSE, result=result, format=form)], ITEM)
        for form, result in [("grouped-nl", "1.380"), ("grouped-en", "1,380")]:
            check = dict(DOSE, format=form, result=result, expression="138/100")
            with self.assertRaises(ValueError):
                verify([check], dict(ITEM, optionA=result + " mg"))

    def test_currency_per_volume(self):
        rate = dict(DOSE, expression="340/2", result="170", unit="₱/m³")
        verify([rate], dict(ITEM, optionA="₱170/m³"))
        for text in ["$170/m³", "₱170", "₱170/m²", "₱170/m³/s", "₱170.8/m³"]:
            with self.subTest(text=text), self.assertRaises(ValueError):
                verify([rate], dict(ITEM, optionA=text))

    def test_calendar_months(self):
        full = dict(start="2007-05-01", months=216, result="1 mei 2025", format="date-nl", target="answer")
        short = dict(start="10-10", months=3, result="10 januari", format="day-month-nl", target="answer")
        for check in (full, short):
            item = dict(ITEM, optionA=check["result"])
            verify([check], item)
            for changes in [dict(months=True), dict(months=1), dict(days=4), dict(format="nl"),
                            dict(start="02-29"), dict(start="2007-02-29"), dict(start="2007-01-31", months=1)]:
                with self.subTest(changes=changes), self.assertRaises(ValueError):
                    verify([dict(check, **changes)], item)
        with self.assertRaises(ValueError):
            verify([dict(short, months=15)], dict(ITEM, optionA="10 januari"))
        may = dict(start="05-03", days=15, result="18 mei", format="day-month-nl", target="answer")
        verify([may], dict(ITEM, optionA="18 mei"))
        with self.assertRaisesRegex(ValueError, "leap year"):
            verify([dict(may, start="02-28", days=1, result="1 maart")], dict(ITEM, optionA="1 maart"))
        verify([dict(full, start="2026-05-01", months=-12)], dict(ITEM, optionA="1 mei 2025"))

    def test_rounded_survey_calculations(self):
        for expression, places, result in [
            ("sqrt(1.625*1.625-0.285*0.285)", 3, "1.600"), ("90*sin(30)", 2, "45.00"),
            ("180*tan(30)", 2, "103.92"), ("atan2(3,4)", 2, "36.87"),
            ("acos(cos(30)*cos(60))", 2, "64.34"), ("cos(90)", 2, "0.00"),
            ("(root(2,5)-1)*100", 0, "15"), ("sin(-90)", 0, "-1"),
            ("sqrt(100000000000001)-10000000", 8, "0.00000005"),
        ]:
            check = dict(DOSE, expression=expression, unit="", result=result, places=places)
            with self.subTest(expression=expression):
                verify([check], dict(ITEM, optionA=result))
                with self.assertRaises(ValueError):
                    verify([dict(check, result="999")], dict(ITEM, optionA="999"))
                del check["places"]
                with self.assertRaises(ValueError):
                    verify([check], dict(ITEM, optionA=result))

    def test_reject_invalid_functions_and_formats(self):
        for expr in ["tan(90)", "tan(-270)", "atan2(0,0)", "sqrt(-1)", "root(4,0)",
                     "sin(1,2)", "acos(2)", "abs(-30)", "math.sqrt(900)", "3e1+0", "sqrt(9e2)"]:
            with self.subTest(expr=expr), self.assertRaises(ValueError):
                verify([dict(DOSE, expression=expr, places=2)], ITEM)
        for form, result in [("station-100", "1+000"), ("station-1000", "1+00"),
                             ("deg-min", "0°60′"), ("fraction", "1/0")]:
            with self.assertRaisesRegex(ValueError, "display format"):
                verify([dict(DOSE, format=form, unit="", result=result)], ITEM)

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
        verify([dict(DOSE, unit="")], dict(ITEM, optionA="+30"))
        for text in ["30,000", "30.5", "30/4", "30 %", "30%", "1+30", "30+50",
                     "30°15′", "10°30′", "₱30", "€ 30", "$30"]:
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
