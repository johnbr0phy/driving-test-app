"""Fact sheet check for a fast-build exam. Usage:

    python3 -I tools/fastbuild/check_facts.py <dir> [--used] [--evidence]

<dir> holds spec.json and facts.py. facts.py is the builder's fact sheet, written after research
and before any question (tools/fastbuild/BUILDER.md, section 2):

    FACTS = [
        ("F001", "CPR", "number", "Adult chest compressions are 5 to 6 cm deep.", "RCUK 2025 adult BLS"),
    ]

Fields: id (F + digits, unique), segment (a category's 3-letter segment in spec.json), type,
the fact as one plain sentence, and the source tag (as in the q files, at least 6 characters).
Types: number, sequence, role, rule, condition, sign, definition.

Checks: format, unique ids, known segments and types, at least 60% as many facts per category
as the category's pool (each fact may carry at most two questions), definitions at most 30% of
the sheet, and patterns that mark trivia (clause or regulation numbers, unit or course codes,
accreditation dates, single-study statistics). Trivia hits are hard failures: a fact whose
point is a document number or a study result is not a candidate-level fact.

With --used it also reads keysources.json (written by build_bank.py) and checks that every
question's source tag starts with a fact id from the sheet and that no fact carries more than
two questions. check_bank.py runs it that way when called with --require-facts.

facts.py also holds the passage each fact was read from, saved while the page is open:

    EVIDENCE = {
        "F001": {"url": "https://...", "edition": "2025 guidelines", "locator": "Adult BLS, step 4",
                 "quote": "Compress the chest to a depth of at least 5 cm but not more than 6 cm"},
    }

A fact that needs two passages has a list of them. Every fact needs an entry, the URL must be in
sources.md and the quote is 20 characters or more, copied word for word. Older sheets have no
EVIDENCE and still pass; --evidence requires it. tools/fastbuild/review.py quotes checks each quote
against the live page, and review.py seed copies the passages into the evidence record.

When <dir> has a topics.json (exams whose blueprint lists tasks, not subject matter), facts.py
also defines TOPICS = {"F001": "asthma"}: every fact belongs to a planned topic, every topic has a
fact and enough facts for its min questions (two per fact), and with --used every topic has between its min and max questions and at least
caseShareMin of the stems are cases (a person or situation before the question).
Exit 0 only when everything passes.
"""
import importlib.util
import json
import os
import re
import sys

TYPES = {"number", "sequence", "role", "rule", "condition", "sign", "definition"}
# A fact whose point is one of these is trivia, not something a candidate uses (Dec 4 2026:
# second fix passes swapped common-sense keys for regulation numbers, course codes, planner
# figures and single-study results, and blind readers then disagreed with the keys).
TRIVIA = [
    (r"\b(reg(ulation)?|clause|section|para(graph)?|schedule|annex)\s*\d+(\.\d+)*\s*(says|is|covers|requires|states)?\s*$", "ends on a document number"),
    (r"\bwhich\s+(regulation|clause|section|part|unit|code)\b", "asks for a document reference"),
    (r"\b(unit|course|qualification)\s+code\b", "unit or course code"),
    (r"\b[A-Z]{3,}[A-Z0-9]*\d{3,}[A-Z]?\b.*\b(replaced|superseded|accredit)", "course code history"),
    (r"\baccreditation\s+(end|expir|date)", "accreditation date"),
    (r"\b(study|survey|trial)\b.*\b\d+(\.\d+)?\s*%", "single-study statistic"),
    (r"\b\d+(\.\d+)?\s*%\s+of\s+(patients|participants|respondents|cases)\b", "single-study statistic"),
]


def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


PASSAGE = {"url", "edition", "locator", "quote"}


def evidence(mod):
    """EVIDENCE as {fact id: [passage, ...]}, empty for a sheet from before Dec 21 2026."""
    return {f: c if isinstance(c, list) else [c] for f, c in getattr(mod, "EVIDENCE", {}).items()}


def check_evidence(d, mod, ids, required, errors):
    if not hasattr(mod, "EVIDENCE"):
        if required:
            errors.append("facts.py must define EVIDENCE = {fact id: {url, edition, locator, quote}}")
        return
    if not isinstance(mod.EVIDENCE, dict):
        errors.append("EVIDENCE must be a dict")
        return
    path = os.path.join(d, "sources.md")
    listed = open(path, encoding="utf-8").read() if os.path.exists(path) else ""
    urls = {u.rstrip(".,;:") for u in re.findall(r"https://[^\s)>\]`\"']+", listed)}
    known = evidence(mod)
    errors.extend(f"{f}: no passage in EVIDENCE" for f in sorted(ids) if not known.get(f))
    errors.extend(f"EVIDENCE has {f}, which is not a fact" for f in sorted(set(known) - ids))
    for fid, cites in known.items():
        for c in cites:
            if not (isinstance(c, dict) and set(c) == PASSAGE and all(isinstance(v, str) and v.strip() for v in c.values())):
                errors.append(f"{fid}: a passage needs url, edition, locator and quote")
            elif c["url"] not in urls:
                errors.append(f"{fid}: {c['url']} is not in sources.md")
            elif len(" ".join(c["quote"].split())) < 20:
                errors.append(f"{fid}: quote under 20 characters")


# A case: a person in the stem, then the question ("A 62-year-old has ... What is next?").
CASE = re.compile(r"\b(\d+-(year|month|week|day)-old|patient|woman|man|boy|girl|child|teen\w*|infant|newborn|toddler|parent|adult|student|athlete)\b", re.I)


