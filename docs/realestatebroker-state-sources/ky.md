# Kentucky Real Estate Broker exam (accessed 2026-12-22)

This is the Kentucky row of `realestatebroker`. The form follows the outline of the PSI
candidate bulletin for the general and state portions of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Kentucky Real Estate Commission (KREC) | https://krec.ky.gov/newstatic_info.aspx?static_id=655 |
| Exam name | Kentucky real estate broker exam, general and state portions | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Questions | 125 scored: 75 general (80 points) and 50 state (50 points) | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Two-point questions | Some general questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Time | 240 minutes: 150 general and 90 state | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Passing score | At least 75% | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Failed portion | Retake only the failed portion; both must be passed within four months | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Fee | $100 for one or both portions | https://test-takers.psiexams.com/api/content/bulletin/2312 |
| Reciprocity | Reciprocity applicants take only the state portion | https://test-takers.psiexams.com/api/content/bulletin/2312 |

The bulletin's summary table prints 125 points for both portions together, which does
not match 80 plus 50. The per-portion figures are used here.

## Exam outline

Bulletin updated 10/1/2023, still served on 2026-12-22. The general counts round the
broker percentages of the outline to 75 questions. The state counts are printed in the
outline. The three short tests divide up the full form. Two-point questions are not
modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| General | Property ownership | 8 |
| General | Land use controls and regulations | 4 |
| General | Valuation and market analysis | 6 |
| General | Financing | 7 |
| General | Contracts | 14 |
| General | General principles of agency | 10 |
| General | Property disclosures | 5 |
| General | Leasing and property management | 4 |
| General | Transfer of title | 4 |
| General | Practice of real estate | 9 |
| General | Real estate calculations | 4 |
| Kentucky | Real Estate Commission | 7 |
| Kentucky | Requirements for a license | 8 |
| Kentucky | Brokerage activities and requirements | 18 |
| Kentucky | License law requirements for contracts | 6 |
| Kentucky | Disclosures and agency issues | 8 |
| Kentucky | Property management | 3 |

The Commission's October 15, 2026 minutes say the PSI questions have been updated
(https://krec.ky.gov/Documents/10.15.2026%20KREC%20Main%20Meeting%20Minutes%20-%20FINAL.pdf).
No new outline was found. The practice questions use the law in force on 2026-12-22.
Recheck the bulletin in 2027.

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-ky/sources.md) give the
source of each question. Of 125 practice questions, 24 use national questions with
Kentucky overrides and 101 are new. The [editable
rows](../../tools/realestatebroker/states/ky.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-ky.json` lists 75 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRKY-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
