# Ohio Real Estate Broker exam (accessed 2026-12-22)

This is the Ohio row of `realestatebroker`. The form follows the topic weights of the
PSI candidate bulletin for the national part and its item counts for the Ohio part of
the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Ohio Department of Commerce, Division of Real Estate and Professional Licensing | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Exam name | Ohio real estate broker exam, national and state parts | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Questions | 115 scored: 75 national (80 points) and 40 Ohio (40 points) | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Time | 180 minutes: 120 national and 60 Ohio | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Passing score | 75% on each part | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Sitting | Both parts are taken in the same session, unless one was already passed | https://test-takers.psiexams.com/api/content/bulletin/1002 |
| Fee | $66 for both parts, $46 national only, $43 Ohio only | https://test-takers.psiexams.com/api/content/bulletin/1002 |

## Exam outline

Bulletin dated 7/1/2026. National counts are the published percentages applied to 75
questions. The three short tests divide up the full form. Two-point questions are not
modelled: every practice question counts once.

| Outline area | Topic | Items |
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
| National | Real estate calculations | 4 |
| Ohio | State governance | 4 |
| Ohio | Licensing requirements | 6 |
| Ohio | License law and rules | 16 |
| Ohio | Brokerage relationships | 14 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-oh/sources.md) give the
source of each question. Of 115 practice questions, 5 use national questions with Ohio
overrides and 110 are new. The [editable
rows](../../tools/realestatebroker/states/oh.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-oh.json` lists 85 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBROH-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
