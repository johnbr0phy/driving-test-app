"""Plain-language report for an English question bank against the rest of the site.

Prints two numbers for stems plus options, each with its site percentile:
  grade   Flesch-Kincaid grade, one stem or option counted as one sentence
  filler  abstract filler words per 100 words ("establish", "quantity",
          "representation", "arrangement", "whether"...), the words writers reach
          for when a cue or echo fix turns a plain option into a category label

A bank in the top 5% on both is flagged STILTED. The Google Cloud Generative AI
Leader bank (Nov 2026) was the worst of about 570 English banks on both before its
Dec 1 2026 rewrite. Technical exams run a high grade from their own terms, which
is fine; the filler rate is what separates them. This is a warning, not a CI
gate (it exits 1 on a STILTED bank so build scripts show it): the blocking readability check is the blind reviewer's `read` tag
(.claude/skills/exam-bank/references/plain-language.md).

Usage:
  python3 -I tools/check_plain_language.py data/x-questions.json [data/v2/y ...]
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import check_stem_length as csl  # noqa: E402

FILLER = re.compile(r"\b(" + "|".join("""
establish(?:es|ed|ing)? determin(?:e|es|ed|ing) represent(?:s|ed|ing|ation|ations)? arrangements?
components? mechanisms? characteristics? quantit(?:y|ies) constitut(?:e|es|ed|ing) designated specified
corresponding respective pertaining aspects? facilitat(?:e|es|ed|ing) utiliz(?:e|es|ed|ing|ation)
attributes? assessed distinct(?:ion|ly)? particular separately underlying inherent(?:ly)? instances?
governs? surrogate whether relationships? measured predefined preset applicable positioned pairing
""".split()) + r")\b", re.I)
WORD = re.compile(r"[A-Za-z][A-Za-z'-]*")
TOP = 0.95


def syllables(w):
    w = re.sub(r"[^a-z]", "", w.lower())
    n = len(re.findall(r"[aeiouy]+", w))
    if w.endswith("e") and n > 1 and not w.endswith("le"):
        n -= 1
    return max(1, n)


def units(path):
    """Stems and options as separate strings; [] for a bank that is not English."""
    files = glob.glob(os.path.join(path, "*.json")) if os.path.isdir(path) else [path]
    out = []
    for f in files:
        d = json.load(open(f))
        qs = d["questions"] if isinstance(d, dict) else d
        if not isinstance(qs, list):
            continue
        for q in qs:
            if not isinstance(q, dict):
                continue
            stem = q.get("question", q.get("stem"))
            if isinstance(stem, str):
                out.append(stem)
            for k in ("optionA", "optionB", "optionC", "optionD"):
                if isinstance(q.get(k), str):
                    out.append(q[k])
            for o in q.get("options") or q.get("choices") or []:
                o = o.get("text") if isinstance(o, dict) else o
                if isinstance(o, str):
                    out.append(o)
    text = " ".join(out)
    if not out or len(csl.NON_ENGLISH.findall(text)) > len(text) * 0.003:
        return []
    if re.search(r"[Ѐ-ӿ؀-ۿऀ-ॿ぀-ヿ一-鿿가-힯]", text):
        return []
    return out


def score(path):
    u = units(path)
    w = [x for s in u for x in WORD.findall(s)]
    if len(w) < 500:
        return None
    grade = 0.39 * len(w) / len(u) + 11.8 * sum(map(syllables, w)) / len(w) - 15.59
    filler = len(FILLER.findall(" ".join(u))) / len(w) * 100
    return grade, filler


def main(argv):
    if not argv:
        print(__doc__)
        return 2
    targets = {os.path.abspath(a.rstrip("/")) for a in argv}
    site = [s for p in csl.all_banks() if os.path.abspath(p) not in targets and (s := score(p))]
    grades = sorted(s[0] for s in site)
    fills = sorted(s[1] for s in site)
    g95, f95 = grades[int(TOP * len(grades))], fills[int(TOP * len(fills))]
    stilted = 0
    for a in argv:
        s = score(a)
        if not s:
            print(f"{a}: not an English bank or too small, skipped")
            continue
        gp = sum(1 for x in grades if x < s[0]) / len(grades) * 100
        fp = sum(1 for x in fills if x < s[1]) / len(fills) * 100
        flag = ("  STILTED: rewrite in plain words (.claude/skills/exam-bank/references/plain-language.md)"
                if s[0] > g95 and s[1] > f95 else "")
        stilted += bool(flag)
        print(f"{a}: grade {s[0]:.1f} (above {gp:.0f}% of banks), filler {s[1]:.2f} per 100 words "
              f"(above {fp:.0f}%; site median {fills[len(fills) // 2]:.2f}){flag}")
    return 1 if stilted else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
