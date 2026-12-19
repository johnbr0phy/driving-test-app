"""Build a v1 bank from a fast-build spec. Usage: python3 -I tools/fastbuild/build_bank.py <dir>

<dir> holds spec.json (tools/fastbuild/SPEC.md) and one q_<segment>.py per category, in spec
order. Each q file defines

    Q = [
        ("Stem ending in a question mark?", "key", ["wrong 1", "wrong 2", "wrong 3"], "Explanation.", "source tag"),
        ...
    ]

The fifth field names where the key comes from: a section of sources.md or a URL fragment, at
least 6 characters ("HSE L74 para 81"). A missing or vague tag fails the build, so every key
is traceable. Optionally DROPPED = {n, ...} lists 1-based items left out of the bank (for example a
question whose source cannot be verified). The items stay in Q so later question IDs and key slots do
not move. Set the category's "pool" in spec.json to the remaining count. Tags are written to <dir>/keysources.json, not to the bank. Optionally CHECKS = [(expression_value, expected), ...] for computed keys. The key goes in
slot i % 4, so every letter is keyed 25% of the time with no shuffle. Writes spec["bankFile"]
(the questionId is <prefix><SEGMENT>-NNN). Replaces a per-exam build.py.

A native-language bank (spec "language") is built the same way: the q files are UTF-8 Python
source, so stems, options and explanations go in as written (umlauts, accents, ß, non-Latin
scripts) and the bank JSON keeps them unescaped.
"""
import importlib.util
import json
import os
import sys

if len(sys.argv) != 2:
    sys.exit(__doc__)
d = sys.argv[1]
spec = json.load(open(os.path.join(d, "spec.json"), encoding="utf-8"))
rows, errors, tags = [], [], {}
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
    # Pool per category: 4 tests' worth unless the spec has another testCount (or its own pool).
    want = cat.get("pool", cat["perTest"] * spec.get("testCount", 4))
    dropped = set(getattr(mod, "DROPPED", ()))
    if not dropped <= set(range(1, len(mod.Q) + 1)):
        errors.append(f"{path}: DROPPED names items outside Q")
    if len(mod.Q) - len(dropped) != want:
        errors.append(f"{path}: {len(mod.Q) - len(dropped)} items kept, needs {want}")
    for i, item in enumerate(mod.Q):
        if i + 1 in dropped:
            continue
        if len(item) != 5:
            errors.append(f"{path} item {i + 1}: needs 5 fields (stem, key, wrong, explanation, source tag)")
            continue
        q, key, wrong, expl, src = item
        if not isinstance(src, str) or len(src.strip()) < 6:
            errors.append(f"{path} item {i + 1}: source tag missing or too short")
            continue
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
        tags[rows[-1]["questionId"]] = src.strip()
if errors:
    sys.exit("FAIL\n" + "\n".join("  " + e for e in errors))
with open(spec["bankFile"], "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
    f.write("\n")
json.dump(tags, open(os.path.join(d, "keysources.json"), "w", encoding="utf-8"), indent=1)
print(f"{len(rows)} rows -> {spec['bankFile']}")
