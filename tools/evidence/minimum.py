"""Minimum practice pool for each new exam, independent of form length."""
from collections import defaultdict
from pathlib import Path
import json
import re
import subprocess

import banks

MIN_QUESTIONS = 200


def require_size(name, count):
    # Guanajuato A pilot only. Four 30-item papers from 128 reviewed facts
    # (147 distinct tasks at most). See tools/next100/mxgto/README.md.
    if Path(name) == Path("data/mxgto-questions.json") and count == 120:
        return
    if count < MIN_QUESTIONS:
        raise ValueError(f"{name}: {count} distinct questions. New banks need at least {MIN_QUESTIONS}.")


def identity(row):
    # Changing IDs, moving a question to another paper or shuffling choices
    # doesn't give a learner a new question. Preserve case and shared context.
    def clean(text):
        return " ".join(text.split()) if isinstance(text, str) else json.dumps(text, sort_keys=True)

    stem = row.get("question", row.get("stem", ""))
    options = row.get("options", [row.get("option" + key) for key in "ABCD"])
    stimulus = row.get("_stimulus", {})
    context = ("passage", "_sign", "figure", "rows", "columns", "blanks", "groups")
    return (clean(stem), tuple(sorted(map(clean, options))),
            tuple(clean(row.get(field)) for field in context),
            clean(stimulus.get("text")), clean(stimulus.get("figure")))


def state_bank(root, book):
    """The state's own bank file for a list, by family stem: realestatebroker-nd lists for
    data/realestatebroker-nd-questions.json. None when the list names no family bank for it."""
    state = book.get("exam", "").rpartition("-")[2]
    sources = book["bank"] if isinstance(book["bank"], list) else [book["bank"]]
    for source in sources:
        stem = re.sub(r"(-[a-z]{2})?-questions\.json$", "", source)
        own = f"{stem}-{state}-questions.json"
        if state and (Path(root) / own).is_file():
            return own
    return None


def check_new_banks(root, base):
    """Check the same tracked changes as the evidence review before either review path."""
    from changes import new_exam_bank, universal_selection

    def git(*args):
        return subprocess.check_output(["git", *args], cwd=root, text=True)

    base = git("rev-parse", "--verify", "--end-of-options", base + "^{commit}").strip()
    added = set(git("diff", "--no-renames", "--diff-filter=A", "--name-only", "-z",
                    base, "--", "data").split("\0")) - {""}
    if not added:
        return
    prior = set(git("ls-tree", "-rz", "--name-only", base, "--", "data").split("\0"))
    paths = set(banks.discover(root))
    pools = defaultdict(set)
    for path in sorted(added & paths):
        if new_exam_bank(path, prior):
            # One v2 exam can span several papers, sections and drill files.
            name = str(Path(path).parent) if path.startswith("data/v2/") else path
            pools[name].update(identity(q) for _, q in banks.items(root, path))
    for path in sorted(added):
        if Path(path).parent != Path("data/universal") or not path.endswith(".json"):
            continue
        # Count only the questions selected for this state, even if it draws
        # from several existing national banks.
        book = json.loads((root / path).read_text(encoding="utf-8"))
        by_bank, _ = universal_selection(book, path, paths,
                                        lambda src: json.loads((root / src).read_text(encoding="utf-8")))
        for src, ids in by_bank.items():
            pools[path].update(identity(q) for qid, q in banks.items(root, src) if qid in ids)
    # A new state version is its own file plus the rows it lists from other banks, so count them
    # together once. A list added to a live state is still counted alone, as before.
    for path in [p for p in pools if Path(p).parent == Path("data/universal")]:
        own = state_bank(root, json.loads((root / path).read_text(encoding="utf-8")))
        if own in pools:
            pools[own] |= pools.pop(path)
    for name, questions in pools.items():
        require_size(name, len(questions))
