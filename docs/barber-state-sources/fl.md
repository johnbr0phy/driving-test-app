# Florida Barber written practice (accessed 2026-12-13)

The full barber licence has a different examination from the restricted licence. This practice covers the full barber examination.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Florida Department of Business and Professional Regulation | https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf |
| Exam name | Florida Barber | https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf |
| Questions | 100 multiple choice questions | https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf |
| Time | 180 minutes | https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf |
| Passing score | 70% correct | https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf |

## Written exam outline

[Exam outline, August 2024](https://www2.myfloridalicense.com/servop/testing/documents/barb_cib.pdf)

| Subject | Practice items |
|---|---|
| Safety, sanitation and sterilization | 30 |
| Florida barber laws and rules | 25 |
| Haircutting and hairstyling | 15 |
| Chemical procedures | 10 |
| Hair structure and chemistry | 10 |
| Shaving, beards and mustaches | 5 |
| Shampooing | 5 |

## Sources and state mapping

The [item references](../../tools/barber/states/barber-fl/sources.md) document the source material. Of 100 practice questions, 55 use national sources with state-specific overrides and 45 are new. The [editable rows](../../tools/barber/states/fl.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-fl.json` lists 100 general questions of 31 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERFL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
