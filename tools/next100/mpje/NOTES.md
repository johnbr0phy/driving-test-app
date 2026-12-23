# Pharmacy law (MPJE): where this stands, 2026-12-22

## Done
- Main test `mpje`: 200 questions, all reads clean, 200/200 sources verified, wired on this branch
  (commits 5c7b8b4c3 and e74999b99).

## Not started
- The state family setup and every state version. No state has research, questions or a saved core.
  Builds stopped to save credits.

## Before the main test can merge
- Merge main. It conflicts in `lib/examBankSizes.json`, `lib/exams.ts`, `lib/landingDates.json` and
  `tools/queue/reviews.json`. Then rerun `scripts/automerge-checks.sh`.
- `EXAMS=mpje npm run verify:exams` has not been run.
- Nine or so questions cite USP addendum PDFs on doh.wa.gov, which take from under a second to over
  a minute to load (the checker allows 45 seconds). If the evidence check blocks on them, run it
  again. A steadier official copy would be better, followed by a fresh source read of those questions.

## Which states are worth building (checked 2026-12-22)
All state exams move to the new MPJE Content Outline (30/30/20/20) on March 1, 2027.
- Worth building, in order: TX (the board says it is not joining the Uniform MPJE), NY, PA, GA, NJ.
  None is on NABP's Uniform MPJE list. Check again before building:
  - PA: a pending rule change would let the board adopt the uniform exam later.
  - NJ: the board pages could not be read.
- Moved to the Uniform MPJE only: FL, NC, OH (also AZ, IA, MT, RI, VA, WV; WA after December 29, 2026).
- IL: a law signed June 1, 2026 replaces the exam with a law program; the MPJE is accepted for now.
- MI and IN have no law exam. CA, AR and NV use their own.
- CO, KS, MD and NE still offer their own exam beside the uniform one.

## Family setup, when builds resume
Copy commit 3cd835a79 (real estate broker) and 6cb2efdc5 (its training parts registration).
