"""Check changed items and their dependencies against a trusted base commit."""
from pathlib import Path
import json
import subprocess

import banks
import build_review
from passages import Sources
from verify import LEDGERS, check, digest, ledger, load, require, summary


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

    # An unchanged question may depend on an edited list, fact sheet or fact link.
    source_dirs = {Path(p).parent for p in changed if Path(p).name in
                   ("sources.md", "facts.py", "keysources.json", "spec.json")}
    if source_dirs:
        for path in paths:
            if ledger(root, path).is_file() and Path(load(root, path)["sources"]).parent in source_dirs:
                affected.add(path)

    passed = True
    live = Sources()
    for path in sorted(paths if images_changed else affected):
        rows = dict(banks.items(root, path))
        if build_review.accepted(root, path, prior):
            continue
        existed = path in prior
        if existed and path == "data/v2/basics/gcse.json":
            existed = git("cat-file", "blob", f"{base}:{path}").strip() != "[]"
        before = dict(banks.items(root, path, base)) if existed else {}
        needed = {qid for qid, row in rows.items() if digest(row) != digest(before.get(qid))}
        # A shared image edit requires comparing every bank, including the
        # resolved image paths, descriptions and file hashes. Only unchanged,
        # unrelated banks can skip the live source downloads.
        if path not in affected and not needed:
            continue
        log = ledger(root, path)
        rel = log.relative_to(root).as_posix()
        if rel in prior:
            old = json.loads(git("cat-file", "blob", f"{base}:{rel}"))
            needed.update(rows.keys() & old["items"].keys())
        if log.exists():
            entries = load(root, path)["items"]
            require(not entries.keys() - rows.keys(), f"obsolete evidence in {rel}")
            needed.update(entries)
        if needed:
            results = check(root, path, {i: rows[i] for i in sorted(needed)}, full=False, live=live,
                            unreachable=True)
            passed &= summary(path, results, allow_unreachable)
    return passed
