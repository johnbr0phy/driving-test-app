"""Build data/crcst-questions.json from q_*.py. Usage: python3 -I build.py [out]

Each q_<seg>.py holds CAT, SEG and Q, a list of
(stem, key, [three wrong options in display order], explanation, key letter).
The key letter keeps every question's answer letter where the bank first put it,
so the A to D balance (50 each) does not move when wording changes. IDs are
SPD-<SEG>-<nnn> in list order: never reorder, insert or delete items, because
progress is stored by ID and the four tests take each category in ID order.
"""
import importlib.util, json, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
# Category pools (ID order in the bank is DEC, DEP, PCE, PRO, PRP, STO, STR).
ORDER = {"dec": 44, "dep": 28, "pce": 8, "pro": 16, "prp": 40, "sto": 20, "str": 44}
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "data", "crcst-questions.json")
rows = []
seen = set()
for m, n in ORDER.items():
    p = os.path.join(HERE, "q_" + m + ".py")
    spec = importlib.util.spec_from_file_location(m, p); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    assert len(mod.Q) == n, (m, len(mod.Q), "pool size changed")
    for i, (q, key, wrong, expl, letter) in enumerate(mod.Q):
        qid = f"SPD-{mod.SEG}-{i+1:03d}"
        assert len(wrong) == 3, qid
        assert len(set([key, *wrong])) == 4, (qid, "duplicate option")
        assert q not in seen, (qid, "duplicate stem"); seen.add(q)
        for s in (q, key, *wrong, expl):
            assert "\u2014" not in s, (qid, "em dash")
        k = "ABCD".index(letter)
        opts = list(wrong); opts.insert(k, key)
        rows.append({"type": "CRCST", "state": "ALL", "questionId": qid,
            "category": mod.CAT, "question": q, "optionA": opts[0], "optionB": opts[1], "optionC": opts[2],
            "optionD": opts[3], "correctAnswer": letter, "correctIndex": k, "explanation": expl})
with open(out, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(len(rows), "rows ->", out)
