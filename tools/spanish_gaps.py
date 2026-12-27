#!/usr/bin/env python3
"""List Spanish explanations that look shorter than their English.

The Dec 2026 machine translation often dropped a whole sentence, usually the one
saying why a wrong option is wrong. Run this before anyone reads a translation.
It only points at suspects: Spanish written on purpose in fewer words shows up too.

    python3 -I tools/spanish_gaps.py            # every translation, one line each
    python3 -I tools/spanish_gaps.py ged abo    # the suspects of these exams
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ABBREVIATIONS = re.compile(r"\b(Mr|Mrs|Ms|Dr|Sr|Sra|EE|vs|No|Inc|e\.g|i\.e)\.")


def load(path):
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def by_id(data):
    if isinstance(data, dict):
        data = data.get("questions", data)
    if isinstance(data, list):
        return {q.get("id") or q.get("questionId"): q for q in data if isinstance(q, dict)}
    return data


def explanation(item):
    if isinstance(item, list):
        return item[5] if len(item) > 5 else None
    return item.get("explanation") if isinstance(item, dict) else None


def sentences(text):
    text = ABBREVIATIONS.sub(r"\1", text)
    return len([s for s in re.split(r"(?<=[.!?])[\"”»')]*\s+", text) if len(s) > 2])


def looks_short(english, spanish):
    if not isinstance(english, str) or not isinstance(spanish, str):
        return False
    return sentences(spanish) < sentences(english) or (
        len(english) > 60 and len(spanish) < 0.75 * len(english)
    )


def translations():
    english = {}
    for path in glob.glob(f"{ROOT}/data/*questions.json"):
        if "_" not in os.path.basename(path):
            english.update(by_id(load(path)))
    for path in sorted(glob.glob(f"{ROOT}/i18n/*/es.json")):
        yield os.path.basename(os.path.dirname(path)), english, by_id(load(path))
    for path in sorted(glob.glob(f"{ROOT}/data/v2-es/*.json")):
        exam = os.path.basename(path)[:-5]
        yield exam, by_id(load(f"{ROOT}/data/v2/{exam}/questions.json")), by_id(load(path))


def main():
    wanted = set(sys.argv[1:])
    for exam, english, spanish in translations():
        if wanted and exam not in wanted:
            continue
        pairs = {i: (explanation(english.get(i)), explanation(q)) for i, q in spanish.items()}
        pairs = {i: p for i, p in pairs.items() if all(p)}
        short = [i for i, p in pairs.items() if looks_short(*p)]
        print(f"{exam}: {len(short)} of {len(pairs)} explanations look short")
        if wanted:
            for i in short:
                print(f"\n{i}\n  EN {pairs[i][0]}\n  ES {pairs[i][1]}")


if __name__ == "__main__":
    main()
