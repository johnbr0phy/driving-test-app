# Check the current sources for an exam

Do this before writing questions, including on a resumed build, and repeat it on the final
draft if any source, rule or sitting changed. A page can be updated today and still quote
an old rule. Save the result in the bank's `sources.md` so the next reader can reproduce it.

## Find what governs this sitting

1. Start at the exam owner's live exam directory. Identify the jurisdiction, exam code,
   language, candidate group and the version tested today. Open the linked outline and
   candidate bulletin. Check the owner's announcements, transition dates, corrections and
   retirement notices. Search for the code, edition and topic with terms such as
   "replaced", "amendment", "effective", "errata" and their local-language equivalents.
   Open the actual documents. Reopen anything inherited from an older draft.
2. For each topic that can change, check the controlling text and a separate official page
   that could reveal a change. Group facts governed by the same revision. Follow links to
   replacements and check dates in the text. An access date, search snippet, footer year or
   successful quote match alone cannot establish which version applies.
   - **Law and penalties.** Open the current consolidated provision for that jurisdiction,
     then check amendments, commencement orders and the regulator's current guidance.
     Compare thresholds, equality at the boundaries, exceptions, repeat periods and dates.
     A handbook alone cannot establish current law.
   - **Standards, guidance and products.** Check the issuing body's edition register,
     errata, release notes or deprecation notices. If the exam explicitly tests an earlier
     edition, verify the owner's adoption schedule and name the edition in affected items.
     Never present an old legal or safety rule as current advice.
3. If sources disagree, record both versions, which one controls and why. Use a future
   revision only after it takes effect. Record a known transition in `lib/examFreshness.json`
   and check it with `python3 -I tools/check_freshness.py`. If the conflict is unresolved
   or a relevant amendment cannot be read, omit the affected fact or defer the exam if
   coverage would suffer. Do not guess what a test might still score.
4. An independent source reader repeats the search from the official index. Check the
   edition and effective dates, every changing claim in the questions, options and
   explanations, and the landing and exam facts. Return omitted authorities or disputed
   answers for correction and repeat the affected reviews. Keep the keyless readers separate.

## Record the decision

State that the questions are original. List at least three official pages in the
bibliography with a title, URL, `fetched YYYY-MM-DD` and what each source supports. List the most useful change notices and controlling pages first for
source watch. Append one fenced `source-review` JSON array. Include an `exam` entry covering
scope and format, then a `law`, `standard`, `guidance` or `product` entry for each applicable
topic. A stable subject with no changing rules needs only the exam entry.

The following illustrative example uses fictional URLs and dates. Replace them with pages
you opened this run. Each URL must also appear in the bibliography outside the block.

All questions are original.

- [Class B outline](https://exam.example/class-b/current-outline), fetched 2026-03-04. Test coverage.
- [Candidate bulletins](https://exam.example/class-b/bulletins), fetched 2026-03-04. Current exam format.
- [Traffic Act](https://laws.example/traffic/current), fetched 2026-03-04. Section 12 penalties.
- [Commencement order](https://laws.example/traffic/commencement), fetched 2026-03-04. Amendment start date.
- [Driver handbook](https://exam.example/handbook), fetched 2026-03-04. Superseded penalty, excluded.

```source-review
[
  {
    "kind": "exam",
    "topic": "Class B driver knowledge test, scope and format",
    "authority": "https://exam.example/class-b/current-outline",
    "crossCheck": "https://exam.example/class-b/bulletins",
    "edition": "Class B outline, revision 4",
    "checked": "2026-03-04",
    "effective": "2025-10-01",
    "outcome": "confirmed",
    "finding": "The bulletin keeps revision 4 in use for this sitting and confirms the two sections."
  },
  {
    "kind": "law",
    "topic": "Class B roadside suspension, first occurrence",
    "authority": "https://laws.example/traffic/current",
    "crossCheck": "https://laws.example/traffic/commencement",
    "conflict": "https://exam.example/handbook",
    "edition": "Traffic Act, section 12 as amended",
    "checked": "2026-03-04",
    "effective": "2026-01-01",
    "outcome": "resolved",
    "finding": "The commencement order brought the seven-day period into force on January 1. The handbook still gives three days. Use seven."
  }
]
```

- `checked` is the date the builder verified both pages. `effective` is when the rule or
  edition began to apply. For non-legal material with no stated start date, use JSON
  `null` and explain the version evidence in `finding`. If known, add `until` as the
  first date the selected edition no longer applies. All dates use YYYY-MM-DD.
- `authority` and `crossCheck` must be different official pages. Two anchors in one
  document count as one page. Use `confirmed` for agreement. Use `resolved` only with
  the conflicting URL in `conflict` and the reason in `finding`. Record exclusions in prose.
- Run `python3 -I tools/check_sources.py <examId> --new` before drafting and before
  review. For a specific manifest use `python3 -I tools/check_sources.py --file path/to/sources.md --new`.
  Regenerate the source index with `python3 -I tools/build_exam_sources.py` after edits.

The new-bank checks inspect each review date (at most 30 days old), the edition dates,
URL references and conflict decisions in the exact file bound to the review. The date
limit allows time for a PR. It does not permit reusing a previous run's research.
A narrow check also flags English licence penalties missing a law entry. The source reader
is responsible for coverage in every language and for verifying what the documents say.
Existing evidence, difficulty and review requirements still apply.
