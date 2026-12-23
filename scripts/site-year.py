#!/usr/bin/env python3
"""Keep the marketing year of landing pages in lib/siteYear.ts.

Titles, headings and keywords show examYear(id), not a typed year.

  python3 scripts/site-year.py --check   # list typed years, exit 1 if any
  python3 scripts/site-year.py           # replace them

Only titles, <h1> and keywords are read. Editions, laws and dates in other
copy are facts and are left alone.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(ROOT)
CHECK = "--check" in sys.argv
YEAR = r"(?<![\d/-])20(?:2[6-9]|3\d)(?!\d|[-–/]\d)"
# Titles whose year is an edition, not the marketing year.
EDITION_TITLES = {"app/cii-if2-practice-test/page.tsx"}
# A keyword naming an edition keeps its year.
EDITION_WORD = re.compile(r"outline|syllabus|edition|handbook|manual|code|rules|task list|blueprint|pattern|changes|guide", re.I)

TITLE = re.compile(r'((?:const (?:\w*[tT]itle\w*|h1)\s*=|\btitle:(?:\s*\{\s*absolute:)?|"?h1"?:)\s*)"([^"\n]*)"')
KEYWORDS = re.compile(r'(keywords:\s*)"([^"\n]*)"')
H1 = re.compile(r"(<h1\b[^>]*>)(.*?)(</h1>)", re.S)
EXAM_ID = [re.compile(p) for p in (r'examLandingAlternates\("([\w-]+)"\)', r'<ExamFacts\s+examId="([\w-]+)"', r'examId="([\w-]+)"', r'shareImageUrl\("([\w-]+)"')]

SITE = open("lib/siteYear.ts", encoding="utf-8").read()
SITE_YEAR = re.search(r"SITE_YEAR = (\d{4})", SITE).group(1)
EXAM_YEARS = dict(re.findall(r'^  "?([\w-]+)"?: (\d{4}),', SITE, re.M))
found, problems, seen_years = [], [], {}


def keyword_years(text, repl, year):
    """Only the page's own year moves; "ahip 2027" on a 2026 page is another search."""
    own = re.compile(YEAR.replace(r"20(?:2[6-9]|3\d)", year))
    out = []
    for k in text.split(","):
        k = k if EDITION_WORD.search(k) else own.sub(repl, k)
        if k not in out:
            out.append(k)
    return ",".join(out)


def page(path):
    src = open(path, encoding="utf-8").read()
    out = src
    exam = next((m.group(1) for p in EXAM_ID if (m := p.search(src))), None)

    def note(text):
        for y in re.findall(YEAR, text):
            seen_years.setdefault(exam or path, set()).add(int(y))

    def quoted(m, fill):
        new = fill(m.group(2))
        if new == m.group(2):
            return m.group(0)
        note(m.group(2))
        return f"{m.group(1)}`{new}`" if "`" not in m.group(2) else m.group(0)

    if path not in EDITION_TITLES:
        out = TITLE.sub(lambda m: quoted(m, lambda t: re.sub(YEAR, "${YEAR}", t)), out)
    out = KEYWORDS.sub(lambda m: quoted(m, lambda t: keyword_years(t, "${YEAR}", EXAM_YEARS.get(exam or "", SITE_YEAR))), out)

    def heading(m):
        new = re.sub(YEAR, "{YEAR}", m.group(2))
        if new != m.group(2):
            note(m.group(2))
        return m.group(1) + new + m.group(3)

    if path not in EDITION_TITLES:
        out = H1.sub(heading, out)
    if out == src:
        return
    found.append(path)
    if CHECK:
        return
    if not re.search(r"^const YEAR = ", out, re.M):
        if not exam:
            problems.append(f"{path}: no exam id found, uses SITE_YEAR")
        imports = list(re.finditer(r"^(?:import\b[^;]*?;)[ \t]*\n", out, re.M))
        end = imports[-1].end()
        name = "examYear" if exam else "SITE_YEAR"
        value = f'examYear("{exam}")' if exam else "SITE_YEAR"
        out = f'{out[:end]}import {{ {name} }} from "@/lib/siteYear";\n\nconst YEAR = {value};\n{out[end:]}'
    open(path, "w", encoding="utf-8").write(out)


def landing(path):
    src = open(path, encoding="utf-8").read()
    exam = os.path.basename(path).split(".")[0]
    out = src
    for key in ("metaTitle", "h1", "keywords"):
        def swap(m):
            new = keyword_years(m.group(2), "{year}", EXAM_YEARS.get(exam, SITE_YEAR)) if key == "keywords" else re.sub(YEAR, "{year}", m.group(2))
            if new != m.group(2):
                for y in re.findall(YEAR, m.group(2)):
                    seen_years.setdefault(exam, set()).add(int(y))
            return m.group(1) + new + m.group(3)
        out = re.sub(rf'^(\s*"{key}":\s*")(.*)(",?)$', swap, out, count=1, flags=re.M)
    if out == src:
        return
    found.append(path)
    if not CHECK:
        json.loads(out)
        open(path, "w", encoding="utf-8").write(out)


for p in sorted(glob.glob("app/**/page.tsx", recursive=True)):
    if not p.startswith(("app/admin/", "app/api/")):
        page(p)
for p in sorted(glob.glob("lib/landings/*.json")):
    landing(p)

if CHECK:
    for p in found:
        print(p)
    if found:
        print(f"{len(found)} files type the year in a title, h1 or keywords: run python3 scripts/site-year.py")
    sys.exit(1 if found else 0)
print(f"{len(found)} files changed")
for p in problems:
    print("note", p)
other = {k: sorted(v) for k, v in seen_years.items() if v != {int(EXAM_YEARS.get(k, SITE_YEAR))}}
if other:
    print("These pages had a year examYear() does not give; add them to EXAM_YEARS or fix them:", other)
