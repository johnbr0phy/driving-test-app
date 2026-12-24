# Pennsylvania Cosmetologist written practice (accessed 2026-12-13)

Use the 100 general questions to practice the published topic bands and 10 questions for Pennsylvania law. The 25 unscored questions are omitted. The scoring scale cannot be reproduced from a raw percentage.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania State Board of Cosmetology | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Exam name | Pennsylvania Cosmetologist | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf |
| Questions | 110 scored and 25 unscored, 135 in total | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Time | 135 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Passing score | 75 on a scaled score | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |

## Written exam outline

[Exam outline, November 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf)

| Subject | Practice items |
|---|---|
| Pennsylvania Law | 10 |
| Rules, Regulations and Safety | 28 |
| Trichology | 5 |
| Shampoo and Scalp Analysis | 4 |
| Styling | 5 |
| Haircutting | 9 |
| Haircolor and Lightening | 14 |
| Permanent Waving | 12 |
| Chemical Straightening and Relaxing | 12 |
| Esthetics | 5 |
| Nails | 6 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-pa/sources.md) document the source material. Of 110 practice questions, 72 use national sources with state-specific overrides and 38 are new. The [editable rows](../../tools/cosmetology/states/pa.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-pa.json` lists 90 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOPA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
