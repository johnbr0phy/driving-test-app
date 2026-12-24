# Texas Esthetician written exam (accessed 2026-12-13)

This is the Texas row of `esthetician`. Its licensing and infection control counts follow the Texas PSI bulletin. The national bank follows NIC and the California PSI form uses different subjects and rules. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Texas Department of Licensing and Regulation (TDLR) | https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/ |
| Exam name | Texas Esthetician written exam | https://test-takers.psiexams.com/api/content/bulletin/715 |
| Questions | 82 total, with 75 scored and 7 unscored | https://test-takers.psiexams.com/api/content/bulletin/715 |
| Time | 105 minutes for the scored items and 10 additional minutes for the unscored items | https://test-takers.psiexams.com/api/content/bulletin/715 |
| Passing score | 70% correct on the written exam | https://test-takers.psiexams.com/api/content/bulletin/715 |
| Licensing and regulation | 15 of the 75 scored questions | https://test-takers.psiexams.com/api/content/bulletin/715 |
| Infection control | 19 of the 75 scored questions | https://test-takers.psiexams.com/api/content/bulletin/715 |

## Written exam outline

PSI bulletin 715, November 30, 2026, p. 14. Use the printed counts where the percentages are rounded. Omit the unscored items. The three short tests divide up the full form.

| Practice subject | Scored items |
|---|---|
| Licensing and Regulation | 15 |
| Infection Control | 19 |
| Skin Care | 12 |
| Facial Treatments | 21 |
| Hair Removal | 8 |

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-tx/sources.md) document the original material. Of 75 practice questions, 33 use national sources with state-specific overrides and 42 are new. The [editable rows](../../tools/esthetician/states/tx.json) identify the source of each inherited item. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

## Questions added from other state banks

`data/universal/esthetician-tx.json` lists 125 general questions of 34 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHTX-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
