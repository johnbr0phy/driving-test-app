# Texas Cosmetology Operator written exam (accessed 2026-12-13)

This is the Texas row of `cosmetology`. Its licensing and infection control counts follow the Texas PSI bulletin. The national bank follows NIC and the California PSI form uses different subjects and rules. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Texas Department of Licensing and Regulation (TDLR) | https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/ |
| Exam name | Texas Cosmetology Operator written exam | https://test-takers.psiexams.com/api/content/bulletin/703 |
| Questions | 110 total, with 100 scored and 10 unscored | https://test-takers.psiexams.com/api/content/bulletin/703 |
| Time | 120 minutes for the scored items and 10 additional minutes for the unscored items | https://test-takers.psiexams.com/api/content/bulletin/703 |
| Passing score | 70% correct on the written exam | https://test-takers.psiexams.com/api/content/bulletin/703 |
| Licensing and regulation | 20 of the 100 scored questions | https://test-takers.psiexams.com/api/content/bulletin/703 |
| Infection control | 28 of the 100 scored questions | https://test-takers.psiexams.com/api/content/bulletin/703 |

## Written exam outline

PSI bulletin 703, November 30, 2026, p. 14. Use the printed counts where the percentages are rounded. Omit the unscored items. The three short tests divide up the full form.

| Practice subject | Scored items |
|---|---|
| Licensing and Regulation | 20 |
| Infection Control | 28 |
| Hair and Scalp Care | 40 |
| Nail Care | 6 |
| Skin Care | 6 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-tx/sources.md) document the original material. Of 100 practice questions, 68 use national sources with state-specific overrides and 32 are new. The [editable rows](../../tools/cosmetology/states/tx.json) identify the source of each inherited item. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-tx.json` lists 100 general questions of 39 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOTX-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
