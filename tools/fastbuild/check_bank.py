"""Every bank check in one command, quiet on success. Usage:

    python3 -I tools/fastbuild/check_bank.py <dir> [--category <key>] [--require-facts] [--new]

<dir> holds spec.json. Runs the build, then the validator with the spec's pools (it includes
answer patterns, option reuse and option references), length rank, stem length and the
sources check. Prints one line per passing check and the failing output only, so a builder's
fix loop costs little context. With --category it builds and checks just that category's
file (the validator in --rows mode), for the write-then-check loop per category.
Use --new on the full build to check the current editions in its own sources.md.
Exit 0 only when everything passes.

A native-language bank (spec "language": "de", "fr", ...) is checked in its language: the
validator runs with --lang (that language's banned phrases, option references and length
scale), the English plain-language report is skipped, and the applied-stem and repeat checks
read accented and non-Latin text.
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
LANG = spec.get("language") or "en"
lang_args = ["--lang", LANG] if LANG != "en" else []
# Bank text may hold any script; never let a C locale turn a failing row into a crash.
for stream in (sys.stdout, sys.stderr):
    stream.reconfigure(encoding="utf-8", errors="replace")


def pool(cat):
    """Questions a category needs: 4 tests' worth unless the spec says otherwise."""
    return cat.get("pool", cat["perTest"] * spec.get("testCount", 4))


# Bank-wide statistics that are noise on one 12 to 40 item category: warn, fix if cheap.
STATISTICAL = ("stem echo", "marks per 50", "letters", "key-longest", "key>1.2x")


def run(name, cmd, tail=40, soft_stats=False):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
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
    # Letters and digits of any script ("jägerprüfung" is one word, not "j", "gerpr", "fung").
    stems = Counter(frozenset(re.findall(r"[^\W_]{4,}", r["question"].lower())) for r in rows)
    dup = [k for k, n in keys.items() if n > 3 and len(k) > 12]
    dups = sum(1 for k, n in stems.items() if n > 1)
    if dup or dups:
        print("FAIL repeats: " + ("keys repeated over 3 times: " + "; ".join(dup[:5]) if dup else "") + (f" {dups} identical stems" if dups else ""))
        return False
    print("PASS repeats")
    return True


# Applied stems outside English. A number or a case sentence before the question counts in
# every language; the words below add the NOT/EXCEPT, first-step and most-likely items.
APPLIED_WORDS = {
    "de": r"nicht|kein|keine|keinen|keinem|keiner|außer|ausgenommen|zuerst|zunächst|als erstes|als nächstes|am ehesten|am wenigsten",
    "fr": r"ne|n'est|sauf|excepté|hormis|d'abord|en premier|ensuite|le plus probable|le moins",
    "es": r"no|excepto|salvo|primero|en primer lugar|a continuación|más probable|menos",
    "it": r"non|eccetto|tranne|salvo|per prima cosa|prima di tutto|successivamente|più probabile|meno",
    "nl": r"niet|geen|behalve|uitgezonderd|eerst|als eerste|daarna|meest waarschijnlijk|minst",
    "pl": r"nie|oprócz|z wyjątkiem|najpierw|w pierwszej kolejności|następnie|najbardziej prawdopodobn\w+|najmniej",
    "pt": r"não|exceto|salvo|primeiro|em primeiro lugar|a seguir|mais provável|menos",
    "sv": r"inte|ej|utom|förutom|först|därefter|mest sannolikt|minst",
    "da": r"ikke|undtagen|bortset fra|først|derefter|mest sandsynligt|mindst",
    "nb": r"ikke|unntatt|bortsett fra|først|deretter|mest sannsynlig|minst",
    "fi": r"ei|eivät|paitsi|lukuun ottamatta|ensin|ensimmäiseksi|seuraavaksi|todennäköisimmin|vähiten",
    "hu": r"nem|kivéve|először|elsőként|ezután|legvalószínűbb\w*|legkevésbé",
    "ro": r"nu|cu excepția|în afară de|mai întâi|în primul rând|apoi|cel mai probabil|cel mai puțin",
    "el": r"δεν|όχι|εκτός|πρώτα|αρχικά|στη συνέχεια|πιθανότερ\w+|λιγότερο",
}


def applied_pattern(lang):
    """What counts as an applied stem: a case, a calculation or an exception item."""
    import re
    if lang == "en":
        return re.compile(r"\b(a|an|the) (new |senior |junior |client|customer|employee|patient|technologist|officer|guard|operator|worker|student|driver|manager|payroll|candidate|supervisor|first aider|casualty)\b|\d|\b(NOT|EXCEPT|least|most likely|first|next)\b|\b(should|would|must)\b.*\bwhen\b")
    # A case: a full sentence (or clause ending in a colon) of five or more words before the question itself.
    case = r"^(\S+\s+){4,}\S+[.!:;]\s+\S"
    words = APPLIED_WORDS.get(lang)
    return re.compile(r"\d|" + case + (r"|(?<!\w)(" + words + r")(?!\w)" if words else ""), re.IGNORECASE)


def scenario_check(bank):
    """At least 12% of stems must be applied (a case, a calculation or an exception), not one-line recall."""
    rows = json.load(open(bank, encoding="utf-8"))
    rows = rows if isinstance(rows, list) else rows["questions"]
    pat = applied_pattern(LANG)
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
        n = pool(part["categories"][0])
        ok &= run("validate", py + [".claude/skills/exam-bank/scripts/validate_bank.py", tmp, "--rows", str(n), "--pool", f"{only}={n}"] + lang_args, soft_stats=True)
        ok &= run("length rank", py + ["tools/check_length_rank.py", tmp], soft_stats=True)
        ok &= run("stem length", py + ["tools/check_stem_length.py", tmp])
    sys.exit(0 if ok else 1)

if "--new" in args:
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "evidence"))
    import minimum
    try:
        minimum.require_size(bank, sum(pool(c) for c in spec["categories"]))
    except ValueError as error:
        sys.exit(f"FAIL {error}")

ok &= run("build", py + ["tools/fastbuild/build_bank.py", d])
if ok:
    pools = [a for c in spec["categories"] for a in ("--pool", f"{c['key']}={pool(c)}")]
    total = sum(pool(c) for c in spec["categories"])
    rows_arg = ["--rows", str(total)] if total != 200 else []
    ok &= run("validate", py + [".claude/skills/exam-bank/scripts/validate_bank.py", bank] + pools + rows_arg + lang_args)
    ok &= run("length rank", py + ["tools/check_length_rank.py", bank])
    ok &= run("stem length", py + ["tools/check_stem_length.py", bank])
    if LANG == "en":  # the report compares against the site's English vocabulary
        run("plain language (warning)", py + ["tools/check_plain_language.py", bank])
    source_args = ["--file", os.path.join(d, "sources.md"), "--new"] if "--new" in args else [spec["id"]]
    ok &= run("sources", py + ["tools/check_sources.py", *source_args])
    if "--require-facts" in args:
        ok &= run("facts", py + ["tools/fastbuild/check_facts.py", d, "--used"])
    ok &= spread_check(bank)
    ok &= repeat_check(bank)
    ok &= scenario_check(bank)
print("ALL PASS" if ok else "FAILED")
sys.exit(0 if ok else 1)
