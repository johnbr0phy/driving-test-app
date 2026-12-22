"""Build a state family's national and state banks from checked-in editable sources.

Run: python3 -I tools/statefamily/build.py [family ...] [--check]
With no family, every family in FAMILIES is built or checked.

Each family keeps its sources in tools/<family>/:
  national.json        the editable national bank (data/<stem>-questions.json)
  states/<st>.json     one row per state question, in bank order: either
                       {"item": {...}} for a state-law item, or
                       {"nationalId": id, "overrides": {...}, "optionMap"?: {...}}
                       for a national question reused on the state form.

State entries inherit national wording unless they explicitly override a field.
An optional optionMap maps a state option field to a national option field when
the state answer order differs. Overrides apply after that mapping. Never change
answer letters or question IDs during a wording pass: saved answers refer to them.
--check fails when any file in data/ differs from what the sources build.
"""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
FIELDS = ("type", "state", "questionId", "category", "question", "optionA",
          "optionB", "optionC", "optionD", "correctAnswer", "correctIndex",
          "explanation", "sourceQuestionId")
OPTIONS = {"option" + letter for letter in "ABCD"}

# Family id (as in lib/exams.ts variantOf) -> source folder under tools/ and bank file stem.
FAMILIES = {
    "realestate": {"folder": "realestate", "stem": "real-estate", "label": "real-estate"},
    "insurance": {"folder": "insurance", "stem": "life-health", "label": "life and health"},
    "pnc": {"folder": "pnc", "stem": "property-casualty", "label": "property and casualty"},
    "cna": {"folder": "cna", "stem": "cna", "label": "nurse aide"},
    # Notary CA and NY are state-only banks built by tools/fastbuild/build_bank.py
    # (tools/next100/canotary, nynotary); every other notary state is built here.
    "notary": {"folder": "notary", "stem": "notary", "label": "notary"},
    "security": {"folder": "security", "stem": "security-guard", "label": "security guard"},
    "cosmetology": {"folder": "cosmetology", "stem": "cosmetology", "label": "cosmetology"},
    "esthetician": {"folder": "esthetician", "stem": "esthetician", "label": "esthetician"},
    "barber": {"folder": "barber", "stem": "barber", "label": "barber"},
    "realestatebroker": {"folder": "realestatebroker", "stem": "realestatebroker", "label": "real estate broker"},
    "contractorlaw": {"folder": "contractorlaw", "stem": "contractor-business-law", "label": "contractor business and law"},
    "adjuster": {"folder": "adjuster", "stem": "adjuster", "label": "claims adjuster"},
    "titleagent": {"folder": "titleagent", "stem": "title-agent", "label": "title insurance agent"},
    "pesticide": {"folder": "pesticide", "stem": "pesticide-applicator", "label": "pesticide applicator"},
    "nailtech": {"folder": "nailtech", "stem": "nail-technician", "label": "manicurist"},
}


def resolve_entry(row, lookup):
    if "item" in row:
        return row["item"]
    base = lookup[row["nationalId"]]
    mapping = row.get("optionMap", {})
    if not set(mapping) <= OPTIONS or not set(mapping.values()) <= OPTIONS:
        raise ValueError(f"Invalid option mapping: {row['nationalId']}")
    overrides = row["overrides"]
    options = {dest: base[src] for dest, src in mapping.items()}
    item = {**base, **options, **overrides}
    key = "option" + item["correctAnswer"]
    if key not in overrides and mapping.get(key, key) != "option" + base["correctAnswer"]:
        raise ValueError(f"Option mapping moves the answer without updating its key: {item['questionId']}")
    return item


def banks(family):
    spec = FAMILIES[family]
    here = ROOT / "tools" / spec["folder"]
    stem = spec["stem"]
    national = json.loads((here / "national.json").read_text())
    lookup = {q["questionId"]: q for q in national}
    yield f"{stem}-questions.json", national
    for path in sorted((here / "states").glob("*.json")):
        items = []
        for row in json.loads(path.read_text()):
            item = resolve_entry(row, lookup)
            items.append({key: item[key] for key in FIELDS if key in item})
        yield f"{stem}-{path.stem}-questions.json", items


def run(family, check):
    """Build (or check) one family. Returns (number of state banks, stale file names)."""
    stale, states = [], 0
    for filename, items in banks(family):
        assert len({q["questionId"] for q in items}) == len(items), filename
        for q in items:
            assert "ABCD".index(q["correctAnswer"]) == q["correctIndex"], q["questionId"]
            assert len({q["option" + k] for k in "ABCD"}) == 4, q["questionId"]
        content = json.dumps(items, ensure_ascii=False, indent=2) + "\n"
        path = ROOT / "data" / filename
        if check:
            if not path.exists() or path.read_text() != content:
                stale.append(filename)
        else:
            path.write_text(content)
        if filename != f"{FAMILIES[family]['stem']}-questions.json":
            states += 1
    return states, stale


def main(argv=None, families=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("family", nargs="*", help="one or more of: " + ", ".join(FAMILIES))
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    chosen = families or args.family or list(FAMILIES)
    unknown = [f for f in chosen if f not in FAMILIES]
    if unknown:
        parser.error("unknown family: " + ", ".join(unknown) + " (choose from " + ", ".join(FAMILIES) + ")")
    stale = []
    for family in chosen:
        states, family_stale = run(family, args.check)
        stale += family_stale
        label = FAMILIES[family]["label"]
        if args.check:
            if not family_stale:
                print(f"{label.capitalize()} banks match sources ({states} states).")
        else:
            print(f"Built national and {states} state {label} banks.")
    if stale:
        raise SystemExit("Stale state family banks (edit tools/<family>/ and rebuild): " + ", ".join(stale))


if __name__ == "__main__":
    main()
