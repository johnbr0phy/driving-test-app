# Pennsylvania Nail Technician (Manicurist) practice (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania State Board of Cosmetology | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Exam name | Nail Technician (Manicurist) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf |
| Questions | 60 scored and 15 unscored, 75 in total | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203916.pdf |
| Time | 105 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |
| Passing score | 75 on a scaled score | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf |

## Practice outline

The Pennsylvania theory and procedural skills exam has 60 scored and 15 unscored items. Practice omits the 15 unscored items. General topic counts fit the published ranges. This written exam does not test physical performance. The scaled pass mark does not establish a raw passing percentage.

The 50 general practice items cover safety (17), analysis (9), services (16) and enhancements (8). The remaining 10 cover Pennsylvania rules.

| Topic | Scored questions |
|---|---:|
| Pennsylvania Law | 10 |
| Salon Safety | 6 |
| Sanitation and Client Contact | 11 |
| Nail Structure and Analysis | 9 |
| Massage and Limb Anatomy | 7 |
| Manicures and Pedicures | 9 |
| Nail Enhancements | 8 |

Review the [item references](../../tools/nailtech/states/nailtech-pa/sources.md) and [editable rows](../../tools/nailtech/states/pa.json). Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Questions added from other state banks

`data/universal/nailtech-pa.json` lists 140 general questions of 39 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILPA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
