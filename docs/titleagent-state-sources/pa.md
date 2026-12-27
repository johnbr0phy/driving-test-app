# Pennsylvania Title Insurance Agent exam (accessed 2026-12-22)

This is the Pennsylvania row of `titleagent`. The form follows the section weights of
the PSI content outline for Series 16-10.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania Insurance Department | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Exam name | Pennsylvania Producer's Examination for Title Insurance, Series 16-10 (Title Insurance Agent in the bulletin) | https://proctor2.psionline.com/media/programs/PAINS/16-10xx.pdf |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Questions | 60, plus a small number of unscored questions that may appear | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Time | 80 minutes | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Passing score | 70% | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Fee | $45 | https://test-takers.psiexams.com/api/content/bulletin/7282 |
| Nonresidents | Nonresident title agent applicants must pass this exam too | https://test-takers.psiexams.com/api/content/bulletin/7282 |

## Exam outline

Bulletin effective 12/3/2026. The outline gives a percentage per section and no item
counts. The counts below are those percentages of 60 items, rounded to a whole form.
Sections 5.0 (12.6) and 6.0 (18.6) tie for the last item, and it went to section 5.0.
The three short tests divide up the whole bank.

| Outline section | Weight | Practice items |
|---|---:|---:|
| 1.0 Insurance Regulation | 12% | 7 |
| 2.0 General Insurance Concepts | 3% | 2 |
| 3.0 Real Property | 10% | 6 |
| 4.0 Title Insurance | 23% | 14 |
| 5.0 Title Exceptions and Procedures for Clearing Title | 21% | 13 |
| 6.0 Real Estate Transactions | 31% | 18 |

25 items rest on Pennsylvania law. The outline gives statute numbers in section 1.0 and
for the escrow duties of section 6.0. The other Pennsylvania items apply state law to
topics the outline names without a statute, such as judgments, mechanic's liens,
acknowledgments and recording.

## Sources and state mapping

The [item references](../../tools/titleagent/states/titleagent-pa/sources.md) give the
source of each question. Of 60 practice questions, 18 use national questions with
Pennsylvania overrides and 42 are new. The [editable
rows](../../tools/titleagent/states/pa.json) identify the source of each inherited item.
Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## The bank behind the form

The full-length exam is the 60 questions above. The bank adds 90 general questions (ids `TIAPA-X...`), and
50 more are listed by ID in `data/universal/titleagent-pa.json` (2 from other title agent states, 48 from the real estate broker
states), so it holds 200. The copied ones come from the national bank, or are general questions first written for another state's title agent
bank. All of them feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.
