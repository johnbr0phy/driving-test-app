"""Recompute a reviewer's arithmetic and match its result to the answer or explanation.

    {"expression":"(23-15)/15*100", "places":1, "result":"53.3", "unit":"%", "target":"explanation"}
    {"expression":"12*2.5", "result":"30", "unit":"mg", "target":"answer"}
    {"start":"2024-02-28", "days":2, "result":"2024-03-01", "target":"answer"}

Use "" for unitless results. The reviewer checks inputs, formula, unit conversions,
rounding rules and completeness. These checks only reproduce the supplied work.
"""

import ast
from datetime import date, timedelta
from fractions import Fraction
import operator
import re


OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def compute(expression: str) -> Fraction:
    if not isinstance(expression, str) or not re.fullmatch(r"[0-9.+*/ ()-]{1,160}", expression):
        raise ValueError("expected arithmetic with decimal numbers and + - * /")

    def visit(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            # Preserve decimal inputs exactly, including trailing zeroes.
            return Fraction(ast.get_source_segment(expression, node))
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
            return -visit(node.operand)
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](visit(node.left), visit(node.right))
        raise ValueError("unsupported operation")

    expression = expression.strip()
    tree = ast.parse(expression, mode="eval")
    if not any(isinstance(node, ast.BinOp) for node in ast.walk(tree)):
        raise ValueError("show the calculation, not just the result")
    return visit(tree.body)


def result_pattern(check: dict) -> str:
    result = check["result"]
    if not isinstance(result, str):
        raise ValueError("write the result as a string")
    if "start" in check:
        if set(check) != {"start", "days", "result", "target"} or type(check["days"]) is not int:
            raise ValueError("expected start date and integer calendar days")
        end = date.fromisoformat(check["start"]) + timedelta(days=check["days"])
        if result != end.isoformat():
            raise ValueError(f"expected {end.isoformat()}")
        return re.escape(result)

    if set(check) - {"expression", "result", "places", "unit", "target"}:
        raise ValueError("unexpected calculation field")
    # A Dutch euro amount uses a comma and exactly two cents digits.
    # Parse only that unambiguous form. The displayed result still has to
    # match the original string exactly, including its decimal separator.
    decimal = result
    if check.get("unit") == "€" and re.fullmatch(r"-?[0-9]+,[0-9]{2}", result):
        decimal = result.replace(",", ".")
    if not re.fullmatch(r"-?(?:[0-9]+|[0-9]*\.[0-9]+)", decimal) or len(decimal) > 160:
        raise ValueError("expected a decimal result")
    value = compute(check["expression"])
    if "places" in check:
        places = check["places"]
        if type(places) is not int or not 0 <= places <= 12:
            raise ValueError("places must be an integer between 0 and 12")
        scale = 10**places
        # Round halves away from zero. Never round unless explicitly requested.
        value = Fraction(int(abs(value) * scale + Fraction(1, 2)), scale) * (-1 if value < 0 else 1)
    if value != Fraction(decimal):
        raise ValueError(f"expected {value}")
    unit = check["unit"]
    if not isinstance(unit, str) or len(unit) > 32 or unit.strip() != unit:
        raise ValueError("expected a unit or an empty string")
    number = re.escape(result)
    if unit in ("$", "£", "€", "¥", "₹"):
        return re.escape(unit) + r"\s*" + number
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
            # Avoid matching 5 inside -5, 1.5, 50, 5/8 or 5,000, and mg inside mg/kg.
            token = rf"(?<![\w.,/-]){pattern}(?![\w/%]|[.,]\d)"
            if not any(re.search(token, text.replace("−", "-")) for text in targets(item, check["target"])):
                raise ValueError("result with its unit not found in the selected target")
        except (ArithmeticError, AttributeError, LookupError, SyntaxError, TypeError, ValueError) as exc:
            raise ValueError(f"calculation {n}: {exc}") from exc
