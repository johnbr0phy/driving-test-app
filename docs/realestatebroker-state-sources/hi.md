# Hawaii Real Estate Broker exam (accessed 2026-12-22)

This is the Hawaii row of `realestatebroker`. The form follows the topic counts of the PSI
candidate bulletin for the uniform and Hawaii parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Hawaii Real Estate Commission, at the Department of Commerce and Consumer Affairs | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Exam name | Hawaii real estate broker exam, uniform (general) and state parts | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Questions | 125 scored: 75 uniform (80 points) and 50 Hawaii (50 points) | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Two-point questions | Some uniform questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Unscored questions | 5 to 10 may be added, and their time counts | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Time | 240 minutes: 150 uniform and 90 Hawaii | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Passing score | 75% on each part | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Retakes | A failed part is retaken on its own; both must be passed within two years | https://cca.hawaii.gov/wp-content/uploads/2026/02/99-C.pdf |
| Fee | $61 | https://test-takers.psiexams.com/api/content/bulletin/1664 |
| Before the exam | A valid Experience Certificate for Real Estate Broker's Examination | https://test-takers.psiexams.com/api/content/bulletin/1664 |

## Exam outline

Bulletin effective 1/16/2026. It gives percentages for the uniform part, applied here to 75
questions. The three short tests divide up the full form. Two-point questions are not
modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 8 |
| National | Land use controls | 4 |
| National | Valuation | 6 |
| National | Financing | 7 |
| National | Contracts | 14 |
| National | Agency | 10 |
| National | Property disclosures | 5 |
| National | Property management | 4 |
| National | Transfer of title | 4 |
| National | Practice of real estate | 9 |
| National | Calculations | 4 |
| Hawaii | Ascertaining and disclosing material facts | 7 |
| Hawaii | Types of ownership | 3 |
| Hawaii | Property management | 5 |
| Hawaii | Land utilization | 3 |
| Hawaii | Title and conveyances | 6 |
| Hawaii | Contracts | 7 |
| Hawaii | Financing | 2 |
| Hawaii | Escrow process and closing statements | 4 |
| Hawaii | Professional practices and conduct | 13 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-hi/sources.md)
give the source of each question. Of 125 practice questions, 13 use national questions
with Hawaii overrides and 112 are new. The
[editable rows](../../tools/realestatebroker/states/hi.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-hi.json` lists 75 general questions of 18 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRHI-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
