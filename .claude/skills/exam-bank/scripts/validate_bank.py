#!/usr/bin/env python3
"""Validate a Tigertest exam bank against the schema and house style.

Usage:
  python3 -I validate_bank.py data/<bank>.json [--pool cat=N ...] [--max-key-longest 0.20]
                              [--lang de] [--len-scale 1.3]

--lang xx checks a bank written in (or translated into) another language: that
language's "all/none of the above" phrases and option-reference connectors are
banned too (the English ones stay banned). --len-scale multiplies the 12..42
average-option range and the 110-character limit, since the same idea takes
more characters in German than in English; it defaults per language (de 1.3,
nl 1.25, fr 1.2, pl 1.2, it 1.15, pt 1.15, es 1.15, tr 1.1, fi 1.2, ro 1.2, el 1.2,
hu 1.15, da 1.15, sv 1.05, else 1.0).

With --pool flags the category counts are checked exactly; without them the
counts are only reported. Exit code 0 on PASS, 1 on FAIL.

Checks (hard failures):
  schema      exactly the 12 keys, in order; type/state constant
  stem end    every question ends with ? or : (a fill-in-the-blank stem ends with a colon)
  pools       200 rows and exact per-category counts when --pool is given
  ids         <prefix><SEG>-NNN unique and sequential per segment, rows grouped by category
  key         correctIndex matches correctAnswer
  letters     each letter between 20% and 30% of the bank
  banned      All/None of the above, Both A, A and B, em-dash, empty strings
  meta        a stem about the test itself (how many questions, pass mark, time limit,
              languages, booking, retakes, how long a pass is valid, the question bank):
              no real test asks these, so they never belong in a bank
  dupes       duplicate options within a row, duplicate stems across the bank (a question shown
              with a sign image from lib/signImages.ts may share its stem: the image is the question)
  length      key > 1.2x the average wrong option in more than 30% of items,
              key the single longest option in more than --max-key-longest (default 25%),
              bank average option length outside 12..42 characters,
              more than 5 options over 110 characters (both scaled by --len-scale)
Soft reports: options over 110 chars, "varies by state" only on the key, provider names in stems.
Thresholds were set so every bank written to the house style passes and the
batch that ignored it (keys 46 to 84 chars, key-longest 56 to 90%) fails.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import statistics
import sys
from collections import Counter, defaultdict

# Positional references to options ("the second option", "Choice B"): shared with CI.
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "tools"))
import check_option_refs  # noqa: E402

KEYS = ["type", "state", "questionId", "category", "question", "optionA", "optionB",
        "optionC", "optionD", "correctAnswer", "correctIndex", "explanation"]
# Per language: "all/none of the above" phrases, the words that join two option
# letters ("A and B"), and the "both" word that can open such an option.
LANG_RULES = {
    "en": (r"all of the above|none of the above", ["and", "or"], ["both"]),
    "es": (r"todas las anteriores|ninguna de las anteriores", ["y", "o"], ["ambas", "ambos", "tanto"]),
    "de": (r"alle (antworten|genannten|oben genannten)|keine der (antworten|genannten)", ["und", "oder"], ["beide"]),
    "fr": (r"toutes les réponses|aucune (de ces|des) réponses|toutes les propositions", ["et", "ou"], ["les deux"]),
    "it": (r"tutte le precedenti|nessuna delle precedenti|tutte le risposte", ["e", "o"], ["entrambe", "entrambi"]),
    "pl": (r"wszystkie powyższe|żadna z powyższych|wszystkie odpowiedzi", ["i", "lub", "oraz"], ["obie", "oba"]),
    "nl": (r"alle bovenstaande|geen van de bovenstaande|alle antwoorden", ["en", "of"], ["beide"]),
    "pt": (r"todas as anteriores|nenhuma das anteriores|todas as respostas", ["e", "ou"], ["ambas", "ambos"]),
    "sv": (r"alla ovanstående|inget av ovanstående|ingen av ovanstående|alla svaren|alla alternativen", ["och", "eller"], ["båda"]),
    "ko": (r"(?:위|다음|보기)의?\s*(?:내용이?\s*)?(?:모두|전부|어느 것도|어느 것에도)|^해당\s*(?:사항\s*)?없음$|^[A-D가-라]\s*(?:와|과|및|또는|,)\s*[A-D가-라](?:\s*모두)?$", ["및", "또는", "와", "과"], ["둘 다", "모두"]),
    "ja": (r"上記の(?:すべて|全て|どれでもない|いずれでもない)|該当なし|^以上の(?:すべて|全て)|^(?:両方|どちらも)[。.]?$|^[A-DＡ-Ｄアイウエ]\s*(?:と|または|および|及び|、)\s*[A-DＡ-Ｄアイウエ](?:の両方|のいずれか)?[。.]?$", ["と", "または", "及び", "および"], ["両方", "どちらも"]),
    "nb": (r"alle alternativene|ingen av alternativene|alle svarene|ingen av svarene", ["og", "eller"], ["begge"]),
    "da": (r"alle ovenstående|ingen af ovenstående|alle svar(ene)? er rigtige|ingen af svarene", ["og", "eller"], ["begge"]),
    "fi": (r"kaikki edellä mainitut|kaikki yllä olevat|ei mikään edellä mainituista|ei mikään yllä olevista|kaikki vastaukset|kaikki vaihtoehdot", ["ja", "tai"], ["molemmat"]),
    "hu": (r"a fentiek mindegyike|a fentiek közül egyik sem|egyik fenti sem|egyik válasz sem|mindegyik válasz helyes|minden válasz helyes", ["és", "vagy"], ["mindkettő", "mindkét"]),
    "ro": (r"toate cele de mai sus|niciuna (dintre|din) cele de mai sus|niciunul (dintre|din) cele de mai sus|toate variantele|toate răspunsurile|niciuna dintre variante|niciun răspuns nu", ["și", "sau", "ori"], ["ambele", "amândouă", "amândoi", "ambii"]),
    "el": (r"όλα τα παραπάνω|όλες οι παραπάνω|όλοι οι παραπάνω|κανένα από τα παραπάνω|καμία από τις παραπάνω|κανένας από τους παραπάνω|όλες οι απαντήσεις", ["και", "ή"], ["και", "αμφότερα"]),
    "tr": (r"^hepsi$|^hiçbiri$|yukarıdakilerin hepsi", ["ve", "veya"], ["ikisi de"]),
    "id": (r"semua benar|semua jawaban benar|tidak ada yang benar", ["dan", "atau"], ["keduanya"]),
}
LEN_SCALE = {"de": 1.3, "nl": 1.25, "fr": 1.2, "pl": 1.2, "it": 1.15, "pt": 1.15, "es": 1.15, "tr": 1.1, "sv": 1.05, "da": 1.15, "fi": 1.2, "hu": 1.15, "ro": 1.2, "el": 1.2}


def banned_re(lang: str) -> re.Pattern:
    phrases = [LANG_RULES["en"][0]] + ([LANG_RULES[lang][0]] if lang != "en" else [])
    return re.compile("|".join(phrases) + "|—", re.I)


def option_ref_re(lang: str) -> re.Pattern:
    """An option that only points at other options: "Both A and B", "A und C", "B ou D"."""
    langs = ["en"] + ([lang] if lang != "en" else [])
    joins = sorted({j for L in langs for j in LANG_RULES[L][1]})
    boths = sorted({b for L in langs for b in LANG_RULES[L][2]})
    return re.compile(
        rf"^(({'|'.join(map(re.escape, boths))})\s+)?[abcd](\s+({'|'.join(joins)})\s+|\s*,\s*)[abcd]$", re.I
    )
# A question about the test itself rather than its subject: its length, pass mark, time,
# languages, booking, retakes, how long a pass stays valid, who may sit it. English stems only.
# A stem is flagged when it says "pass mark", "question bank" or "guides say", or names a test or exam (other than a breath, road, medical... test)
# and uses one of these words. Builders researched the real exam's format first and then
# turned those facts into questions; no real test asks them.
META_NONTEST = re.compile(
    r"\b(breath|drug|alcohol|BAC|chemical|road|driving|drive|car|motorcycle|practical|fitness|patch|"
    r"strand|lab|laboratory|blood|skills?|eye|vision|sobriety|saliva|screening|swimming|urine|"
    r"pregnancy|leak|functional|operational|hydrostatic|smoke|fit|tuberculin|TB|hearing|stress|pull|"
    r"spark|bump|tensile|bend|dye|ultrasonic|radiographic|hazard perception|risk perception|physical|"
    r"breast|pelvic|dental|oral|rectal|neurological|clinical|diagnostic|pressure|continuity|"
    r"insulation|polarity|earth|loop|unit|class|classroom|spelling|math|maths|weekly|final|school|"
    r"science|history|reading|placement|standardi[sz]ed|aptitude|achievement|formative|summative|"
    r"intelligence|chi-square|statistical|hypothesis|DNA|genetic|soil|water|paper|treadmill|allergy|"
    r"skin|glucose|tolerance|culture|rapid|antigen|PCR|HIV|strep|flu|COVID|home|7-pay)\s+"
    r"(tests?|exams?|examinations?)\b|\b(exam|examination) (room|table|gloves|light)\b",
    re.I,
)
META_ALONE = re.compile(r"\bpass(ing)? mark\b|question bank|\bguides (say|describe|report)", re.I)
META_TEST = re.compile(r"\b(tests?|exams?|examinations?)\b", re.I)
META_WORDS = re.compile(
    r"how many (questions|wrong answers|mistakes|errors|correct answers|parts)|questions (are|must|make up|does)"
    r"|\bpass(ing)? (mark|score)|\bscore (do you need|is required|must)|time limit"
    r"|how (long|much time) do(es)? (you|it) (have|allow)|how much time does|\blanguages?\b|in English\b"
    r"|\boffered\b|\bvalid\b|stays valid|\bis kept\b|\bretak\w*|\bresit|re-sit|\bwait\b|\bbook(ed|ing)?\b"
    r"|test cent|exam cent|\bcheat|\battempts?\b|\bfail(s|ed)?\b|\bsit\b|how is the|\btaken\b|wrong answers"
    r"|question bank|guides (say|describe|report)|minimum age|before you can (book|take|sit)"
    r"|before (taking|you take|booking)|arrive|can be correct|for the first time|need to pass|\bto pass\b"
    r"|must you (score|get right)|where (must|do|can) you take|how often (may|can) you take|how early"
    r"|when must you pass|usually take|\btake it\b|\bonline\b|\bportal\b",
    re.I,
)


class _Meta:
    """META.search(stem): truthy when the stem asks about the test itself."""
    @staticmethod
    def search(stem: str) -> bool:
        if META_ALONE.search(stem):
            return True
        s = META_NONTEST.sub(" ", stem)
        return bool(META_TEST.search(s) and META_WORDS.search(s))


META = _Meta()
# Allowed: licensing law the real exam tests (state insurance and real estate license law,
# FINRA registration, the CDL hazmat threat assessment, FAA 14 CFR 61.39, ADI "the driving
# test" band, the UK CBT certificate), and maths or logic items that are about some other exam.
META_OK_ID = re.compile(r"^(LH|PC|RE)[A-Z]{2}-[A-Z]{2}(LIC|REG)-|^SIE-REG-|^UKADI-TST-")
META_OK = {"CDLE-HM-003", "FAAPVT-D-081", "UKMOTO-DOC-002", "PHCSE-T1-044", "IBPSRRB-T2-075",
           "SSCCPO-T2-006", "SSCCPO-T2-014", "APPSYCH-T2-026", "NETPLUS-T1-007", "SECPLUS-T2-083",
           "NGCUS-VOC-024", "NGCUS-VOC-025", "PHLET-PRO-006", "PHLET-ASM-002", "TRCN-SAF-017"}


def is_meta(qid: str, stem: str) -> bool:
    return qid not in META_OK and not META_OK_ID.match(qid) and META.search(stem)


PROVIDERS = re.compile(r"\b(red cross|american heart|AHA|TIPS|TABC|ServSafe|YMCA|Ellis|NASM|ACE)\b")
ID_RE = re.compile(r"^([A-Z0-9]+-)([A-Z0-9]+)-(\d{3})$")
SIGN_MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "lib", "signImages.ts")


def sign_question_ids() -> set[str]:
    """questionIds that QuestionImage shows with a sign (keys of SIGN_BY_QUESTION_ID)."""
    try:
        src = open(SIGN_MAP, encoding="utf-8").read()
    except OSError:
        return set()
    block = src.split("SIGN_BY_QUESTION_ID", 1)[-1].split("};", 1)[0]
    return set(re.findall(r'^\s*"([^"]+)":', block, re.M))


# Banks that differ from a new 200-question bank on purpose. Each entry says why;
# anything not listed here is held to the full house style.
KNOWN_BANKS = {
    "fdnyf02-questions.json": dict(rows=100, why="four 25-question tests matching the FDNY F-02 paper"),
    "arrt-bdo-questions.json": dict(rows=120, why="two 60-question tests matching the scored portion of the ARRT BDO exam"),
    "epa609-questions.json": dict(rows=100, why="four 25-question tests matching MACS online/home question count; provider-specific format, not a universal EPA format"),
    "htl-questions.json": dict(rows=214, interleaved=True,
        why="six staining categories share HTL-STN- ids, so they interleave in id order (Oct 2026 split)"),
    "ham-questions.json": dict(rows=397, max_over=17,
        why="the official NCVEC 2026-2030 pool; its wording is the FCC's and cannot be shortened"),
    "ham-general-questions.json": dict(rows=418, max_over=14, official_pool=True,
        why="the official NCVEC 2023-2027 General (Element 3) pool, 423 live questions less the 5 G7-1 figure items; its wording is the FCC's and cannot be shortened"),
    "ham-extra-questions.json": dict(rows=572, max_over=60, official_pool=True,
        why="the official NCVEC 2024-2028 Extra (Element 4) pool, 4th errata; its wording is the pool's and cannot be shortened"),
    "de-theorie-questions.json": dict(rows=210, why="seven 30-question tests"),
    "italy-patente-questions.json": dict(rows=210, why="seven 30-question tests"),
    "italy-patente-nautica-questions.json": dict(rows=210, why="seven 30-question tests"),
    "france-code-route-questions.json": dict(rows=240, why="six 40-question tests"),
    "sweden-hunting-theory-questions.json": dict(rows=210, why="three real-length 70-question tests"),
    "dk-indfoedsret-questions.json": dict(rows=320, why="eight 40-question tests"),
    "de-motorrad-questions.json": dict(rows=210, why="seven 30-question tests"),
    "de-einbuergerungstest-questions.json": dict(rows=198, why="six real-length 33-question tests (30 general + 3 on the Länder)"),
    "netherlands-driving-theory-questions.json": dict(rows=350, why="seven 50-question tests at the real 44/50 line"),
    "rbt-questions.json": dict(rows=400, why="200 originals plus 200 Premium work scenarios, eight 50-question tests"),
    "ase-g1-questions.json": dict(rows=220, why="four 50-question tests at ASE G1's real 9/4/6/13/11/8/4 content counts; each pool is four times its count"),
    "ase-questions.json": dict(rows=320, why="eight ASE A-test pools of 40; four mixed 50-question tests use 5 to 7 of each"),
    "cdl-questions.json": dict(rows=600, max_avg=43,
        why="six tests from a 600-question bank; long-form options average 43 chars after the Nov 2026 key-length fix"),
}
# State versions with a national pool: one full-length test per state, each row
# carrying the state code and the national question it came from (sourceQuestionId).
VARIANT_FILE = re.compile(r"^(real-estate|life-health|property-casualty|cna|security-guard|cosmetology|barber|esthetician|nail-technician)-([a-z]{2})-questions\.json$")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("bank")
    ap.add_argument("--pool", action="append", default=[], help="category=count, repeatable")
    ap.add_argument("--max-key-longest", type=float, default=0.25)
    ap.add_argument("--rows", type=int, default=None, help="expected rows (default 200, or the bank's known size)")
    ap.add_argument("--lang", default="en", choices=sorted(LANG_RULES), help="language the bank is written in")
    ap.add_argument("--len-scale", type=float, default=None, help="scale for the length limits (default per --lang)")
    args = ap.parse_args()
    scale = args.len_scale if args.len_scale is not None else LEN_SCALE.get(args.lang, 1.0)
    BANNED = banned_re(args.lang)
    OPTION_REF = option_ref_re(args.lang)
    soft_limit = round(110 * scale)

    rows = json.load(open(args.bank, encoding="utf-8"))
    errs: list[str] = []
    warns: list[str] = []
    pools = {k: int(v) for k, v in (p.split("=") for p in args.pool)}
    name = os.path.basename(args.bank)
    known = KNOWN_BANKS.get(name, {})
    vm = VARIANT_FILE.match(name)
    variant_state = vm.group(2).upper() if vm else None
    row_keys = KEYS + ["sourceQuestionId"] if variant_state else KEYS
    if known:
        print(f"known bank: {known['why']}")
    elif variant_state:
        print(f"state version ({variant_state}): one full-length test, any number of rows")

    expected_rows = args.rows or known.get("rows", 200)
    if not variant_state and len(rows) != expected_rows:
        errs.append(f"rows: {len(rows)} (expected {expected_rows})")

    types = Counter(r.get("type") for r in rows)
    states = Counter(r.get("state") for r in rows)
    if len(types) != 1:
        errs.append(f"type varies: {dict(types)}")
    want_state = variant_state or "ALL"
    if states != Counter({want_state: len(rows)}):
        errs.append(f"state must be {want_state}: {dict(states)}")

    seen_stems: dict[str, str] = {}
    seen_ids: set[str] = set()
    with_sign = sign_question_ids()
    seg_last: dict[str, int] = defaultdict(int)
    prefixes = set()
    cat_order: list[str] = []
    letters = Counter()
    key_long = key_far = 0
    opt_lens: list[int] = []
    varies_key_only = 0
    over_110 = 0
    key_order_warned = False

    for r in rows:
        qid = r.get("questionId", "?")
        if set(r.keys()) != set(row_keys):
            errs.append(f"{qid}: keys {sorted(set(r.keys()) ^ set(row_keys))}")
            continue
        if list(r.keys()) != row_keys and not key_order_warned:
            warns.append("keys are not in the canonical order (fine for old banks; new banks should match)")
            key_order_warned = True
        for k in KEYS:
            if isinstance(r[k], str) and not r[k].strip():
                errs.append(f"{qid}: empty {k}")
        q = r["question"].strip()
        if not (q.endswith("?") or q.endswith(":") or (args.lang == "el" and q.endswith(";"))
                or (args.lang == "ja" and q.endswith(("？", "：")))):
            errs.append(f"{qid}: stem does not end with ? or :")
        if variant_state:
            # Ids come from the national bank (or the state's form), so they skip numbers
            # and the state's own outline sets the order: only uniqueness is checked.
            if qid in seen_ids:
                errs.append(f"{qid}: duplicate id")
            seen_ids.add(qid)
            m = None
        else:
            m = ID_RE.match(qid)
        if variant_state:
            pass
        elif not m:
            errs.append(f"{qid}: bad id format")
        else:
            prefixes.add(m.group(1))
            seg = m.group(2)
            n = int(m.group(3))
            if n != seg_last[seg] + 1:
                errs.append(f"{qid}: expected {seg}-{seg_last[seg] + 1:03d}")
            seg_last[seg] = n
        if not cat_order or cat_order[-1] != r["category"]:
            if r["category"] in cat_order and not known.get("interleaved") and not variant_state:
                errs.append(f"{qid}: category {r['category']} not contiguous")
            cat_order.append(r["category"])

        opts = {L: r["option" + L] for L in "ABCD"}
        k = r["correctAnswer"]
        if k not in "ABCD" or "ABCD".index(k) != r["correctIndex"]:
            errs.append(f"{qid}: correctAnswer/correctIndex mismatch")
            continue
        letters[k] += 1
        # Case-sensitive on purpose: capitalization and abbreviation items differ only by case.
        if len({v.strip() for v in opts.values()}) != 4:
            errs.append(f"{qid}: duplicate options")
        if any(OPTION_REF.match(v.strip()) for v in opts.values()):
            errs.append(f"{qid}: option refers to other options")
        # Options are shuffled on screen, so "the second option" or "Choice B" in the
        # stem or explanation names a different option for every student.
        if not any(check_option_refs.V1_KEEPS_ORDER.search(v) for v in opts.values()):
            for field, text in (("stem", q), ("explanation", r["explanation"])):
                for pattern in (check_option_refs.ORDINAL_RE, check_option_refs.LETTER_RE):
                    for hit in check_option_refs._hits(text, pattern, qid):
                        errs.append(f'{qid}: {field} points at an option by position ("{hit}"); name what the option says')
        stem_key = re.sub(r"\W+", " ", q.lower()).strip()
        if stem_key in seen_stems and qid not in with_sign:
            errs.append(f"{qid}: duplicate stem of {seen_stems[stem_key]}")
        if qid not in with_sign:
            seen_stems[stem_key] = qid
        for s in [q, *opts.values(), r["explanation"]]:
            if BANNED.search(s):
                errs.append(f"{qid}: banned phrase or em-dash")
                break
        if args.lang == "en" and is_meta(qid, q) and not known.get("official_pool"):
            errs.append(f"{qid}: asks about the test itself, not its subject")
        if PROVIDERS.search(q):
            warns.append(f"{qid}: provider named in stem")

        ln = {L: len(v) for L, v in opts.items()}
        opt_lens.extend(ln.values())
        others = [v for L, v in ln.items() if L != k]
        if ln[k] > 1.2 * statistics.mean(others):
            key_far += 1
        if ln[k] == max(ln.values()) and list(ln.values()).count(ln[k]) == 1:
            key_long += 1
        if max(ln.values()) > soft_limit:
            over_110 += 1
            warns.append(f"{qid}: option over {soft_limit} chars")
        vs = {L for L, v in opts.items() if "varies by state" in v.lower() or "house policy" in v.lower()}
        if vs == {k}:
            varies_key_only += 1

    if len(prefixes) > 1:
        errs.append(f"mixed id prefixes: {prefixes}")

    counts = Counter(r["category"] for r in rows if "category" in r)
    if pools:
        if counts != Counter(pools):
            errs.append(f"pools: got {dict(counts)} expected {pools}")
    n = max(len(rows), 1)
    for L in "ABCD":
        share = letters[L] / n
        if not 0.20 <= share <= 0.30:
            errs.append(f"letter {L} at {share:.0%} (want 20-30%)")

    avg_opt = statistics.mean(opt_lens) if opt_lens else 0
    far_share, long_share = key_far / n, key_long / n
    if far_share > 0.30:
        errs.append(f"key >1.2x avg wrong option in {far_share:.0%} of items (max 30%)")
    if long_share > args.max_key_longest:
        errs.append(f"key is the longest option in {long_share:.0%} of items (max {args.max_key_longest:.0%})")
    # Floor is low on purpose: vocabulary and numeric banks (ASVAB, HESI) legitimately
    # run short. The floor only catches a degenerate bank, not a terse one.
    lo, hi = 12 * scale, known.get("max_avg", 42) * scale
    if not lo <= avg_opt <= hi:
        errs.append(f"average option length {avg_opt:.0f} chars (want {lo:.0f}-{hi:.0f})")
    max_over = known.get("max_over", 5)
    if over_110 > max_over:
        errs.append(f"{over_110} options over {soft_limit} chars (max {max_over})")
    if varies_key_only > 3:
        warns.append(f"'varies by state'/'house policy' only on the key in {varies_key_only} items (a tell)")

    # Answer patterns across the bank (tools/check_answer_patterns.py): a word
    # that marks the key, or one key reused word for word. Each item can be
    # right and the bank still be passable without the content (RBT, Nov 2026).
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "tools"))
    import check_answer_patterns as cap
    pat = cap.analyse(cap.load_items(args.bank))
    for t in pat["tells"]:
        errs.append(f'answer pattern: "{t["term"]}" is in the key {t["key"]} of {t["n"]} times; picking it scores {t["rule"]} of {t["n"]} '
                    f'against {t["n"] / 4:g} by guessing ({", ".join(t["ids"][:5])}...)')
    for rep in pat["repeats"]:
        errs.append(f'answer pattern: the key "{rep["key"]}" is used {len(rep["ids"])} times in {rep["category"]} ({", ".join(rep["ids"])})')
    for run in pat["runs"]:
        errs.append(f'answer pattern: {len(run["ids"])} keys in a row share "{run["term"]}" ({", ".join(run["ids"])}); training shows them in this order')
    # Option families and stem echo (tools/check_option_reuse.py): four questions
    # sharing one option set, or a key that alone repeats the stem's words.
    import check_option_reuse as cor
    reuse = cor.analyse(cap.load_items(args.bank))
    if reuse["shared_pct"] >= cor.FAMILY_LIMIT:
        errs.append(f'{reuse["shared"]} questions share an exact option set with another question ({reuse["shared_pct"]:.0%}); '
                    f'write each question its own wrong options (e.g. {", ".join(next(iter(reuse["families"].values())))})')
    if reuse["echo_gain"] >= cor.ECHO_LIMIT:
        errs.append(f'stem echo: picking the option that alone repeats the stem\'s words is right {reuse["echo_hit"]} of {reuse["echo_fire"]} times, '
                    f'{reuse["echo_gain"]:.1f} marks per 50 over guessing (limit {cor.ECHO_LIMIT}); e.g. {", ".join(reuse["echoed"][:6])}')
    for t in pat["antiTells"][:5]:
        warns.append(f'"{t["term"]}" is almost never the key ({t["key"]} of {t["n"]}, chance {t["chance"]}): make it right sometimes')

    if known.get("official_pool"):
        # A public-domain official pool (NCVEC): its questions, options and keys are the
        # exam's own and may not be reworded, so length and answer-pattern findings are
        # reported, not failed. Schema, ids, keys and dashes still fail.
        style = re.compile(r"^(key >1\.2x|key is the longest|answer pattern:|stem echo:|\d+ questions share)")
        warns.extend(f"(official pool) {e}" for e in errs if style.match(e))
        errs = [e for e in errs if not style.match(e)]
    print(f"lang {args.lang}  len-scale {scale}  rows {len(rows)}  categories {dict(counts)}")
    print(f"letters {dict(letters)}  avg option {avg_opt:.0f} chars  key-longest {long_share:.0%}  key>1.2x {far_share:.0%}")
    for w in warns[:20]:
        print("warn:", w)
    if len(warns) > 20:
        print(f"... {len(warns) - 20} more warnings")
    for e in errs[:40]:
        print("FAIL:", e)
    if len(errs) > 40:
        print(f"... {len(errs) - 40} more")
    print("PASS" if not errs else f"FAIL ({len(errs)} errors)")
    return 0 if not errs else 1


if __name__ == "__main__":
    sys.exit(main())
