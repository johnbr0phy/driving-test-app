"""Check changed items and their dependencies against a trusted base commit."""
from pathlib import Path
import json
import re
import subprocess

import banks
import build_review
from passages import Sources
from verify import LEDGERS, check, digest, ledger, load, require, settled, source_lists, summary


UNIVERSAL = "data/universal/"


# What a learner reads of a listed question, and what its state-fit review read.
READ = ("question", "optionA", "optionB", "optionC", "optionD", "correctAnswer", "explanation")


def new_exam_bank(path, prior):
    """Only new base exams need a source review. A v2 exam can span files."""
    if path in prior:
        return False
    folder = Path(path).parent
    if folder == Path("data"):
        # Same translation suffix as tools/check_banks.py. Includes state originals.
        return not re.search(r"_[a-z]{2}\.json$", path)
    if folder.parent != Path("data/v2") or folder.name == "basics":
        return False
    prefix = folder.as_posix() + "/"
    return not any(p.startswith(prefix) and p.endswith(".json") for p in prior)


def universal_selection(book, name, banks_known, read_bank):
    """Resolve every listed ID and fingerprint the exact text reviewed for the state."""
    ids = [qid for group in book["categories"].values() for qid in group]
    require(ids and len(set(ids)) == len(ids), f"{name}: empty list or repeated question")
    sources = book["bank"] if isinstance(book["bank"], list) else [book["bank"]]
    by_bank = {}
    text = {}
    for bank in sources:
        require(bank in banks_known, f"{name}: unknown bank {bank}")
        rows = {q["questionId"]: q for q in read_bank(bank)}
        by_bank[bank] = rows.keys() & set(ids)
        require(by_bank[bank], f"{name}: no listed question comes from {bank}")
        text.update((qid, [rows[qid].get(field) for field in READ]) for qid in by_bank[bank])
    require(len(text) == len(ids) == sum(map(len, by_bank.values())),
            f"{name}: a state's list names questions missing from its banks: {sorted(set(ids) - text.keys())}")
    return by_bank, digest(dict(categories=book["categories"], questions=text))


def universal_ids(root, name, banks_known, legacy_base=None):
    """Adding a question by reference requires the evidence of its source bank.
    Every state-fit review now covers the listed text, even for one national
    bank. An old category-only review is accepted only for the same review and
    selection in the trusted base, with exactly the same listed text.
    """
    book = json.loads((root / name).read_text(encoding="utf-8"))
    by_bank, current = universal_selection(
        book, name, banks_known, lambda bank: json.loads((root / bank).read_text(encoding="utf-8")))
    review = book.get("review")
    has_review = isinstance(review, dict) and review.get("reader") and review.get("date")
    reviewed = has_review and review.get("list") == current
    if (not reviewed and has_review and legacy_base and isinstance(book["bank"], str)
            and review.get("list") == digest(book["categories"])):
        # The old review did not bind question text. Never grant it to a new list
        # or changed review, and never rewrite an existing review to claim a new read.
        base_paths, read_base = legacy_base
        if name in base_paths and book["bank"] in base_paths:
            previous = read_base(name)
            if all(book.get(key) == previous.get(key) for key in ("exam", "bank", "categories", "review")):
                _, prior_digest = universal_selection(previous, name, base_paths, read_base)
                reviewed = current == prior_digest
    if not reviewed:
        print(f"{name}: no independent state-fit review of the current list ({current})")
    return by_bank, bool(reviewed)


