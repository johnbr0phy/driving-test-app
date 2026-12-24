# Minnesota Real Estate Broker exam (accessed 2026-12-22)

This is the Minnesota row of `realestatebroker`. The form follows the PSI candidate
bulletin for the general and state parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Minnesota Department of Commerce | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Exam name | Minnesota real estate broker exam, general and state parts | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Questions | 135 scored: 75 general (80 points) and 60 Minnesota (60 points) | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Unscored questions | 5 to 10 | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Two-point questions | Some general questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Time | 4 hours: 2.5 general and 1.5 Minnesota | https://test-takers.psiexams.com/api/content/bulletin/10954 |
| Passing score | 75% on each part, which is 60 of 80 general points and 45 of 60 Minnesota | https://www.revisor.mn.gov/statutes/cite/82.59/pdf |
| Fee | $45 for one part, $68 for both | https://test-takers.psiexams.com/api/content/bulletin/10954 |

## Exam outline

The bulletin prints no revision date; the PDF was generated 2026-11-17. General counts
apply the broker weights to 75 questions. The three short tests divide up the full form.
Two-point questions are not modelled: every practice question counts once.

Count gap: The bulletin's exam table says 60 state items, but the four counts printed in
its state outline (25, 10, 9 and 6) add up to 50. The salesperson counts have the same
gap: 40 against 50. The bulletin does not explain it. This form uses 60 and scales the
four areas in proportion, to 30, 12, 11 and 7.

| Outline area | Topic | Printed | Items on this form |
|---|---|---:|---:|
| General | Property ownership | 10% | 8 |
| General | Land use controls | 5% | 4 |
| General | Valuation | 8% | 6 |
| General | Financing | 9% | 7 |
| General | Contracts | 19% | 14 |
| General | Agency | 13% | 10 |
| General | Property disclosures | 7% | 5 |
| General | Property management | 5% | 4 |
| General | Transfer of title | 6% | 4 |
| General | Practice of real estate | 12% | 9 |
| General | Real estate calculations | 6% | 4 |
| Minnesota | Real Estate Brokerage License Law | 25 | 30 |
| Minnesota | Interests in Real Property | 10 | 12 |
| Minnesota | Conveyance Procedures and Protection of Parties | 9 | 11 |
| Minnesota | Financial Instruments: Obligations, Rights, Remedies | 6 | 7 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-mn/sources.md) give the
source of each question. Of 135 practice questions, 21 use national questions with
Minnesota overrides and 114 are new. The [editable
rows](../../tools/realestatebroker/states/mn.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

Recheck the PSI bulletin for a corrected state count, and the common interest community
law (chapter 515B), which changes in part on January 1, 2027. The cited passages do not
change.

## Questions added from sibling state banks

`data/universal/realestatebroker-mn.json` lists 65 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 135 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRMN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
