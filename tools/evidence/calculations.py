"""Recompute a reviewer's arithmetic and match its result to the answer or explanation.

    {"expression":"(23-15)/15*100", "places":1, "result":"53.3", "unit":"%", "target":"explanation"}
    {"expression":"12*2.5", "result":"30", "unit":"mg", "target":"answer"}
    {"start":"2024-02-28", "days":2, "result":"2024-03-01", "target":"answer"}

Use "" for unitless results. The reviewer checks inputs, formula, unit conversions,
rounding rules and completeness. These checks only reproduce the supplied work.
"""

import ast
from datetime import date, timedelta
from decimal import Decimal, localcontext
from fractions import Fraction
import math
import operator
import re


OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}
CARDINALS = "zero one two three four five six seven eight nine ten eleven twelve".split()
CARDINALS_NL = "nul één twee drie vier vijf zes zeven acht negen tien elf twaalf".split()
MONTHS_NL = "januari februari maart april mei juni juli augustus september oktober november december".split()


def engineering(name, args):
    """Use degrees throughout. Only allow explicit, bounded real functions."""
    if name in ("sin", "cos", "tan") and len(args) == 1:
        angle = args[0] % 360
        if name == "tan" and angle % 180 == 90:
            raise ValueError("undefined tangent")
        if angle % 90 == 0:
            index = int(angle / 90)
            return Fraction({"sin": (0, 1, 0, -1), "cos": (1, 0, -1, 0), "tan": (0,) * 4}[name][index])
        result = {"sin": math.sin, "cos": math.cos, "tan": math.tan}[name](math.radians(angle))
    elif name == "acos" and len(args) == 1 and -1 <= args[0] <= 1:
        result = math.degrees(math.acos(args[0]))
    elif name == "atan2" and len(args) == 2 and any(args):
        result = math.degrees(math.atan2(*args))
    elif ((name == "sqrt" and len(args) == 1) or
          (name == "root" and len(args) == 2 and args[1] in range(2, 13))):
        if args[0] < 0:
            raise ValueError("expected a nonnegative radicand")
        with localcontext() as ctx:
            ctx.prec = 50
            value = Decimal(args[0].numerator) / Decimal(args[0].denominator)
            degree = 2 if name == "sqrt" else int(args[1])
            return Fraction(value.sqrt() if degree == 2 else value ** (Decimal(1) / degree))
    else:
        raise ValueError("unsupported function or arguments")
    # Keep guard digits beyond the displayed precision, then resume rational arithmetic.
    return Fraction(format(result, ".15g"))


def compute(expression: str, places=None) -> Fraction:
    if not isinstance(expression, str) or not re.fullmatch(r"[a-z0-9.,+*/ ()-]{1,160}", expression):
        raise ValueError("expected a bounded arithmetic expression")

    def visit(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            # Preserve decimal inputs exactly, including trailing zeroes.
            literal = ast.get_source_segment(expression, node)
            if not re.fullmatch(r"[0-9.]+", literal):
                raise ValueError("expected a decimal literal")
            return Fraction(literal)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and not node.keywords:
            if type(places) is not int or not 0 <= places <= 8:
                raise ValueError("engineering functions require 0 to 8 rounding places")
            return engineering(node.func.id, [visit(arg) for arg in node.args])
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
            return -visit(node.operand)
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](visit(node.left), visit(node.right))
        raise ValueError("unsupported operation")

    expression = expression.strip()
    tree = ast.parse(expression, mode="eval")
    if not any(isinstance(node, (ast.BinOp, ast.Call)) for node in ast.walk(tree)):
        raise ValueError("show the calculation, not just the result")
    return visit(tree.body)


def displayed_value(result: str, check: dict) -> Fraction:
    """Parse an explicit display convention without changing the target text."""
    if len(result) > 160:
        raise ValueError("result too long")
    if "format" in check:
        form = check["format"]
        if form in ("cardinal-en", "cardinal-nl"):
            words = CARDINALS if form == "cardinal-en" else CARDINALS_NL
            if form == "cardinal-nl" and result == "Eén":
                return Fraction(1)
            if result.lower() in words and result in (result.lower(), result.capitalize(), result.title()):
                return Fraction(words.index(result.lower()))
        elif form == "grouped-en":
            if re.fullmatch(r"-?[1-9][0-9]{0,2}(?:,[0-9]{3})+(?:\.[0-9]+)?", result):
                return Fraction(result.replace(",", ""))
        elif form == "grouped-nl":
            if re.fullmatch(r"-?[1-9][0-9]{0,2}(?:\.[0-9]{3})+(?:,[0-9]{2})?", result):
                return Fraction(result.replace(".", "").replace(",", "."))
        elif form == "fraction":
            if re.fullmatch(r"-?[0-9]+/[1-9][0-9]*", result):
                return Fraction(result)
        elif form == "multiplier-en":
            factors = {"double": 2, "doubles": 2, "twice": 2, "halve": Fraction(1, 2),
                       "halves": Fraction(1, 2), "half": Fraction(1, 2)}
            if result.lower() in factors and result in (result.lower(), result.capitalize()):
                return Fraction(factors[result.lower()])
        elif form in ("station-100", "station-1000"):
            width = 2 if form == "station-100" else 3
            if re.fullmatch(rf"[0-9]+\+[0-9]{{{width}}}(?:\.[0-9]+)?", result):
                return Fraction(result.replace("+", ""))
        elif form == "deg-min" and check.get("unit") == "":
            match = re.fullmatch(r"(-?)([0-9]{1,3})°([0-5][0-9])′", result)
            if match:
                value = int(match[2]) + Fraction(int(match[3]), 60)
                return -value if match[1] else value
        raise ValueError("invalid result or display format")
    # Without an explicit format, only Dutch euro cents allow a comma.
    if check.get("unit") == "€" and re.fullmatch(r"-?[0-9]+,[0-9]{2}", result):
        result = result.replace(",", ".")
    if not re.fullmatch(r"-?(?:[0-9]+|[0-9]*\.[0-9]+)", result):
        raise ValueError("expected a decimal result")
    return Fraction(result)


