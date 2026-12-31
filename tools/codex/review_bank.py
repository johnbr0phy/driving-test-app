"""Prepare and verify a private v1 exam review. See docs/codex-build-tests.md."""
import argparse
from collections import Counter, defaultdict
import hashlib
from itertools import combinations
import json
from pathlib import Path
import re
import subprocess
import sys

TOOLS = Path(__file__).resolve().parents[1]
LETTERS = "ABCD"
# A wording correction must leave existing progress and saved choices meaningful.
STABLE = ("questionId", "type", "state", "category", "sourceQuestionId", "correctAnswer", "correctIndex")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def fingerprint(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def choices(row):
    return [row["option" + letter] for letter in LETTERS]


def load_bank(path):
    rows = read(path)
    if isinstance(rows, dict):
        rows = rows["questions"]
    require(rows and isinstance(rows, list), "Expected a nonempty v1 bank")
    seen = set()
    for q in rows:
        name = q["questionId"]
        require(name and name not in seen, f"Duplicate or missing ID {name}")
        seen.add(name)
        opts = choices(q)
        require(all(s.strip() for s in [q["question"], q["explanation"], *opts]), f"Empty field in {name}")
        require(len({x.strip().casefold() for x in opts}) == 4, f"Duplicate choice in {name}")
        require(q["correctAnswer"] in list(LETTERS) and
                LETTERS.index(q["correctAnswer"]) == q["correctIndex"], f"Inconsistent key in {name}")
    return rows


def identity(rows):
    return [tuple(q.get(field) for field in STABLE) for q in rows]


def words(text):
    return set(re.findall(r"[^\W\d_]{3,}", text.casefold())) - {
        "and", "this", "when", "what", "the", "why", "are", "which", "for", "with", "from",
        "that", "should", "after", "would", "does", "have", "has", "can", "must", "how",
    }


def check_conditions(stem, opts, key, explanation):
    """Prompt a source check for known omissions. Never infer the correct key here."""
    topic = (stem + " " + key).casefold()
    detail = explanation.casefold()
    if ("policy" in topic or "insur" in topic) and re.search(r"\b(?:owns?|owner)\b", topic):
        if re.search(r"\b(?:pay|paid|proceeds)\b", topic) and "beneficiar" not in stem.casefold():
            yield "Check entitlement separately from ownership and insurable interest"
    if "disinfect" in topic and "immers" in detail and not re.search(r"\b(?:dry|dried|drying)\b", detail + " " + topic):
        yield "Check cleaning and drying rules for this tool before immersion"
    if re.search(r"\btow(?:ing|ed)?\b", topic) and "brake" in topic:
        if "emergency" not in detail or "command" not in detail:
            yield "Check whose command authorizes brake use and under which circumstances"
    if "normalizing" in topic and "still air" in topic and "temperature" not in stem.casefold():
        yield "Check starting temperature and cooling sequence against other heat treatments"
    # Three parallel guarantees plus a lone qualified answer can give away the key.
    moods = [re.search(r"\b(?:must|can|may|will|should)\b", opt.casefold()) for opt in opts]
    if all(moods):
        verbs = [m.group() for m in moods]
        if len(set(verbs)) == 2 and verbs.count(verbs[opts.index(key)]) == 1:
            yield "Check the single change in certainty across choices"


def screen(rows):
    """Triage for a person reading the whole item. A flag is not a verdict."""
    flags = defaultdict(list)
    records = []
    option_sets = {}
    shortest = 0
    for q in rows:
        name, stem, slot = q["questionId"], q["question"], q["correctIndex"]
        opts = choices(q)
        key = opts[slot]
        for concern in check_conditions(stem, opts, key, q["explanation"]):
            flags[name].append(concern)
        signature = tuple(sorted(o.strip().casefold() for o in opts))
        if signature in option_sets:
            flags[name].append(f"Same four options as {option_sets[signature]}")
        option_sets[signature] = name
        lengths = list(map(len, opts))
        if lengths[slot] == min(lengths):
            shortest += 1 / lengths.count(min(lengths))
        # A qualifying interval buried in an explanation can make the key conditional.
        intervals = re.compile(r"\b\d+\s+(?:days?|hours?|months?|years?|minutes?|weeks?)\b")
        extra = set(intervals.findall(q["explanation"].lower())) - set(
            intervals.findall(" ".join([stem, *opts]).lower()))
        if extra:
            flags[name].append("Check missing time conditions: " + ", ".join(sorted(extra)))
        tokens = words(stem)
        echo = tokens & words(key)
        for i, option in enumerate(opts):
            if i != slot:
                echo -= words(option)
        if echo:
            flags[name].append("Only the key echoes: " + ", ".join(sorted(echo)))
        numbers = set(re.findall(r"[-+]?\d+(?:[.,]\d+)*", re.sub(r"(?<=\d),(?=\d{3}\b)", "", stem)))
        records.append((name, stem.casefold().strip(), tokens, numbers, key.casefold(), words(key)))
    for left, right in combinations(records, 2):
        a, stem, x, nums, key, k = left
        b, other, y, figures, answer, h = right
        if stem == other:
            raise ValueError(f"Identical stems: {a}, {b}")
        if (len(nums & figures) >= 3 and key == answer or
                len(x & y) >= 3 and len(k & h) >= 2 and len(x & y) >= 0.4 * min(len(x), len(y)) or
                len(x & y) >= 4 and len(x & y) >= 0.75 * len(x | y)):
            flags[a].append(f"Compare the calculation or learning objective with {b}")
    return dict(flags), shortest / len(rows)


def responses(root):
    # Read prior picks from outside the keyless reader directory.
    path = root / "carried.json"
    carried = read(path) if path.exists() else {}
    fresh = read(root / "rev/answers.json")
    require(isinstance(fresh, dict) and isinstance(carried, dict), "Expected answers keyed by anonymous ID")
    require(not carried.keys() & fresh.keys(), "Duplicate responses for a retained item")
    return {**carried, **fresh}


def carry_forward(rows, folder, previous, mode):
    """Reuse an answer only when the entire question is identical, including its explanation."""
    if not (previous / mode / "rev/answers.json").exists():
        return
    old = load_bank(previous / "items.json")
    require(identity(rows) == identity(old), "Question identities changed between rounds")
    require(fingerprint(old) == read(previous / "audit.json")["revision"], "Stale previous review")
    verify_packets(old, previous, mode, allow_rereads=True)
    unchanged = {a["questionId"] for a, b in zip(old, rows) if a == b}
    name, field = ("blind.json", "questionId") if mode == "options" else ("questions.json", "qid")
    old_root = previous / mode
    picks = responses(old_root)
    keys = read(old_root / "private-key.json")
    old_items = read(old_root / "rev" / name)
    by_id = {keys[q["id"]][field]: (q, picks[q["id"]]) for q in old_items}
    root = folder / mode
    keys = read(root / "private-key.json")
    carried, changed = {}, []
    for q in read(root / "rev" / name):
        token = q["id"]
        qid = keys[token][field]
        if qid not in unchanged:
            changed.append(q)
            continue
        prior, answer = by_id[qid]
        chosen_text = prior["options"][answer["pick"]]
        letter = next(k for k, text in q["options"].items() if text == chosen_text)
        carried[token] = {**answer, "pick": letter}
    write(root / "carried.json", carried)
    write(root / "rev/changed.json", changed)
    if not changed:
        write(root / "rev/answers.json", {})
    print(f"{mode}: {len(changed)} to re-read in changed.json, {len(carried)} unchanged")


def run_tool(script, *args):
    result = subprocess.run([sys.executable, "-I", TOOLS / script, *args],
                            stdout=subprocess.PIPE, text=True)
    print(result.stdout, end="")
    require(result.returncode == 0, f"{script} {args[0]} failed")


def prepare(bank, folder, before=None, previous=None):
    rows = load_bank(bank)
    if before:
        require(identity(rows) == identity(load_bank(before)), "IDs, order, mappings, categories or answer slots changed")
    flags, rate = screen(rows)
    # Use a fresh directory. Only --previous may carry a verified matching response.
    folder.mkdir(parents=True, exist_ok=False)
    run_tool("options_only.py", "make", bank, folder / "options")
    run_tool("blind_answers.py", "make", bank, folder / "blind")
    (folder / "options/rev").mkdir()
    (folder / "options/blind.json").rename(folder / "options/rev/blind.json")
    if previous:
        for mode in ("options", "blind"):
            carry_forward(rows, folder, previous, mode)
    write(folder / "items.json", rows)
    inherited = [q["questionId"] for q in rows if q.get("sourceQuestionId", q["questionId"]) != q["questionId"]]
    write(folder / "audit.json", {"revision": fingerprint(rows), "inherited": inherited, "flags": flags,
                                  "shortest_pick_fraction": rate})
    write(folder / "review.json", {
        "sources": [], "outline": "", "decisions": {qid: "" for qid in flags},
        "length_review": "", "blind_resolutions": {}, "surface_resolutions": {},
    })
    print(f"{len(rows)} items including {len(inherited)} inherited. {len(flags)} to inspect. "
          f"Picking the shortest scores {rate:.1%} with ties split.")


def explained(value):
    return isinstance(value, str) and bool(value.strip())


def verify_sources(rows, review):
    positions = {q["questionId"]: i for i, q in enumerate(rows)}
    coverage = Counter()
    for section in review["sources"]:
        lo, hi = positions[section["first"]], positions[section["last"]]
        require(lo <= hi and explained(section["reference"]), "Missing source or reversed item range")
        coverage.update(range(lo, hi + 1))
    gaps = [q["questionId"] for i, q in enumerate(rows) if coverage[i] != 1]
    require(not gaps, f"Unreviewed or double counted items: {gaps}")
    require(explained(review["outline"]), "Missing outline and topic coverage review")
    flags, rate = screen(rows)
    missing = [q for q in flags if not explained(review["decisions"].get(q))]
    require(not missing, f"Unresolved wording or repetition flags: {missing}")
    if rate > 0.25 + 4 / 50:
        require(explained(review["length_review"]), "Inspect short keys for weak alternatives")


def verify_packets(rows, folder, mode, allow_rereads=False):
    opts_only = mode == "options"
    root = folder / mode
    public = root / "rev"
    answers = responses(root)
    packet = read(public / ("blind.json" if opts_only else "questions.json"))
    private = read(root / "private-key.json")
    require(len(rows) == len(packet) == len(answers) and set(answers) == set(private) ==
            {item["id"] for item in packet}, f"Incomplete {mode} answers or packet")
    pending = {q["questionId"]: q for q in rows}
    wrong, flagged = [], []
    for item in packet:
        token = item["id"]
        rec, response = private[token], answers[token]
        qid = rec["questionId" if opts_only else "qid"]
        q = pending.pop(qid)
        require(set(item["options"]) == set(LETTERS) and
                sorted(item["options"].values()) == sorted(choices(q)) and
                item["options"][rec["key"]] == choices(q)[q["correctIndex"]] and
                (opts_only or item["question"] == q["question"]), f"Stale {mode} packet for {qid}")
        require(response["pick"] in list(LETTERS), f"Bad {mode} pick for {token}")
        correct = response["pick"] == rec["key"]
        if not correct:
            wrong.append(qid)
        if opts_only:
            require(response["why"] in ("K", "G", "S"), f"Missing reason for {token}")
            if correct and response["why"] == "S":
                flagged.append(qid)
        else:
            require(response["conf"] in ("high", "med", "low"), f"Missing confidence for {token}")
            require(response["read"] in ("ok", "reread"), f"Missing readability verdict for {token}")
            require(allow_rereads or response["read"] == "ok", f"Rewrite and re-read {qid}")
            if not correct or response.get("note"):
                flagged.append(qid)
    print(f"{mode}: {len(rows)-len(wrong)}/{len(rows)} matched. Check: {', '.join(flagged) or 'none'}")
    return flagged, len(wrong)


def verify(bank, folder, options_only=False):
    rows = load_bank(bank)
    require(read(folder / "audit.json")["revision"] == fingerprint(rows), "Bank changed. Prepare a fresh review")
    review = read(folder / "review.json")
    surface, missed = verify_packets(rows, folder, "options")
    # Only justified false positives may remain. A genuine giveaway needs new choices.
    reasons = review["surface_resolutions"]
    missing = [qid for qid in surface
               if reasons.get(qid, {}).get("cue") is not False or
               not explained(reasons[qid].get("why"))]
    require(not missing, f"Unconfirmed cues: {missing}")
    write(folder / "options/confirm.json", {qid: reasons[qid] for qid in surface})
    write(folder / "options/answers.json", responses(folder / "options"))
    run_tool("options_only.py", "score", folder / "options")
    if options_only:
        return
    verify_sources(rows, review)
    flags, wrong = verify_packets(rows, folder, "blind")
    require(wrong * 10 <= len(rows), "Blind agreement below 90%")
    missing = [qid for qid in flags if not explained(review["blind_resolutions"].get(qid))]
    require(not missing, f"Unresolved blind findings: {missing}")
    print(f"Private review for {bank.name} at {fingerprint(rows)[:12]}")
    return rows, dict(blind=len(rows) - wrong, options=len(rows) - missed)


def new_build(bank, exam, rows, scores):
    sys.path.insert(0, str(TOOLS / "evidence"))
    import build_review
    import minimum

    minimum.require_size(bank, len({minimum.identity(row) for row in rows}))

    root = TOOLS.parent
    path = bank.resolve().relative_to(root).as_posix()
    require(path not in build_review.base_banks(root, path), "Use the full review for an existing bank")
    require(re.fullmatch(r"[a-z0-9]+", exam), "Expected a standalone v1 exam")
    run_tool("check_sources.py", "--file", TOOLS / "next100" / exam / "sources.md", "--new")
    build_review.record(root, path, exam, rows, scores)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("prepare", "check-options", "verify"))
    parser.add_argument("bank", type=Path)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--before", type=Path, help="Prior bank for a wording correction")
    parser.add_argument("--previous", type=Path, help="Prior packet directory for unchanged items")
    parser.add_argument("--new", metavar="EXAM", help="Use the original review for a new standalone v1 exam")
    args = parser.parse_args()
    try:
        if args.new is not None and args.action != "verify":
            parser.error("--new is used at final verification")
        if args.action == "prepare":
            prepare(args.bank, args.folder, args.before, args.previous)
        else:
            if args.before or args.previous:
                parser.error("--before and --previous are used at preparation")
            result = verify(args.bank, args.folder, args.action == "check-options")
            if args.action == "verify":
                if args.new is not None:
                    new_build(args.bank, args.new, *result)
                else:
                    run_tool("evidence/verify.py", "verify", args.bank)
                print(f"Complete review for {args.bank.name}")
    except (OSError, ValueError, KeyError, TypeError, AttributeError, subprocess.CalledProcessError) as err:
        sys.exit(f"Review blocked: {err}")


if __name__ == "__main__":
    main()