def gate(root, base, allow_unreachable=False):
    def git(*args):
        return subprocess.check_output(["git", *args], cwd=root).decode()

    base = git("rev-parse", "--verify", "--end-of-options", base + "^{commit}").strip()
    changed = set(git("diff", "--no-renames", "--name-only", "-z", base, "--").split("\0"))
    prior = set(git("ls-tree", "-rz", "--name-only", base, "--", "data", str(LEDGERS)).split("\0"))
    paths = set(banks.discover(root))
    affected = paths & changed
    images_changed = False
    # A sibling can supply a shared table, or the base row behind a study translation.
    for name in changed:
        if name.startswith("data/v2/"):
            exam = name.split("/")[2]
            affected.update(p for p in paths if p.startswith((f"data/v2/{exam}/", f"data/v2-study/{exam}.")))
        elif name.startswith(("public/figures/", "public/signs/")) or name == "lib/signImages.ts":
            images_changed = True
        elif name.startswith(f"{LEDGERS}/"):
            bank = "data/" + name.removeprefix(f"{LEDGERS}/")
            require(bank in paths or not (root / name).exists(), f"orphan evidence: {name}")
            if bank in paths:
                affected.add(bank)

    listed = {}
    lists_reviewed = True
    listed_only = set()
    for file in sorted((root / UNIVERSAL).glob("*.json")):
        name = file.relative_to(root).as_posix()
        bank = json.loads(file.read_text(encoding="utf-8"))["bank"]
        sources = bank if isinstance(bank, list) else [bank]
        if name not in changed and not changed.intersection(sources):
            continue
        by_bank, reviewed = universal_ids(
            root, name, paths, legacy_base=(prior, lambda path: json.loads(git("cat-file", "blob", f"{base}:{path}"))))
        lists_reviewed &= reviewed
        if name not in changed:
            continue  # its banks changed, and their own changed questions are checked below
        for source, ids in by_bank.items():
            listed.setdefault(source, set()).update(ids)
            if isinstance(bank, list):
                listed_only.add(source)
            else:
                affected.add(source)

    # An unchanged question may depend on an edited list, fact sheet or fact link.
    source_dirs = {Path(p).parent for p in changed if Path(p).name in
                   ("sources.md", "facts.py", "keysources.json", "spec.json")}
    if source_dirs:
        for path in paths:
            if ledger(root, path).is_file() and source_dirs & {Path(s).parent for s in source_lists(load(root, path))}:
                affected.add(path)

    # A sibling state's bank reached only through a list is checked for the listed questions.
    listed_only -= affected
    passed = lists_reviewed
    live = Sources()
    for path in sorted(paths if images_changed else affected | listed_only):
        rows = dict(banks.items(root, path))
        if path not in listed_only and build_review.accepted(root, path, prior):
            continue
        existed = path in prior
        if existed and path == "data/v2/basics/gcse.json":
            existed = git("cat-file", "blob", f"{base}:{path}").strip() != "[]"
        before = dict(banks.items(root, path, base)) if existed else {}
        needed = {qid for qid, row in rows.items() if digest(row) != digest(before.get(qid))}
        require(listed.get(path, set()) <= rows.keys(), f"a state's list names questions missing from {path}")
        needed |= listed.get(path, set())
        # A shared image edit requires comparing every bank, including the
        # resolved image paths, descriptions and file hashes. Only unchanged,
        # unrelated banks can skip the live source downloads.
        if path not in affected and path not in listed_only and not needed:
            continue
        log = ledger(root, path)
        rel = log.relative_to(root).as_posix()
        if rel in prior and path not in listed_only:
            old = json.loads(git("cat-file", "blob", f"{base}:{rel}"))
            needed.update(rows.keys() & old["items"].keys())
        if log.exists():
            entries = load(root, path)["items"]
            require(not entries.keys() - rows.keys(), f"obsolete evidence in {rel}")
            if path not in listed_only:
                needed.update(entries)
        if needed:
            results = check(root, path, {i: rows[i] for i in sorted(needed)}, full=False, live=live,
                            unreachable=True, new_bank=new_exam_bank(path, prior))
            # A site that refuses this runner says nothing about a question this change left alone.
            failed = [i for i, result in results.items() if result.startswith("unreachable")]
            if failed and rel in prior and not allow_unreachable:
                old = json.loads(git("cat-file", "blob", f"{base}:{rel}"))["items"]
                same = {i: rows[i] for i in failed if i in before and i in old
                        and digest(before[i]) == digest(rows[i]) and old[i] == entries.get(i)}
                excused = settled(root, path, same)
            else:
                excused = set()
            passed &= summary(path, results, allow_unreachable, excused)
    return passed
