# Missouri Real Estate Broker exam (accessed 2026-12-22)

This is the Missouri row of `realestatebroker`. The form follows the topic weights and
item counts of the PSI handbook for the national and Missouri parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Missouri Real Estate Commission | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Exam name | Missouri real estate broker exam, national and state parts | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Test company confirmed by the commission | PSI, with national and state broker parts | https://pr.mo.gov/realestate-examination-applying.asp |
| Questions | 165 scored: 90 national (100 points) and 75 Missouri (75 points) | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Two-point questions | Some national broker questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Unscored questions | 5 to 10 experimental questions | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Time | 270 minutes: 150 national and 120 Missouri | https://test-takers.psiexams.com/api/content/bulletin/6274 |
| Passing score | 75% on each part, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/6274 |

## Exam outline

Handbook dated 7/18/2024. The national weights are percentages of 90 questions, rounded by
largest remainder. The three short tests divide up the full form. Two-point questions are
not modelled: every practice question counts once.

| Outline area | Topic | Official weight | Scored items |
|---|---|---|---:|
| National | Property ownership | 10% | 9 |
| National | Land use controls | 5% | 5 |
| National | Valuation | 8% | 7 |
| National | Financing | 9% | 8 |
| National | Contracts | 19% | 17 |
| National | Agency | 13% | 12 |
| National | Property disclosures | 7% | 6 |
| National | Property management | 5% | 5 |
| National | Transfer of title | 6% | 5 |
| National | Practice of real estate | 12% | 11 |
| National | Real estate calculations | 6% | 5 |
| Missouri | Licenses | 7 items | 7 |
| Missouri | Educational requirements | 2 items | 2 |
| Missouri | Business conduct and practices | 40 items | 40 |
| Missouri | Disciplinary proceedings | 8 items | 8 |
| Missouri | Listing, offer and closing contract forms and costs | 12 items | 12 |
| Missouri | Brokerage relationships | 6 items | 6 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-mo/sources.md)
give the source of each question. Of 165 practice questions, 16 use national questions
with Missouri overrides and 149 are new. The
[editable rows](../../tools/realestatebroker/states/mo.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.