def check_topics(d, mod, ids, counts, used, errors, bank):
    """Coverage of topics.json (Dec 6 2026: an FNP bank passed every gate with no asthma, COPD,
    pneumonia or UTI question, because the gates read items one at a time)."""
    path = os.path.join(d, "topics.json")
    if not os.path.exists(path):
        return
    plan = json.load(open(path, encoding="utf-8"))
    topics = {t["name"]: t for t in plan["topics"]}
    of = getattr(mod, "TOPICS", None)
    if not isinstance(of, dict):
        errors.append("topics.json exists, so facts.py must define TOPICS = {fact id: topic name}")
        return
    for fid in sorted(ids):
        if of.get(fid) not in topics:
            errors.append(f"{fid}: topic {of.get(fid)!r} is not in topics.json")
    have = {of[f] for f in ids if f in of}
    errors.extend(f"topic '{n}': no fact" for n in topics if n not in have)
    # A fact carries at most two questions. Dec 21 2026: cfer's whole bank was written before
    # anything noticed that a topic with two facts could not reach its minimum of six questions.
    for name, t in topics.items():
        n_facts = sum(1 for f in ids if of.get(f) == name)
        if name in have and n_facts * 2 < t["min"]:
            errors.append(f"topic '{name}': {n_facts} facts, needs at least {-(-t['min'] // 2)} for its {t['min']} questions")
    if not used:
        return
    n_q = {n: 0 for n in topics}
    for fid, n in counts.items():
        if of.get(fid) in n_q:
            n_q[of[fid]] += n
    for name, t in topics.items():
        if not t["min"] <= n_q[name] <= t["max"]:
            errors.append(f"topic '{name}': {n_q[name]} questions, plan is {t['min']} to {t['max']}")
    want = plan.get("caseShareMin", 0)
    if want and os.path.exists(bank):
        rows = json.load(open(bank, encoding="utf-8"))
        share = sum(1 for r in rows if CASE.search(r["question"]) and re.search(r"[.!;:]\s+\S|\d+-(year|month|week|day)-old", r["question"])) / max(len(rows), 1)
        if share < want:
            errors.append(f"case stems are {share:.0%} of the bank (topics.json wants {want:.0%})")


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    d = args[0]
    used = "--used" in args
    spec = json.load(open(os.path.join(d, "spec.json"), encoding="utf-8"))
    path = os.path.join(d, "facts.py")
    if not os.path.exists(path):
        print("FAIL facts: no facts.py (write the fact sheet before any question)")
        sys.exit(1)
    mod = load(path, "facts")
    facts = getattr(mod, "FACTS", None)
    if not isinstance(facts, list) or not facts:
        print("FAIL facts: facts.py must define a non-empty FACTS list")
        sys.exit(1)

    n_tests = spec.get("testCount", 4)
    segs = {c["segment"].upper(): c for c in spec["categories"]}
    errors, ids, per_seg, defs = [], set(), {s: 0 for s in segs}, 0
    for i, f in enumerate(facts):
        where = f"fact {i + 1}"
        if not (isinstance(f, tuple) and len(f) == 5 and all(isinstance(x, str) for x in f)):
            errors.append(f"{where}: needs 5 strings (id, segment, type, fact, source tag)")
            continue
        fid, seg, typ, text, tag = (x.strip() for x in f)
        where = fid or where
        if not re.fullmatch(r"F\d{3,}", fid):
            errors.append(f"{where}: id must be F followed by digits (F001)")
        if fid in ids:
            errors.append(f"{where}: duplicate id")
        ids.add(fid)
        if seg.upper() not in segs:
            errors.append(f"{where}: unknown segment {seg}")
        else:
            per_seg[seg.upper()] += 1
        if typ not in TYPES:
            errors.append(f"{where}: type {typ} not in {sorted(TYPES)}")
        defs += typ == "definition"
        if len(text) < 15:
            errors.append(f"{where}: fact too short to check")
        if len(tag) < 6:
            errors.append(f"{where}: source tag missing or too short")
        for pat, why in TRIVIA:
            if re.search(pat, text, re.I):
                errors.append(f"{where}: trivia ({why}): {text}")
                break

    for seg, c in segs.items():
        pool = c.get("pool") or c["perTest"] * n_tests
        need = -(-pool * 6 // 10)  # 60% of the pool, rounded up
        if per_seg[seg] < need:
            errors.append(f"segment {seg}: {per_seg[seg]} facts, needs at least {need} for a pool of {pool}")
    if defs > 0.3 * len(facts):
        errors.append(f"definitions are {defs} of {len(facts)} facts (at most 30%): test what people do, not what words mean")

    counts = {}
    if used:
        ks = os.path.join(d, "keysources.json")
        if not os.path.exists(ks):
            errors.append("no keysources.json: run build_bank.py first")
        else:
            for qid, tag in json.load(open(ks, encoding="utf-8")).items():
                m = re.match(r"(F\d{3,})\b", tag.strip())
                if not m:
                    errors.append(f"{qid}: source tag must start with its fact id (\"F012 HSE L74 para 81\")")
                elif m.group(1) not in ids:
                    errors.append(f"{qid}: fact {m.group(1)} is not in facts.py")
                else:
                    counts[m.group(1)] = counts.get(m.group(1), 0) + 1
            for fid, n in sorted(counts.items()):
                if n > 2:
                    errors.append(f"{fid}: carries {n} questions (at most 2)")

    check_evidence(d, mod, ids, "--evidence" in args, errors)
    check_topics(d, mod, ids, counts, used, errors, spec.get("bankFile", ""))

    if errors:
        print("FAIL facts:")
        for e in errors[:60]:
            print("  " + e)
        if len(errors) > 60:
            print(f"  ... and {len(errors) - 60} more")
        sys.exit(1)
    print(f"PASS facts ({len(facts)} facts, {defs} definitions)")


if __name__ == "__main__":
    main()
