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
    ok &= run("sources", py + ["tools/check_sources.py", spec["id"]])
print("ALL PASS" if ok else "FAILED")
sys.exit(0 if ok else 1)
