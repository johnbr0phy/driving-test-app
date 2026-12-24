# Texas Manicurist written exam (accessed 2026-12-13)

This is the Texas row of `nailtech`. Its licensing and infection control counts follow the Texas PSI bulletin. The national bank follows NIC and the California PSI form uses different subjects and rules. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Texas Department of Licensing and Regulation (TDLR) | https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/ |
| Exam name | Texas Manicurist written exam | https://test-takers.psiexams.com/api/content/bulletin/713 |
| Questions | 66 total, with 60 scored and 6 unscored | https://test-takers.psiexams.com/api/content/bulletin/713 |
| Time | 90 minutes for the scored items and 10 additional minutes for the unscored items | https://test-takers.psiexams.com/api/content/bulletin/713 |
| Passing score | 70% correct on the written exam | https://test-takers.psiexams.com/api/content/bulletin/713 |
| Licensing and regulation | 12 of the 60 scored questions | https://test-takers.psiexams.com/api/content/bulletin/713 |
| Infection control | 20 of the 60 scored questions | https://test-takers.psiexams.com/api/content/bulletin/713 |

## Written exam outline

PSI bulletin 713, November 30, 2026, p. 14. Use the printed counts where the percentages are rounded. Omit the unscored items. The three short tests divide up the full form.

| Practice subject | Scored items |
|---|---|
| Licensing and Regulation | 12 |
| Infection Control | 20 |
| Nail Structure and Analysis | 3 |
| Manicures and Pedicures | 12 |
| Nail Enhancements and Products | 13 |

PSI specifies 25 Nail Care questions. The 12 and 13 split within that subject is for practice only.

## Sources and state mapping

The [item references](../../tools/nailtech/states/nailtech-tx/sources.md) document the original material. Of 60 practice questions, 35 use national sources with state-specific overrides and 25 are new. The [editable rows](../../tools/nailtech/states/tx.json) identify the source of each inherited item. Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Questions added from other state banks

`data/universal/nailtech-tx.json` lists 140 general questions of 39 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILTX-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
