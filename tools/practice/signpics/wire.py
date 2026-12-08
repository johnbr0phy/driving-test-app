"""Write the question map and alt texts of pics.py into lib/signImages.ts.

Usage, from the repo root: python3 -I tools/practice/signpics/wire.py
It replaces the two blocks between the "Sign pictures" markers and changes nothing else.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "..")
sys.path.insert(0, HERE)
from pics import PICS, QUESTIONS  # noqa: E402

TS = os.path.join(ROOT, "lib", "signImages.ts")
START, END = "  // Sign pictures: written by tools/practice/signpics/wire.py", "  // End of sign pictures"
for p in set(QUESTIONS.values()) | set(PICS):
    assert os.path.exists(os.path.join(ROOT, "public", "signs", p + ".svg")), p


def block(rows):
    return "\n".join([START] + [f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}," for k, v in rows.items()] + [END]) + "\n"


s = open(TS, encoding="utf-8").read()
s = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\n", "", s, flags=re.S)
for const, rows in (("SIGN_BY_QUESTION_ID", QUESTIONS), ("SIGN_DESCRIPTIONS", {k: v["alt"] for k, v in PICS.items()})):
    for k in rows:
        assert f'\n  "{k}":' not in s, k
    i = s.index(f"export const {const}")
    j = s.index("\n};", i) + 1
    s = s[:j] + block(rows) + s[j:]
open(TS, "w", encoding="utf-8").write(s)
print(len(QUESTIONS), "questions,", len(PICS), "pictures")
