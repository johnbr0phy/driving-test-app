"""Build a state variant bank from a family's national bank plus that state's
own items. Families: realestate, insurance (life & health) and pnc (property
& casualty), for the states listed in FAMILIES plus any whose national.json
carries a "total".

Usage: python3 tools/build_state_variant.py <family> <ST> <dir>

<dir> holds:
  national.json     {"total": N, "include": [national ids], "overrides": {id: {field: text}},
                     "pool": [national ids], "excluded": {id: reason}}
                    `include`: national items reused on the state's full-length form.
                    `pool` (optional): further national items vetted against state law
                    for the practice pool only; they are built with "practiceOnly": true,
                    so the full-length form (test 1) stays the `include` items plus the
                    state items while the short tests and training use the whole pool.
                    Overrides change wording only (to fit state law), never the key.
  state_items.json  State-law items, already in bank schema with ids <P><ST>-<ST><SEG>-NNN
                    (P is the family prefix without its dash: RE, LH, PC). When the
                    folder has none, the state items are read back from the built bank.

National ids are re-namespaced (RE-CON-001 -> RETX-CON-001) so state mastery
never mixes with the national bank; sourceQuestionId keeps the national id.
Prints the category counts, which are the variant's blueprint in lib/exams.ts
(one full-length test uses every item). CA and NJ come from a different
source (the reviewed 2026-10-10 handoff), see tools/build_re_state_banks.py.
"""
import json, pathlib, sys

FIELDS = ["type", "state", "questionId", "category", "question", "optionA", "optionB",
          "optionC", "optionD", "correctAnswer", "correctIndex", "explanation"]
TEXT = {"question", "optionA", "optionB", "optionC", "optionD", "explanation"}
FAMILIES = {
    "realestate": {
        "prefix": "RE", "bank": "real-estate",
        "categories": ["rePropertyCharacteristics", "reOwnershipTitle", "reValuation", "reContractsAgency",
                       "rePractice", "reDisclosures", "reFinancing", "reMath"],
        "expected": {"TX": 120, "FL": 100, "NY": 75},
    },
    "insurance": {
        "prefix": "LH", "bank": "life-health",
        "categories": ["insuranceRegulation", "generalInsurance", "lifeBasics", "lifePolicyTypes",
                       "lifeProvisions", "annuitiesRetirement", "healthBasics", "healthProvisions",
                       "healthPolicyTypes"],
        "expected": {"TX": 130, "FL": 150, "CA": 150},
    },
    "pnc": {
        "prefix": "PC", "bank": "property-casualty",
        "categories": ["pcGeneral", "pcPolicy", "pcHomeowners", "pcAuto", "pcCommercial", "pcLiability", "pcOther"],
        "expected": {"TX": 130, "FL": 150, "CA": 150},
    },
}

fam = FAMILIES[sys.argv[1]]
code, src = sys.argv[2].upper(), pathlib.Path(sys.argv[3])
CATEGORIES, EXPECTED = fam["categories"], fam["expected"]
root = pathlib.Path(__file__).resolve().parent.parent
national = {q["questionId"]: q for q in json.loads((root / f"data/{fam['bank']}-questions.json").read_text())}
spec = json.loads((src / "national.json").read_text())
prefix = f"{fam['prefix']}{code}-"

bank = []
pool = spec.get("pool", [])
assert not set(pool) & set(spec["include"]), "pool repeats form items"
assert not set(pool) & set(spec.get("excluded", {})), "pool repeats excluded items"
out_path = root / f"data/{fam['bank']}-{code.lower()}-questions.json"
items_path = src / "state_items.json"
state_items = (json.loads(items_path.read_text()) if items_path.exists() else
               [q for q in json.loads(out_path.read_text()) if q["sourceQuestionId"] == q["questionId"]])
for nid in spec["include"] + pool:
    q = dict(national[nid])
    for field, text in spec.get("overrides", {}).get(nid, {}).items():
        assert field in TEXT, (nid, field)
        q[field] = text
    out = {k: q[k] for k in FIELDS}
    out["questionId"] = prefix + nid.split("-", 1)[1]
    out["state"] = code
    out["sourceQuestionId"] = nid
    if nid in pool:
        out["practiceOnly"] = True
    bank.append(out)
for q in state_items:
    assert q["state"] == code and q["questionId"].startswith(prefix + code), q["questionId"]
    out = {k: q[k] for k in FIELDS}
    out["sourceQuestionId"] = q["questionId"]
    bank.append(out)

for q in bank:
    assert q["category"] in CATEGORIES, q["questionId"]
    assert "ABCD".index(q["correctAnswer"]) == q["correctIndex"], q["questionId"]
    assert "—" not in json.dumps(q, ensure_ascii=False), ("em-dash", q["questionId"])
form = [q for q in bank if not q.get("practiceOnly")]
assert len(form) == EXPECTED.get(code, spec.get("total")), len(form)
assert len(bank) == len({q["questionId"] for q in bank}), "duplicate ids"
bank.sort(key=lambda q: (CATEGORIES.index(q["category"]), q["questionId"]))
out_path.write_text(
    json.dumps(bank, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
counts = {c: sum(q["category"] == c for q in form) for c in CATEGORIES}
state_n = sum(q["questionId"] == q["sourceQuestionId"] for q in bank)
print(code, "form", len(form), f"({len(form) - state_n} national, {state_n} state)", "blueprint", counts)
if pool:
    print(code, "pool", len(bank), "training sizes", {c: sum(q["category"] == c for q in bank) for c in CATEGORIES})
