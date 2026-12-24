# Pennsylvania Barber theory exam (accessed 2026-12-22)

This is the Pennsylvania row of `barber`. It follows the May 2026 Pearson VUE outline for the 100 general questions and adds the 10 scored state questions. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania State Board of Barber Examiners | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |
| Exam name | Pennsylvania Barber theory exam | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |
| Questions | 110 scored: 100 general and 10 state. The handbook chart adds 20 unscored questions for 130 in total | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |
| Time | 2 hours 15 minutes: 120 minutes general and 15 minutes state | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |
| Passing score | 75 on a scaled score from 0 to 100, which is neither the number nor the percentage correct | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |
| Languages | English and Spanish | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133900.pdf |

The May 2026 handbook (#133900) lists 110 scored questions in its exam chart and splits them 100 general and 10 state in its theory exam table. The outline (#133901, May 2026) describes only the general part: 100 scored items. The two agree on the scored total. The unscored count differs by page: the exam chart says 20 in all, the theory exam table says 20 general and 5 state, and the outline says 15. Unscored questions are omitted here, so this does not affect the practice form. No replacement notice was posted on the [Pearson VUE Pennsylvania page](https://www.pearsonvue.com/us/en/pa/cosmetology.html) on 2026-12-22.

## Written exam outline

[Exam outline, May 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/133901.pdf). The outline gives ranges, so each count below falls inside its range of the 100 general questions.

| Subject | Official range | Practice items |
|---|---|---|
| Pennsylvania law | State portion | 10 |
| Rules, regulations and safety | 25% to 30% | 28 |
| Hair and scalp structure and care | 5% to 10% | 8 |
| Shaving and beard design | 6% to 10% | 8 |
| Hair cutting and styling | 25% to 30% | 28 |
| Chemical services | 20% to 25% | 22 |
| Skin care | 4% to 8% | 6 |

Pearson VUE refers state content to the board's regulations (49 Pa. Code Chapter 3), the Barbers' License Law (Act 589 of 1931) and Act 48 of 1993. The outline publishes no topic counts inside the 10 state questions.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-pa/sources.md) document the source material. Of 110 practice questions, 25 use national sources with state-specific overrides and 85 are new. The [editable rows](../../tools/barber/states/pa.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-pa.json` lists 90 general questions of 31 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERPA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
