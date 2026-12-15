#!/usr/bin/env python3
"""Report long questions and repeated wording without modifying a bank or failing on length.

  python3 -I tools/audit_question_lengths.py
  python3 -I tools/audit_question_lengths.py data/v2/pmp data/cdl-questions.json
  python3 -I tools/audit_question_lengths.py --banks ~/tt-work/banks.csv --items ~/tt-work/items.csv

Requires the app's installed dependencies to read the exam registry. Counts stored rows,
including state versions. A translation is counted separately from its base question.
"""
from __future__ import annotations

import argparse
import csv
import json
import math
from pathlib import Path
import re
from statistics import median
import subprocess

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OFFICIAL_POOLS = {"ham", "hamgeneral", "hamextra"}
# Review signals, not limits. A scenario may need every one of its facts.
STEM_WORDS = 30
CHOICE_WORDS = 12
INLINE_PASSAGE = re.compile(r"^\s*(read the passage|passage:)", re.I)
MARKUP = re.compile(r"\$[^$\n]+\$|\\[A-Za-z]{2,}|\*\*|__|\[\[|\{\{|\||\n")
LEAD = re.compile(r"\bwhich (?:one )?of the following\b", re.I)
FILLER = re.compile(r"\b(in order to|in the event that|at this point in time|due to the fact that|"
                    r"for the purpose of|at the present time|with respect to|in regard to)\b", re.I)


def registry():
    # Keep the app's language defaults and state variants, even for banks named differently
    # from their exam ids. The registry has no question text or user data.
    code = """
        const { ALL_EXAMS } = require('./lib/exams.ts')
        const { EXAMS_V2 } = require('./lib/v2/registry.ts')
        const { SIGN_BY_QUESTION_ID } = require('./lib/signImages.ts')
        const exams = [...ALL_EXAMS, ...EXAMS_V2].map(e =>
          [e.id, [e.english?.name || e.name, e.language || 'en']])
        console.log(JSON.stringify([Object.fromEntries(exams), Object.keys(SIGN_BY_QUESTION_ID)]))
    """
    exams, signs = json.loads(subprocess.check_output(["node", "-r", "tsx/cjs", "-e", code], cwd=ROOT))
    exams["dmv"] = ["US DMV", "en"]
    exams["basics"] = ["Shared Basics", "en"]
    files = {"questions.json": "dmv"}
    for source in (ROOT / "lib/banks").rglob("*.ts"):
        for filename in re.findall(r'/data/([^/"\']+-questions\.json)', source.read_text(encoding="utf-8")):
            files[filename] = source.stem
    return exams, files, set(signs)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def v2_rows(folder):
    for path in sorted(folder.glob("*.json")):
        doc = read(path)
        for row in doc if isinstance(doc, list) else doc["questions"]:
            if folder.name == "basics":
                for i, q in enumerate(row["questions"], 1):
                    yield dict(q, id=f"{row['id']}-{i}")
            else:
                yield row


def inventory(files):
    for path in sorted(DATA.glob("*questions*.json")):
        if path.name == "questions_proof.json":
            continue
        base, _, lang = path.stem.partition("_")
        exam = files.get(base + ".json", base.removesuffix("-questions"))
        yield path, exam, "DMV" if exam == "dmv" else "v1", "translation" if lang else "base", lang
    for folder in sorted((DATA / "v2").iterdir()):
        if folder.is_dir():
            yield folder, folder.name, "v2", "supplement" if folder.name == "basics" else "base", ""
    for path in sorted((DATA / "v2-study").glob("*.json")):
        exam, lang = path.stem.split(".")
        yield path, exam, "v2", "study translation", lang
    for path in sorted((DATA / "quizzes").glob("*.json")):
        yield path, path.stem, "quiz", "supplement", "en"


def questions(path, exam, version):
    if path.is_dir():
        return v2_rows(path)
    if version == "study translation":
        # These overlays omit the format and do not duplicate the key.
        formats = {q["id"]: q["format"] for q in v2_rows(DATA / "v2" / exam)}
        return (dict(q, id=k, format=formats[k]) for k, q in read(path).items())
    if path.parent.name == "quizzes":
        return (dict(q, id=i) for i, q in enumerate(read(path)["questions"], 1))
    return read(path)


def choices(q):
    if "questionId" in q:
        return [q["option" + c] for c in "ABCD"]
    if "groups" in q:
        return [o for group in q["groups"] for o in group["options"]]
    if "blanks" in q:
        return [o for blank in q["blanks"] for o in blank]
    # Matrix rows are prompts. Numeric answers and highlight keys are never displayed as choices.
    return q.get("options") or q.get("columns") or []


def hints(stem, options):
    if LEAD.search(stem):
        yield "which of the following"
    for s in [stem, *options]:
        match = FILLER.search(s)
        if match:
            yield match.group().lower()
            break
    tokens = [s.casefold().split() for s in options]
    if len(tokens) >= 3 and all(len(t) > 3 for t in tokens):
        for end, part in [("start", slice(3)), ("end", slice(-3, None))]:
            common = tokens[0][part]
            if all(w.isalpha() for w in common) and all(t[part] == common for t in tokens):
                yield f"all choices share a three-word {end}"


