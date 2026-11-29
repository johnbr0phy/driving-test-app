"""Build a v1 bank from original, source-linked Bokmål items."""

import argparse
import csv
import json
import random
from pathlib import Path

HERE = Path(__file__).resolve().parent
POOLS = {
    "FAR": ("nocarbSpeed", 40),
    "TRA": ("nocarbRoadUsers", 20),
    "ANS": ("nocarbDuties", 28),
    "KJT": ("nocarbVehicle", 28),
    "REG": ("nocarbRules", 24),
    "SKI": ("nocarbSigns", 24),
    "VIK": ("nocarbPriority", 36),
}


def load_items():
    groups = {segment: [] for segment in POOLS}
    calibration = json.loads((HERE / "calibration.json").read_text(encoding="utf-8"))
    for row in calibration:
        options = row["options"]
        key = row["key"]
        groups[row["category"]].append(
            (row["stem"], options[key], [option for i, option in enumerate(options) if i != key], row["why"])
        )

    for source in sorted(HERE.glob("*-draft.tsv")):
        with source.open(encoding="utf-8", newline="") as stream:
            for row in csv.DictReader(stream, delimiter="\t"):
                groups[row["category"]].append(
                    (row["stem"], row["key"], [row["wrong1"], row["wrong2"], row["wrong3"]], row["explanation"])
                )
    return groups


def build(groups):
    rng = random.Random(55000)
    letters = "ABCD"
    for segment, items in groups.items():
        positions = [index % len(letters) for index in range(len(items))]
        rng.shuffle(positions)
        for n, ((stem, answer, distractors, explanation), key) in enumerate(zip(items, positions), 1):
            if len(distractors) != 3:
                raise ValueError(f"Expected three wrong answers in {segment} item {n}")
            options = distractors.copy()
            rng.shuffle(options)
            options.insert(key, answer)
            yield {
                "type": "NOCARB",
                "state": "ALL",
                "questionId": f"NOB-{segment}-{n:03}",
                "category": POOLS[segment][0],
                "question": stem,
                **{f"option{letter}": value for letter, value in zip(letters, options)},
                "correctAnswer": letters[key],
                "correctIndex": key,
                "explanation": explanation,
            }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--draft", action="store_true", help="Allow incomplete pools for local review.")
    args = parser.parse_args()
    groups = load_items()
    shortages = [
        f"{segment} {len(groups[segment])}/{count}"
        for segment, (_, count) in POOLS.items()
        if len(groups[segment]) != count
    ]
    if shortages and not args.draft:
        parser.error("Incomplete bank: " + ", ".join(shortages))
    bank = list(build(groups))
    args.output.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(bank)} questions to {args.output}")


if __name__ == "__main__":
    main()
