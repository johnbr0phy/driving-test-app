# Florida Cosmetology written practice (accessed 2026-12-13)

Each of the two written papers has its own timer and raw result. The combined practice form has no official equivalent. The official passing score is scaled. Topic counts follow the published percentages rounded to whole questions for each paper.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Florida Department of Business and Professional Regulation | https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf |
| Exam name | Florida Cosmetology | https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf |
| Questions | 65 Written Theory and 65 Written Clinical | https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf |
| Time | 90 minutes for each paper | https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf |
| Passing score | 75 on a scaled score for each paper | https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf |

## Written exam outline

[Exam outline, February 2026](https://www2.myfloridalicense.com/servop/testing/documents/cos_cib.pdf)

| Subject | Practice items |
|---|---|
| Safety and Sanitation | 22 |
| Client Services | 16 |
| Facials, Makeup and Hair Removal | 10 |
| Manicuring and Pedicuring | 10 |
| Professional Conduct and Florida Law | 7 |
| Hair Coloring and Lightening | 25 |
| Permanent Waving and Chemical Relaxing | 22 |
| Scalp and Hair Care | 3 |
| Hair Styling | 8 |
| Hair Cutting and Shaping | 7 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-fl/sources.md) document the source material. Of 130 practice questions, 51 use national sources with state-specific overrides and 79 are new. The [editable rows](../../tools/cosmetology/states/fl.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-fl.json` lists 70 general questions of 29 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOFL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
