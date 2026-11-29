"""Build national and state real-estate banks from checked-in editable sources.

Run: python3 -I tools/realestate/build.py [--check]
State entries inherit national wording unless they explicitly override a field.
An override keeps jurisdiction-specific rules and the existing answer order.
"""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
FIELDS = ("type", "state", "questionId", "category", "question", "optionA",
          "optionB", "optionC", "optionD", "correctAnswer", "correctIndex",
          "explanation", "sourceQuestionId")
OPTIONS = {"option" + letter for letter in "ABCD"}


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


def banks():
    national = json.loads((HERE / "national.json").read_text())
    lookup = {q["questionId"]: q for q in national}
    yield "real-estate-questions.json", national
    for path in sorted((HERE / "states").glob("*.json")):
        items = []
        for row in json.loads(path.read_text()):
            item = resolve_entry(row, lookup)
            items.append({key: item[key] for key in FIELDS if key in item})
        yield f"real-estate-{path.stem}-questions.json", items


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    stale = []
    for filename, items in banks():
        assert len({q["questionId"] for q in items}) == len(items), filename
        for q in items:
            assert "ABCD".index(q["correctAnswer"]) == q["correctIndex"], q["questionId"]
            assert len({q["option" + k] for k in "ABCD"}) == 4, q["questionId"]
        content = json.dumps(items, ensure_ascii=False, indent=2) + "\n"
        path = ROOT / "data" / filename
        if args.check:
            if path.read_text() != content:
                stale.append(filename)
        else:
            path.write_text(content)
    if stale:
        raise SystemExit("Stale real-estate banks: " + ", ".join(stale))
    print("Real-estate banks match sources." if args.check else "Built national and 20 state real-estate banks.")


if __name__ == "__main__":
    main()
