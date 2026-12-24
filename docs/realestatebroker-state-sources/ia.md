# Iowa Real Estate Broker exam (accessed 2026-12-22)

This is the Iowa row of `realestatebroker`. The form follows the topic counts of the PSI
candidate bulletin for the national and Iowa parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Iowa Real Estate Commission, in the Department of Inspections, Appeals, and Licensing | https://www.legis.iowa.gov/docs/code/543B.pdf |
| Exam name | Iowa real estate broker exam, national and state parts | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Questions | 115 scored: 75 national (80 points) and 40 Iowa (40 points) | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Unscored questions | 5 to 10 | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Time | 180 minutes: 120 national and 60 Iowa | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Passing score | 60 of 80 national points and 30 of 40 Iowa, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/608 |
| Fee | $95 | https://test-takers.psiexams.com/api/content/bulletin/608 |

## Exam outline

Bulletin effective 12/8/2025. The national outline is given in percentages, applied here to
75 questions. The three short tests divide up the full form. Two-point questions are not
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
| National | Real estate calculations | 4 |
| Iowa | Licensing requirements | 2 |
| Iowa | License maintenance | 4 |
| Iowa | Real estate education | 2 |
| Iowa | Disciplinary actions | 4 |
| Iowa | Trust accounts | 4 |
| Iowa | Property management | 3 |
| Iowa | Contracts | 5 |
| Iowa | Agency | 4 |
| Iowa | Property disclosure requirements | 3 |
| Iowa | Iowa Civil Rights Act of 1965 | 1 |
| Iowa | Unlicensed assistants | 2 |
| Iowa | Broker responsibilities | 6 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-ia/sources.md)
give the source of each question. Of 115 practice questions, 10 use national questions
with Iowa overrides and 105 are new. The
[editable rows](../../tools/realestatebroker/states/ia.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

The commission's rules moved from agency 193E to agency 481 on June 10, 2026. Recheck the
bulletin when PSI updates its rule numbers.

## Questions added from sibling state banks

`data/universal/realestatebroker-ia.json` lists 85 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRIA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
