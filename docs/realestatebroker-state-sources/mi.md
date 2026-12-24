# Michigan Real Estate Broker exam (accessed 2026-12-22)

This is the Michigan row of `realestatebroker`. The form follows the national
percentages and the Michigan item counts of the PSI candidate bulletin for the broker
exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Michigan Department of Licensing and Regulatory Affairs, with the Board of Real Estate Brokers and Salespersons | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Exam name | Michigan real estate broker exam | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Questions | 115 scored, worth 120 points | https://test-takers.psiexams.com/api/content/bulletin/837 |
| National and Michigan questions | 40 Michigan (sum of the printed item counts); 75 national is worked out from the total | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Unscored questions | 1 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Time | 210 minutes | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Passing score | 90 of 120 points (75%) | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Fee | $79 | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Before the test | Broker candidates do not apply to the state before testing | https://test-takers.psiexams.com/api/content/bulletin/837 |
| Experience | The equivalent of 3 years of full-time real estate experience | https://www.legislature.mi.gov/documents/mcl/pdf/mcl-299-1980-25.pdf |
| Education | 90 clock hours, at least 9 on civil rights and fair housing law | https://www.legislature.mi.gov/documents/mcl/pdf/mcl-299-1980-25.pdf |

## Exam outline

Bulletin updated 7/6/2026. It marks the real estate license law as recently updated, so
questions use the text complete through PA 114 of 2026. The three short tests divide up
the full form. Two-point questions and unscored questions are not modelled: every
practice question counts once.

| Outline area | Topic | Official weight | Questions |
|---|---|---:|---:|
| National | Property ownership | 10% | 8 |
| National | Land use controls and regulations | 5% | 4 |
| National | Valuation and market analysis | 8% | 6 |
| National | Financing | 9% | 7 |
| National | Contracts | 19% | 14 |
| National | Agency | 13% | 10 |
| National | Property disclosures | 7% | 5 |
| National | Property management | 5% | 4 |
| National | Transfer of title | 6% | 4 |
| National | Practice of real estate | 12% | 9 |
| National | Real estate calculations | 6% | 4 |
| Michigan | Duties and powers of the Department and Board | 3 items | 3 |
| Michigan | Licensing requirements | 4 items | 4 |
| Michigan | Statutory requirements governing the activities of licensees | 15 items | 15 |
| Michigan | Contractual relationships | 5 items | 5 |
| Michigan | Additional state topics | 13 items | 13 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-mi/sources.md) give the
source of each question. Of 115 practice questions, 22 use national questions with
Michigan overrides and 93 are new. The [editable
rows](../../tools/realestatebroker/states/mi.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-mi.json` lists 85 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRMI-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
