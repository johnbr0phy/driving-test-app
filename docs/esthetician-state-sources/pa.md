# Pennsylvania Esthetician written practice (accessed 2026-12-13)

Use the 75 general questions to practice the published topic bands and 10 questions for Pennsylvania law. The 15 unscored questions are omitted. The scoring scale cannot be reproduced from a raw percentage.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania State Board of Cosmetology | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Exam name | Pennsylvania Esthetician | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf |
| Questions | 85 scored and 15 unscored, 100 in total | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Time | 105 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Passing score | 75 on a scaled score | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |

## Written exam outline

[Exam outline, November 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf)

| Subject | Practice items |
|---|---|
| Pennsylvania Law | 10 |
| Salon Safety | 11 |
| Sanitation and Client Contact | 12 |
| Esthetic Science and Skin Analysis | 12 |
| Facials | 15 |
| Electricity and Electrotherapy | 5 |
| Hair Removal | 12 |
| Makeup | 8 |

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-pa/sources.md) document the source material. Of 85 practice questions, 40 use national sources with state-specific overrides and 45 are new. The [editable rows](../../tools/esthetician/states/pa.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

## Questions added from other state banks

`data/universal/esthetician-pa.json` lists 115 general questions of 34 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 85 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHPA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
