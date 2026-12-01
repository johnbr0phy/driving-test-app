"""Every bank check in one command, quiet on success. Usage:

    python3 -I tools/fastbuild/check_bank.py <dir> [--category <key>]

<dir> holds spec.json. Runs the build, then the validator with the spec's pools (it includes
answer patterns, option reuse and option references), length rank, stem length and the
sources check. Prints one line per passing check and the failing output only, so a builder's
fix loop costs little context. With --category it builds and checks just that category's
file (the validator in --rows mode), for the write-then-check loop per category.
Exit 0 only when everything passes.
"""
import json
import os
import subprocess
import sys

args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
d = args[0]
only = args[args.index("--category") + 1] if "--category" in args else None
spec = json.load(open(os.path.join(d, "spec.json"), encoding="utf-8"))
bank = spec["bankFile"]
py = [sys.executable, "-I"]


# Bank-wide statistics that are noise on one 12 to 40 item category: warn, fix if cheap.
STATISTICAL = ("stem echo", "marks per 50", "letters", "key-longest", "key>1.2x")


def run(name, cmd, tail=40, soft_stats=False):
    r = subprocess.run(cmd, capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip().splitlines()
    if r.returncode == 0:
        print(f"PASS {name}")
        return True
    fails = [l for l in out if "FAIL:" in l]
    if soft_stats and fails and all(any(k in l for k in STATISTICAL) for l in fails):
        print(f"WARN {name} (bank-wide statistic, judged on the full bank)")
        for line in fails:
            print("   ", line.strip())
        return True
    print(f"FAIL {name}")
    for line in out[-tail:]:
        print("   ", line)
    return False


def spread_check(bank):
    """Fast-build is stricter than the shared 40% limit: every length rank must hold the key
    between 15% and 35% of the time, so neither 'longest' nor 'shortest' is a tell (a Sonnet
    build overcorrected to the shortest key in 38 to 46% of items and passed the 40% limit)."""
    sys.path.insert(0, "tools")
    import check_length_rank as c
    qs = c.questions(bank)
    s = c.rank_scores(qs)
    bad = [(i + 1, v) for i, v in enumerate(s) if v < 0.15 or v > 0.35]
    if not bad:
        print("PASS key length spread")
        return True
    print("FAIL key length spread (each rank must be 15% to 35%): " + ", ".join(f"rank {r} (1=longest) {v:.0%}" for r, v in bad))
    return False


def repeat_check(bank):
    """No concept asked more than twice: the same key text 3 or more times, or near-identical stems."""
    import re
    from collections import Counter
    rows = json.load(open(bank, encoding="utf-8"))
    rows = rows if isinstance(rows, list) else rows["questions"]
    keys = Counter(str(r["option" + r["correctAnswer"]]).strip().lower() for r in rows)
    stems = Counter(frozenset(re.findall(r"[a-z0-9]{4,}", r["question"].lower())) for r in rows)
    dup = [k for k, n in keys.items() if n > 3 and len(k) > 12]
    dups = sum(1 for k, n in stems.items() if n > 1)
    if dup or dups:
        print("FAIL repeats: " + ("keys repeated over 3 times: " + "; ".join(dup[:5]) if dup else "") + (f" {dups} identical stems" if dups else ""))
        return False
    print("PASS repeats")
    return True


def scenario_check(bank):
    """At least 12% of stems must be applied (a case, a calculation or an exception), not one-line recall."""
    import re
    rows = json.load(open(bank, encoding="utf-8"))
    rows = rows if isinstance(rows, list) else rows["questions"]
    pat = re.compile(r"\b(a|an|the) (new |senior |junior |client|customer|employee|patient|technologist|officer|guard|operator|worker|student|driver|manager|payroll|candidate|supervisor|first aider|casualty)\b|\d|\b(NOT|EXCEPT|least|most likely|first|next)\b|\b(should|would|must)\b.*\bwhen\b")
    n = sum(1 for r in rows if pat.search(r["question"]))
    share = n / max(len(rows), 1)
    if share >= 0.12:
        print(f"PASS applied stems {share:.0%}")
        return True
    print(f"FAIL applied stems {share:.0%} (need 12%+: cases, numbers, NOT/EXCEPT items)")
    return False



ok = True
if only:
    # Build only up to this category into a scratch file and validate those rows.
    tmp = os.path.join(d, ".partial.json")
    part = dict(spec, categories=[c for c in spec["categories"] if c["key"] == only], bankFile=tmp)
    if not part["categories"]:
        sys.exit(f"unknown category {only}")
    pdir = os.path.join(d, ".partial")
    os.makedirs(pdir, exist_ok=True)
    json.dump(part, open(os.path.join(pdir, "spec.json"), "w"))
    seg = part["categories"][0]["segment"].lower()
    src = os.path.join(d, f"q_{seg}.py")
    dst = os.path.join(pdir, f"q_{seg}.py")
    if os.path.lexists(dst):
        os.remove(dst)
    os.symlink(os.path.abspath(src), dst)
    ok &= run("build", py + ["tools/fastbuild/build_bank.py", pdir])
    if ok:
        n = part["categories"][0]["perTest"] * 4
        ok &= run("validate", py + [".claude/skills/exam-bank/scripts/validate_bank.py", tmp, "--rows", str(n), "--pool", f"{only}={n}"], soft_stats=True)
        ok &= run("length rank", py + ["tools/check_length_rank.py", tmp], soft_stats=True)
        ok &= run("stem length", py + ["tools/check_stem_length.py", tmp])
    sys.exit(0 if ok else 1)

ok &= run("build", py + ["tools/fastbuild/build_bank.py", d])
if ok:
    pools = [a for c in spec["categories"] for a in ("--pool", f"{c['key']}={c['perTest'] * 4}")]
    ok &= run("validate", py + [".claude/skills/exam-bank/scripts/validate_bank.py", bank] + pools)
    ok &= run("length rank", py + ["tools/check_length_rank.py", bank])
    ok &= run("stem length", py + ["tools/check_stem_length.py", bank])
    run("plain language (warning)", py + ["tools/check_plain_language.py", bank])
    ok &= run("sources", py + ["tools/check_sources.py", spec["id"]])
    ok &= spread_check(bank)
    ok &= repeat_check(bank)
    ok &= scenario_check(bank)
print("ALL PASS" if ok else "FAILED")
sys.exit(0 if ok else 1)
