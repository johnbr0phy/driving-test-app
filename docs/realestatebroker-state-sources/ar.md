# Arkansas Real Estate Broker exam (accessed 2026-12-22)

This is the Arkansas row of `realestatebroker`. Arkansas gives one unified broker exam,
with no separate general and state parts. It does not use the Pearson VUE national broker
outline.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Arkansas Real Estate Commission (AREC), Department of Labor and Licensing | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090400.pdf |
| Exam name | Arkansas Unified Real Estate Broker Examination | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090402.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/ar/realestate.html |
| Questions | 120 scored and 10 unscored, not marked | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090402.pdf |
| Time | Not published for this exam; the handbook gives two to four hours for its exams | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090400.pdf |
| Passing score | Scaled score of 70, not a percentage of correct answers | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090400.pdf |
| Fee | $75 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090400.pdf |

## Exam outline

Content outlines #090402, 06/2026; broker outline effective December 1, 2025. The outline
gives percentages, rounded here to whole questions. The three short tests divide up the
full form.

| Area | Topic | Weight | Items |
|---|---|---:|---:|
| I | Duties and authority of the Real Estate Commission | 4% | 5 |
| II | Arkansas statutory requirements governing licensure | 10% | 12 |
| III | Other Arkansas statutory requirements | 6% | 7 |
| IV | Federal laws governing real estate activities | 10% | 12 |
| V | Broker operations and responsibilities | 18% | 22 |
| VI | Client and customer relationships and agency disclosures | 12% | 14 |
| VII | Real property characteristics, legal descriptions, condition and inspection | 10% | 12 |
| VIII | Property valuation and the appraisal process | 5% | 6 |
| IX | Contracts, financing and settlement | 15% | 18 |
| X | Property management | 10% | 12 |

## Law in force

The Commission's rules changed on September 20, 2026 (Ark. R. 2026-124). The bank uses the
amended text in the Code of Arkansas Rules, 17 CAR Part 220, not the April 2024 booklet
still posted by the Commission.

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-ar/sources.md)
give the source of each question. Of 120 practice questions, 16 use national questions
with Arkansas overrides and 104 are new. The
[editable rows](../../tools/realestatebroker/states/ar.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-ar.json` lists 80 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 120 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRAR-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
