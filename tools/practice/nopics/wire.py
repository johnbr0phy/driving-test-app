"""Write the Norway pictures into lib/signImages.ts from road.json and sea.json.

Usage, from the repo root: python3 -I tools/practice/nopics/wire.py
It replaces the two blocks between the "Norway pictures" markers and changes nothing else.
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "..")
TS = os.path.join(ROOT, "lib", "signImages.ts")
START, END = "  // Norway pictures: written by tools/practice/nopics/wire.py", "  // End of Norway pictures"

questions, pictures = {}, {}
for name in ("road.json", "sea.json"):
    d = json.load(open(os.path.join(HERE, name), encoding="utf-8"))
    assert not set(d["questions"]) & set(questions) and not set(d["pictures"]) & set(pictures), name
    questions.update(d["questions"])
    pictures.update({k: v["alt"] for k, v in d["pictures"].items()})
assert set(questions.values()) == set(pictures), set(questions.values()) ^ set(pictures)
for p in pictures:
    assert os.path.exists(os.path.join(ROOT, "public", "signs", p + ".svg")), p


def block(rows):
    return "\n".join([START] + [f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}," for k, v in rows.items()] + [END]) + "\n"


s = open(TS, encoding="utf-8").read()
s = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\n", "", s, flags=re.S)
for const, rows in (("SIGN_BY_QUESTION_ID", questions), ("SIGN_DESCRIPTIONS", pictures)):
    i = s.index(f"export const {const}")
    j = s.index("\n};", i) + 1
    s = s[:j] + block(rows) + s[j:]
open(TS, "w", encoding="utf-8").write(s)
print(len(questions), "questions,", len(pictures), "pictures")
