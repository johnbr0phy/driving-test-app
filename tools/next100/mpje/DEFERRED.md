# mpje: deferred (2026-12-22)

## Why

The evidence step failed (`review.py record` exited 1). Nine questions are blocked because a
source on doh.wa.gov could not be verified (the source exceeds the size or time limit):
MPJE-PRA-005, 019, 020, 024, 025, 026, 027 and 028 (citation 1) and MPJE-PRA-023 (citation 2).
The bank is not wired.

## What the next run does first

- For those nine questions, fix the doh.wa.gov citations: cite an official page that states the same
  rule and can be fetched within the limits, or change or replace a question whose rule no such
  page states. A changed question goes back through the source check and the reviews.
- Then run the record step again and confirm it exits 0 before any wiring.
- Stems were trimmed (median 18, limit 20). Run
  `python3 -I tools/check_stem_length.py data/mpje-questions.json` again after any change.
