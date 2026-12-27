"""One private review summary for the initial release of a standalone v1 bank."""
from pathlib import Path
import re
import subprocess

import banks
from verify import current_sources, digest, ledger, read, require, write
from options_only import OVERALL_CEILING


def target(root, path):
    return root / "audits/build" / Path(path).relative_to("data")


def base_banks(root, path):
    return set(subprocess.check_output(
        ["git", "ls-tree", "--name-only", "-z", "origin/main", "--", path], cwd=root, text=True
    ).split("\0"))


def summary(root, path, exam, scores):
    """Bind the private review to the final draft. Never execute bank code in CI."""
    require(re.fullmatch(r"data/[\w-]+-questions\.json", path) and
            re.fullmatch(r"[a-z0-9]+", exam), "Expected a standalone v1 exam")
    folder = root / "tools/next100" / exam
    spec = read(folder / "spec.json")
    require(spec["id"] == exam and spec["bankFile"] == path and
            spec["sourcesDir"] == folder.relative_to(root).as_posix(), "Wrong build spec")
    rows = dict(banks.items(root, path))
    require(all(q["state"] == "ALL" and q["type"] == spec["stateCode"] and
                key.startswith(spec["questionIdPrefix"]) and "sourceQuestionId" not in q
                for key, q in rows.items()), "Expected original standalone questions")
    tags = read(folder / "keysources.json")
    require(tags.keys() == rows.keys() and all(re.match(r"F\d{3,}\b", t) for t in tags.values()),
            "Each question needs a fact reference")
    sources = (folder / "sources.md").read_text(encoding="utf-8")
    facts = (folder / "facts.py").read_text(encoding="utf-8")
    require(sources.strip() and facts.strip(), "Missing sources or facts")
    n = len(rows)
    require(set(scores) == {"blind", "options"} and
            type(scores["blind"]) is int and 9 * n <= 10 * scores["blind"] <= 10 * n and
            type(scores["options"]) is int and 0 <= scores["options"] / n <= OVERALL_CEILING,
            "Invalid private review scores")
    current_sources(folder / "sources.md", sources, rows)
    return dict(exam=exam, bank=path, questions=n, scores=scores,
                revision=digest([exam, path, list(rows.values()), sources, facts, tags, scores]))


def record(root, path, exam, rows, scores):
    require(rows == [q for _, q in banks.items(root, path)], "Bank changed during review")
    report = summary(root, path, exam, scores)
    require(not full_audit(root, path), "Use full verification for a bank with detailed records")
    write(target(root, path), report)
    print(f"{path}: {len(rows)} questions reviewed, saved {target(root, path).relative_to(root)}")


def full_audit(root, path):
    difficulty = root / "audits/difficulty" / Path(path).relative_to("data")
    return ledger(root, path).exists() or difficulty.exists()


def accepted(root, path, prior):
    """Existing banks and full audits always take the original checks."""
    report = target(root, path)
    if path in prior or not report.is_file() or full_audit(root, path):
        return False
    saved = read(report)
    require(saved == summary(root, path, saved["exam"], saved["scores"]),
            f"{path}: stale build review")
    print(f"{path}: {saved['questions']} questions covered by the initial build review")
    return True
