"""Build data/caribo-questions.json from q_*.py. Usage: python3 -I tools/caribo/build.py [out]

Each q_*.py holds SECTIONS = [(segment, category, [(stem, key, [three wrong options], explanation), ...])].
The key's slot rotates A, B, C, D inside each segment, so every letter lands at 25%.
"""
import importlib.util, json, os, sys

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
FILES = ["q_general", "q_auto", "q_home", "q_commercial", "q_travel"]
POOLS = {
    "riboRegulation": 20, "riboConduct": 16, "riboPrinciples": 16,
    "riboAutoPolicy": 16, "riboAutoBenefits": 16, "riboAutoDamage": 16,
    "riboHomeForms": 16, "riboHomeTerms": 16, "riboHomeSpecial": 16,
    "riboComProperty": 20, "riboComLiability": 20, "riboTravel": 12,
}
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "data", "caribo-questions.json")
rows = []
for name in FILES:
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    for seg, cat, items in mod.SECTIONS:
        assert len(items) == POOLS[cat], (cat, len(items))
        for i, (q, key, wrong, expl) in enumerate(items):
            assert len(wrong) == 3 and key not in wrong and len(set(wrong)) == 3, (seg, i + 1)
            k = i % 4
            opts = list(wrong)
            opts.insert(k, key)
            rows.append({
                "type": "CARIBO", "state": "ALL", "questionId": f"CARIBO-{seg}-{i + 1:03d}",
                "category": cat, "question": q, "optionA": opts[0], "optionB": opts[1],
                "optionC": opts[2], "optionD": opts[3], "correctAnswer": "ABCD"[k],
                "correctIndex": k, "explanation": expl,
            })
assert len(rows) == 200, len(rows)
with open(out, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(len(rows), "rows ->", out)
