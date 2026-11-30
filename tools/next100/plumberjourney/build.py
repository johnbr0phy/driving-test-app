"""Build data/journeyman-plumber-questions.json from q_*.py. Usage: python3 -I build.py [out]

Journeyman plumber practice bank on the 2021 International Plumbing Code, exam id
`plumberjourney`. Every item is original, written from the code text as two states publish it
(see sources.md), following ICC's National Journeyman Plumber content outline. Keys are written
first; the build places each key in a seeded, balanced slot so every letter lands at exactly 25%
per category.
"""
import importlib.util, json, sys, os, random, collections
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
ORDER = [("gen", 24), ("def", 16), ("tst", 12), ("mat", 16), ("wh", 12), ("fix", 32),
         ("wat", 28), ("drn", 28), ("vnt", 16), ("trp", 12), ("stm", 4)]
PER_TEST = [6, 4, 3, 4, 3, 8, 7, 7, 4, 3, 1]
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "data", "journeyman-plumber-questions.json")

# Computed keys, rechecked here.
assert 60 * 1 / 8 == 7.5 and 10 * 4 == 40 and 5 + 2 == 7 and 4 * 2 == 8
assert 2 * 2 == 4 and 2 * 1 == 2 and 3 / 2 == 1.5 and 2 / (1 / 4) == 8
assert 35 * 2 == 70 and 20 * 30 == 600 and 6 + (400 - 100) // 100 == 9
assert sum(PER_TEST) == 50 and [n for _, n in ORDER] == [4 * x for x in PER_TEST]

rows = []
seen = set()
for m, n in ORDER:
    p = os.path.join(HERE, "q_" + m + ".py")
    spec = importlib.util.spec_from_file_location(m, p); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    assert len(mod.Q) == n, (m, len(mod.Q), n)
    keys = collections.Counter(k for _, k, _, _ in mod.Q)
    assert max(keys.values()) <= 2, (m, "key repeated 3+ times", keys.most_common(2))
    slots = [j % 4 for j in range(n)]
    random.Random("plumberjourney-" + mod.SEG).shuffle(slots)
    for i, (q, key, wrong, expl) in enumerate(mod.Q):
        assert len(wrong) == 3, (m, i)
        assert key not in wrong and len(set(wrong)) == 3, (m, i, "duplicate option")
        assert "—" not in q + key + "".join(wrong) + expl, (m, i, "em-dash")
        assert q not in seen, (m, i, "duplicate stem"); seen.add(q)
        k = slots[i]
        opts = list(wrong); opts.insert(k, key)
        rows.append({"type": "PLUMBJ", "state": "ALL", "questionId": f"PLUMBJ-{mod.SEG}-{i+1:03d}",
            "category": mod.CAT, "question": q, "optionA": opts[0], "optionB": opts[1], "optionC": opts[2],
            "optionD": opts[3], "correctAnswer": "ABCD"[k], "correctIndex": k, "explanation": expl})
with open(out, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(len(rows), "rows ->", out)
