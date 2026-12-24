# Virginia Real Estate Broker exam (accessed 2026-12-22)

This is the Virginia row of `realestatebroker`. The form follows the topic counts of the
PSI candidate bulletin for the national and Virginia parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Real Estate Board, at the Department of Professional and Occupational Regulation (DPOR) | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Exam name | Virginia real estate broker exam, national and state parts | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Questions | 125 scored: 75 national (80 points) and 50 Virginia (50 points) | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Time | 160 minutes: 105 national and 55 Virginia | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Passing score | 60 of 80 national points and 38 of 50 Virginia, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Fee | $60 | https://test-takers.psiexams.com/api/content/bulletin/466 |
| Reciprocity | Reciprocity applicants take only the Virginia part | https://test-takers.psiexams.com/api/content/bulletin/466 |

## Exam outline

Bulletin last revised 2/18/2026. The three short tests divide up the full form. Two-point
questions are not modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 8 |
| National | Land use controls and regulations | 4 |
| National | Valuation and market analysis | 6 |
| National | Financing | 7 |
| National | Contracts | 14 |
| National | General principles of agency | 10 |
| National | Property disclosures | 5 |
| National | Leasing and property management | 4 |
| National | Transfer of title | 4 |
| National | Practice of real estate | 9 |
| National | Real estate calculations | 4 |
| Virginia | Licensing | 13 |
| Virginia | Escrow accounts | 7 |
| Virginia | Disclosure requirements | 7 |
| Virginia | Agency | 12 |
| Virginia | Fair housing | 6 |
| Virginia | Specific acts | 5 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-va/sources.md)
give the source of each question. Of 125 practice questions, 22 use national questions
with Virginia overrides and 103 are new. The
[editable rows](../../tools/realestatebroker/states/va.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-va.json` lists 75 general questions of 18 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRVA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
