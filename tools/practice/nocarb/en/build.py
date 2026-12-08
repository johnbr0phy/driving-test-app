"""Build data/nocarb-questions_en.json from the Bokmal bank plus the English text in t_*.py.

Run from the repo root:  python3 -I tools/practice/nocarb/en/build.py
Every structural field (questionId, order, type, state, category, correctAnswer, correctIndex)
is copied from data/nocarb-questions.json. Only the question, options and explanation come from
the t_*.py sources, with the options in the order of the built Bokmal bank. Nothing is written
when a check fails.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True

from t_ans_kjt import T as T_ANS_KJT  # noqa: E402
from t_far_tra import T as T_FAR_TRA  # noqa: E402
from t_reg_ski import T as T_REG_SKI  # noqa: E402
from t_vik import T as T_VIK  # noqa: E402

BASE = os.path.join(ROOT, "data", "nocarb-questions.json")
OUT = os.path.join(ROOT, "data", "nocarb-questions_en.json")
TEXT = ["question", "optionA", "optionB", "optionC", "optionD", "explanation"]
BANNED = re.compile("[\u2012-\u2015\u2018\u2019\u201c\u201d\u00ab\u00bb]|all of the above|none of the above", re.I)
# American words where British English is wanted, and Norwegian units or decimals left in.
US = re.compile(r"\b(tires?|colors?|center|(?:kilo)?meters?|trucks?|license|sidewalk|parking lot|highway|freeway|"
                r"trunk|yield|turn signals?|high beams?|low beams?|percent|maneuver)\b", re.I)
NORWEGIAN = re.compile(r"km/t|\d,\d{1,2}(?!\d)|\b(og|ikke|hvis|eller|veien|bilen)\b")
NUMBER = re.compile(r"\d+(?:[.,: ]\d+)*")


def numbers(text):
    """Digits only, so 3 500 = 3,500, 1,6 = 1.6 and 08-tiden = 08:00."""
    return {re.sub(r"\D", "", n) for n in NUMBER.findall(text.replace(":00", ""))}


def check(b, t):
    qid, errs = b["questionId"], []
    for f in TEXT:
        v = t[f]
        if not v.strip() or v != v.strip():
            errs.append(f"{qid}: empty or padded {f}")
        for name, rx in (("banned text", BANNED), ("American word", US), ("Norwegian left", NORWEGIAN)):
            m = rx.search(v)
            if m:
                errs.append(f"{qid}: {name} in {f}: {m.group(0)!r}")
        if f.startswith("option") and numbers(b[f]) - {""} != numbers(v) - {""}:
            errs.append(f"{qid}: numbers differ in {f}: {b[f]!r} / {v!r}")
    if len({t["option" + k] for k in "ABCD"}) != 4:
        errs.append(f"{qid}: duplicate options")
    return errs


def main() -> int:
    text: dict = {}
    for part in (T_FAR_TRA, T_ANS_KJT, T_REG_SKI, T_VIK):
        dup = set(part) & set(text)
        if dup:
            print("duplicate ids in sources:", sorted(dup))
            return 1
        text.update(part)
    with open(BASE, encoding="utf-8") as f:
        base = json.load(f)
    ids = [q["questionId"] for q in base]
    missing, extra = [i for i in ids if i not in text], sorted(set(text) - set(ids))
    if missing or extra:
        print("missing:", missing, "extra:", extra)
        return 1
    out, errs = [], []
    for q in base:
        t = text[q["questionId"]]
        if len(t) != len(TEXT):
            errs.append(f"{q['questionId']}: needs {len(TEXT)} fields, has {len(t)}")
            continue
        row = {**q, **dict(zip(TEXT, t))}
        errs += check(q, row)
        out.append(row)
    if errs:
        print("\n".join(errs))
        print(f"FAIL: {len(errs)} problem(s), nothing written")
        return 1
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"wrote {os.path.relpath(OUT, ROOT)} ({len(out)} questions)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