def calendar_result(check: dict) -> str:
    if set(check) == {"start", "days", "result", "target"} and type(check["days"]) is int:
        return (date.fromisoformat(check["start"]) + timedelta(days=check["days"])).isoformat()
    step = "days" if "days" in check else "months"
    if (set(check) != {"start", step, "format", "result", "target"} or
            type(check[step]) is not int or check["format"] not in ("date-nl", "day-month-nl")):
        raise ValueError("expected calendar days or months with a Dutch date format")
    short = check["format"] == "day-month-nl"
    source = ("2001-" if short else "") + check["start"]
    start = date.fromisoformat(source)
    if start.isoformat() != source or (short and abs(check[step]) >= (365 if step == "days" else 12)):
        raise ValueError("expected an ISO date or MM-DD with an offset shorter than a year")
    if step == "days":
        delta = timedelta(days=check["days"])
        end = start + delta
        # A yearless answer must hold both in and adjacent to leap years.
        if short and len({(start.replace(year=y) + delta).isoformat()[5:] for y in range(2000, 2004)}) != 1:
            raise ValueError("date depends on leap year")
    else:
        years, month = divmod(start.month - 1 + check["months"], 12)
        # Reject ambiguous month-end adjustments. A yearless date must exist in every year.
        end = date(2001 if short else start.year + years, month + 1, start.day)
    return f"{end.day} {MONTHS_NL[end.month - 1]}" + ("" if short else f" {end.year}")


def result_pattern(check: dict) -> str:
    result = check["result"]
    if not isinstance(result, str):
        raise ValueError("write the result as a string")
    if "start" in check:
        end = calendar_result(check)
        if result != end:
            raise ValueError(f"expected {end}")
        return re.escape(result)

    if set(check) - {"expression", "result", "places", "unit", "target", "format"}:
        raise ValueError("unexpected calculation field")
    displayed = displayed_value(result, check)
    value = compute(check["expression"], check.get("places"))
    if "places" in check:
        places = check["places"]
        if type(places) is not int or not 0 <= places <= 12:
            raise ValueError("places must be an integer between 0 and 12")
        scale = 10**places
        # Round halves away from zero. Never round unless explicitly requested.
        value = Fraction(int(abs(value) * scale + Fraction(1, 2)), scale) * (-1 if value < 0 else 1)
    if value != displayed:
        raise ValueError(f"expected {value}")
    unit = check["unit"]
    if not isinstance(unit, str) or len(unit) > 32 or unit.strip() != unit:
        raise ValueError("expected a unit or an empty string")
    number = re.escape(result)
    currency, _, denominator = unit.partition("/")
    if currency in ("$", "£", "€", "¥", "₹", "₱"):
        if "/" in unit and not denominator:
            raise ValueError("expected a unit after the currency slash")
        suffix = re.escape("/" + denominator) if denominator else ""
        return re.escape(currency) + r"\s*" + number + suffix
    return number + (r"\s*" + re.escape(unit) if unit else r"(?!\s*%)")


def targets(item: dict, target: str) -> list[str]:
    if "_studyTranslation" in item:
        item = {**item, **item["_studyTranslation"]}
    if target == "explanation":
        return [item.get("explanation", item.get("why", item.get("line", "")))]
    if target != "answer":
        raise ValueError("target must be answer or explanation")
    if "numeric" in item:
        return item["numeric"]["answers"]
    if "correctIndex" in item or "answer" in item:
        index = item.get("correctIndex", item.get("answer"))
        if "options" in item:
            return [item["options"][index]]
        return [item["option" + "ABCD"[index]]]
    if "blanks" in item:
        return [options[index] for options, index in zip(item["blanks"], item["correct"], strict=True)]
    if item.get("format") == "matrix":
        options = item["columns"]
    elif item.get("format") == "highlight":
        options = re.findall(r"\{\{([^{}]+)\}\}", item.get("passage") or item["stem"])
    elif "groups" in item:
        options = [option for group in item["groups"] for option in group["options"]]
    else:
        options = item["options"]
    return [options[index] for index in item["correct"]]


def verify(checks: list, item: dict) -> None:
    if not isinstance(checks, list) or not checks or not isinstance(item, dict):
        raise ValueError("expected a nonempty list of calculations and a question")
    for n, check in enumerate(checks, 1):
        try:
            if not isinstance(check, dict):
                raise ValueError("expected a calculation object")
            pattern = result_pattern(check)
            # Require a complete result, including the currency or any station
            # and angle components. Keep an explicit unary plus valid.
            token = rf"(?<![\w.,/°′″-])(?<!\d\+){pattern}(?![\w/%°′″]|[.,+]\d)"
            if not any(
                not text[:match.start()].rstrip().endswith(("$", "£", "€", "¥", "₹", "₱"))
                for text in targets(item, check["target"])
                for match in re.finditer(token, text.replace("−", "-"))
            ):
                raise ValueError("result with its unit not found in the selected target")
        except (ArithmeticError, AttributeError, LookupError, SyntaxError, TypeError, ValueError) as exc:
            raise ValueError(f"calculation {n}: {exc}") from exc