def measure(q, meta, signs):
    stem = q.get("question") or q.get("stem") or q.get("blank") or ""
    options = choices(q)
    kind = q.get("format", "single")
    context = []
    if q.get("passage") or q.get("stimulusId") or q.get("table"):
        context.append("separate stimulus")
    if INLINE_PASSAGE.match(stem):
        context.append("embedded passage")
    if q.get("figure") or q.get("questionId") in signs:
        context.append("image")
    if "questionId" not in q and any(MARKUP.search(s) for s in [stem, *options]):
        context.append("markup")
    if q.get("lockedOrder"):
        context.append("fixed order")
    lengths = [len(o.split()) for o in options]
    n, longest = len(stem.split()), max(lengths, default=0)
    plain = kind == "single" and not context
    reasons = []
    if n > STEM_WORDS:
        reasons.append(f"stem over {STEM_WORDS} words")
    if longest > CHOICE_WORDS:
        reasons.append(f"choice over {CHOICE_WORDS} words")
    # An official pool must keep the exact wording. Do not propose English copy edits
    # for a translation, a passage, or an item whose task may depend on formatting.
    if meta["exam_id"] in OFFICIAL_POOLS:
        context.append("official pool")
    edits = []
    if (plain and meta["exam_id"] not in OFFICIAL_POOLS and meta["version"] == "base"
            and meta["language"] == "en" and not re.search(r"\bdefinition\b", stem, re.I)):
        edits = list(hints(stem, options))
    return dict(question_id=q.get("questionId") or q["id"], format=kind, context=", ".join(context),
                plain_single=plain, stem_words=n, choice_words=lengths, longest_choice=longest,
                total_words=n + sum(lengths), total_chars=len(stem) + sum(map(len, options)),
                length_flags=", ".join(reasons), wording_hints=", ".join(edits))


def summarize(rows):
    result = dict(questions=len(rows))
    options = [n for row in rows for n in row["choice_words"]]
    for field, values in [("stem", [r["stem_words"] for r in rows]), ("choice", options),
                          ("total", [r["total_words"] for r in rows])]:
        values.sort()
        result[field + "_median"] = median(values) if values else ""
        result[field + "_p90"] = values[math.ceil(.9 * len(values)) - 1] if values else ""
    result[f"stems_over_{STEM_WORDS}"] = sum(r["stem_words"] > STEM_WORDS for r in rows)
    result[f"any_choice_over_{CHOICE_WORDS}"] = sum(r["longest_choice"] > CHOICE_WORDS for r in rows)
    result.update(either=sum(bool(r["length_flags"]) for r in rows),
                  separate_stimulus=sum("separate stimulus" in r["context"] for r in rows),
                  embedded_passage=sum("embedded passage" in r["context"] for r in rows),
                  plain_single=sum(r["plain_single"] for r in rows),
                  plain_long=sum(r["plain_single"] and bool(r["length_flags"]) for r in rows),
                  wording_hints=sum(bool(r["wording_hints"]) for r in rows),
                  long_with_hint=sum(bool(r["wording_hints"] and r["length_flags"]) for r in rows))
    return result


def write(path, rows, fields):
    if path:
        with path.open("w", newline="", encoding="utf-8-sig") as out:
            writer = csv.DictWriter(out, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("paths", type=Path, nargs="*", help="v1 files or v2 bank directories, default all")
    parser.add_argument("--banks", type=Path, help="one CSV row per bank")
    parser.add_argument("--items", type=Path, help="question ids, measurements and review hints as CSV")
    args = parser.parse_args()
    wanted = {p.resolve() for p in args.paths}
    exams, files, signs = registry()
    banks, flags = [], []
    fields = []
    for path, exam, engine, version, lang in inventory(files):
        if args.paths and path not in wanted:
            continue
        wanted.discard(path)
        name, base = exams.get(exam, (exam, "unknown"))
        meta = dict(exam_id=exam, name=name, engine=engine, version=version,
                    language=lang or base, source=path.relative_to(ROOT).as_posix())
        rows = [measure(q, meta, signs) for q in questions(path, exam, version)]
        banks.append(dict(**meta, **summarize(rows)))
        for row in rows:
            if not fields:
                fields = [*meta, *row]
            if row["length_flags"] or row["wording_hints"]:
                row["choice_words"] = " ".join(map(str, row["choice_words"]))
                flags.append(dict(**meta, **row))
    if wanted:
        parser.error("unknown bank(s): " + ", ".join(sorted(map(str, wanted))))
    # Put long items with a specific editing hint first in the optional exports.
    banks.sort(key=lambda b: (-b["long_with_hint"], -b["wording_hints"], b["source"]))
    flags.sort(key=lambda r: (not r["wording_hints"], not r["length_flags"], -r["total_words"]))
    write(args.banks, banks, list(banks[0]))
    write(args.items, flags, fields)
    for version in sorted({b["version"] for b in banks}):
        group = [b for b in banks if b["version"] == version]
        print(f"{version} | banks {len(group)} | questions {sum(b['questions'] for b in group)} | "
              f"long {sum(b['either'] for b in group)} | wording hints {sum(b['wording_hints'] for b in group)}")
    if args.paths and not args.items:
        for row in flags:
            notes = [row["context"], row["length_flags"], row["wording_hints"]]
            print(row["source"], row["question_id"], f"stem {row['stem_words']}, choices [{row['choice_words']}]",
                  " | ".join(note for note in notes if note))


if __name__ == "__main__":
    main()
