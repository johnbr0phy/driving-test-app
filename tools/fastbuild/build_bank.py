"""Build a v1 bank from a fast-build spec. Usage: python3 -I tools/fastbuild/build_bank.py <dir>

<dir> holds spec.json (tools/fastbuild/SPEC.md) and one q_<segment>.py per category, in spec
order. Each q file defines

    Q = [
        ("Stem ending in a question mark?", "key", ["wrong 1", "wrong 2", "wrong 3"], "Explanation."),
        ...
    ]

and optionally CHECKS = [(expression_value, expected), ...] for computed keys. The key goes in
slot i % 4, so every letter is keyed 25% of the time with no shuffle. Writes spec["bankFile"]
(the questionId is <prefix><SEGMENT>-NNN). Replaces a per-exam build.py.
"""
import importlib.util
import json
import os
import sys

if len(sys.argv) != 2:
    sys.exit(__doc__)
d = sys.argv[1]
spec = json.load(open(os.path.join(d, "spec.json"), encoding="utf-8"))
rows, errors = [], []
for cat in spec["categories"]:
    seg = cat.get("segment")
    if not seg:
        errors.append(f"category {cat['key']} needs a segment (e.g. \"ENG\")")
        continue
    path = os.path.join(d, f"q_{seg.lower()}.py")
    if not os.path.exists(path):
        errors.append(f"missing {path}")
        continue
    mspec = importlib.util.spec_from_file_location(f"q_{seg}", path)
    mod = importlib.util.module_from_spec(mspec)
    mspec.loader.exec_module(mod)
    for got, want in getattr(mod, "CHECKS", []):
        if got != want:
            errors.append(f"{path}: computed check {got!r} != {want!r}")
    want = cat["perTest"] * 4
    if len(mod.Q) != want:
        errors.append(f"{path}: {len(mod.Q)} items, needs {want}")
    for i, item in enumerate(mod.Q):
        q, key, wrong, expl = item
        if len(wrong) != 3 or key in wrong or len(set(wrong)) != 3:
            errors.append(f"{path} item {i + 1}: needs one key and three distinct wrong options")
            continue
        k = i % 4
        opts = list(wrong)
        opts.insert(k, key)
        rows.append({
            "type": spec["stateCode"], "state": "ALL",
            "questionId": f"{spec['questionIdPrefix']}{seg}-{i + 1:03d}",
            "category": cat["key"], "question": q,
            "optionA": opts[0], "optionB": opts[1], "optionC": opts[2], "optionD": opts[3],
            "correctAnswer": "ABCD"[k], "correctIndex": k, "explanation": expl,
        })
if errors:
    sys.exit("FAIL\n" + "\n".join("  " + e for e in errors))
with open(spec["bankFile"], "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(f"{len(rows)} rows -> {spec['bankFile']}")
