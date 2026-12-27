#!/usr/bin/env python3
"""Check an exam's sources.md before its bank ships (exam-bank skill, step 0).

    python3 -I tools/check_sources.py <examId> [--new] [--max-age 30]
    python3 -I tools/check_sources.py --file tools/.../sources.md --new

New builds also need the dated edition checks in docs/current-exam-sources.md.
The same review is checked against the bank's exact source list in CI.

Finds tools/**/<examId>/sources.md and fails when:
  - it is missing,
  - it does not say the questions are original,
  - it lists fewer than 3 distinct https source pages,
  - fewer than 2 of them are on hosts that are not prep, forum or question sites (one owner's
    site can supply several: the outline page, the handbook, the law),
  - it has no "fetched YYYY-MM-DD" / "checked YYYY-MM-DD" date, or the newest one is older
    than --max-age days (a new build must have read its sources recently).
Question and forum sites (Quizlet, Reddit, YouTube...) are listed as errors: they are never a
source. It cannot judge whether a host is the official one; that is the writer's job.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import pathlib
import re
import sys
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Never a source for a fact or a question.
BANNED = (
    "quizlet.com", "reddit.com", "youtube.com", "youtu.be", "brainly.", "chegg.com",
    "coursehero.com", "examtopics.com", "scribd.com", "facebook.com", "tiktok.com",
    "quora.com", "chatgpt.com", "chat.openai.com", "gemini.google.com", "claude.ai",
)
# Discovery only. New exams need official evidence even for format facts.
SECONDARY = (
    "wikipedia.org", "medium.com", "blog.", "testprep", "practice-test", "prep",
    "studyguide", "study.com", "uworld", "kaplan", "magoosh", "examcompass",
    "open-exam-prep.com", "testbook.com", "adda247.com", "gradeup", "jagranjosh",
)

URL_RE = re.compile(r"https://[^\s)>\]`\"']+")
DATE_RE = re.compile(r"(?:fetched|checked|read|accessed)[^0-9\n]{0,20}(\d{4}-\d{2}-\d{2}|\d{1,2} [A-Z][a-z]+ \d{4})", re.I)

REVIEW = re.compile(r"^```source-review[ \t]*\n(.*?)^```[ \t]*$", re.M | re.S)
FIELDS = {"kind", "topic", "authority", "crossCheck", "edition", "checked", "effective", "outcome", "finding"}
# A backstop for particularly easy-to-miss licence penalties. The independent
# reader checks the scope of *every* rule, including non-English material.
PENALTY = re.compile(
    r"\b(?:roadside suspension|licen[cs]e (?:suspension|revocation)|"
    r"licen[cs]e (?:is |will be |gets )?(?:suspended|revoked)|statutory penalt(?:y|ies))\b", re.I)


def _unique(pairs):
    if len(dict(pairs)) != len(pairs):
        raise ValueError("duplicate source-review field")
    return dict(pairs)


def _day(value, field):
    if isinstance(value, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        try:
            return dt.date.fromisoformat(value)
        except ValueError:
            pass
    raise ValueError(f"{field} must be a valid YYYY-MM-DD date")


def _page(url, listed):
    if not isinstance(url, str) or url not in listed:
        raise ValueError(f"list the source in sources.md outside the review: {url!r}")
    parsed = urlparse(url)
    host = parsed.hostname or ""
    if (parsed.scheme != "https" or not host or parsed.username is not None or
            parsed.port not in (443, None) or any(b in host for b in BANNED + SECONDARY)):
        raise ValueError(f"expected an official HTTPS source: {url}")
    # A second anchor on the same document is not a check for a replacement.
    return host.removeprefix("www."), parsed.path.rstrip("/"), parsed.params, parsed.query


def require_current(text: str, *, rows=None, today=None, max_age=30) -> None:
    """Validate the record of the research. Only a reader can verify its findings."""
    today = today or dt.datetime.now(dt.timezone.utc).date()
    match = REVIEW.search(text)
    if not match or text.count("```source-review") != 1:
        raise ValueError("expected one source-review block (see docs/current-exam-sources.md)")
    entries = json.loads(match.group(1), object_pairs_hook=_unique)
    if not isinstance(entries, list) or not entries:
        raise ValueError("source-review must be a nonempty JSON array")
    listed = {u.rstrip(".,;:") for u in URL_RE.findall(REVIEW.sub("", text))}
    kinds = set()
    for number, entry in enumerate(entries, 1):
        if not isinstance(entry, dict) or not FIELDS <= entry.keys() <= FIELDS | {"until", "conflict"}:
            raise ValueError(f"source-review row {number}: expected {', '.join(sorted(FIELDS))}"
                             " and optionally until or conflict")
        for field in FIELDS - {"effective"}:
            if not isinstance(entry[field], str) or not entry[field].strip():
                raise ValueError(f"source-review row {number}: missing {field}")
        topic = entry["topic"]
        kind = entry["kind"]
        if kind not in {"exam", "law", "standard", "guidance", "product"}:
            raise ValueError(f"{topic}: unknown kind {kind!r}")
        kinds.add(kind)
        authority = _page(entry["authority"], listed)
        if authority == _page(entry["crossCheck"], listed):
            raise ValueError(f"{topic}: check a distinct official page for changes")
        checked = _day(entry["checked"], f"{topic}: checked")
        if not 0 <= (today - checked).days <= max_age:
            raise ValueError(f"{topic}: checked date {checked} is in the future or older than {max_age} days")
        if kind == "law" or entry["effective"] is not None:
            if _day(entry["effective"], f"{topic}: effective") > checked:
                raise ValueError(f"{topic}: edition was not in force when checked")
        if "until" in entry and _day(entry["until"], f"{topic}: until") <= today:
            raise ValueError(f"{topic}: edition has expired, recheck the replacement")
        if entry["outcome"] == "resolved":
            if "conflict" not in entry or _page(entry["conflict"], listed) == authority:
                raise ValueError(f"{topic}: identify the conflicting source and explain the resolution")
        elif entry["outcome"] != "confirmed" or "conflict" in entry:
            raise ValueError(f"{topic}: resolve the conflict or omit the disputed material")
    if "exam" not in kinds:
        raise ValueError("source-review needs the current exam outline and format check")
    if rows and "law" not in kinds:
        for qid, row in rows.items():
            if any(PENALTY.search(str(row.get(k, ""))) for k in ("stem", "question", "explanation")):
                raise ValueError(f"{qid}: verify the penalty against the law in force and add a law review")


def find(exam_id: str) -> pathlib.Path | None:
    hits = sorted((ROOT / "tools").glob(f"**/{exam_id}/sources.md"))
    return hits[0] if hits else None


def main() -> int:
    ap = argparse.ArgumentParser()
    target = ap.add_mutually_exclusive_group(required=True)
    target.add_argument("exam_id", nargs="?")
    target.add_argument("--file", type=pathlib.Path, help="exact path to sources.md")
    ap.add_argument("--new", action="store_true", help="require current editions and change checks")
    ap.add_argument("--max-age", type=int, default=30, help="maximum days since the latest fetch and each required review")
    a = ap.parse_args()

    path = a.file or find(a.exam_id)
    if not path:
        print(f"ERROR no tools/**/{a.exam_id}/sources.md")
        return 1
    if not path.is_file() or path.name != "sources.md":
        print(f"ERROR expected a sources.md file: {path}")
        return 1
    text = path.read_text(encoding="utf-8")
    errors, warnings = [], []
    if a.new:
        try:
            require_current(text, max_age=a.max_age)
        except ValueError as exc:
            errors.append(f"source-review: {exc}")
        text = REVIEW.sub("", text)

    if not re.search(r"\boriginal\b", text, re.I):
        errors.append('does not say the questions are original ("All N questions are original...")')

    urls: dict[str, str] = {}  # url -> host
    for url in URL_RE.findall(text):
        url = url.rstrip(".,;:")
        urls.setdefault(url, urlparse(url).netloc.lower().removeprefix("www."))

    def kind(host: str) -> str:
        if any(b in host for b in BANNED):
            return "banned"
        if any(x in host for x in SECONDARY):
            return "secondary"
        return "primary"

    by_kind: dict[str, list[str]] = {"banned": [], "secondary": [], "primary": []}
    for url, host in urls.items():
        by_kind[kind(host)].append(url)
    banned_hosts = sorted({urls[u] for u in by_kind["banned"]})
    secondary_hosts = sorted({urls[u] for u in by_kind["secondary"]})
    primary = by_kind["primary"]

    for h in banned_hosts:
        errors.append(f"{h} is a question or forum site, never a source: remove it")
    usable = len(primary) + len(by_kind["secondary"])
    if usable < 3:
        errors.append(f"only {usable} source pages; read at least 3")
    if len(primary) < 2:
        errors.append(f"only {len(primary)} primary source pages; fetch the exam owner's outline "
                      "or handbook and the primary law or standard")
    if secondary_hosts:
        warnings.append(f"prep or secondary hosts {', '.join(secondary_hosts)}: use for discovery only, verify facts with the owner")

    dates = []
    for d in DATE_RE.findall(text):
        for fmt in ("%Y-%m-%d", "%d %B %Y"):
            try:
                dates.append(dt.datetime.strptime(d, fmt).date())
                break
            except ValueError:
                pass
    if not dates:
        errors.append('no "fetched YYYY-MM-DD" dates: record when each source was read')
    else:
        age = (dt.datetime.now(dt.timezone.utc).date() - max(dates)).days
        if age < 0:
            errors.append(f"future fetched date: {max(dates)}")
        elif age > a.max_age:
            errors.append(f"newest fetched date is {max(dates)} ({age} days old); re-read the sources")

    label = path.relative_to(ROOT) if path.is_relative_to(ROOT) else path
    print(f"{label}: {len(primary)} primary pages, {len(by_kind['secondary'])} secondary, {len(dates)} dated reads")
    for w in warnings:
        print(f"WARN  {w}")
    for e in errors:
        print(f"ERROR {e}")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
