# Texas Class A Barber written exam (accessed 2026-12-13)

This is the Texas row of `barber`. Its licensing and infection control counts follow the Texas PSI bulletin. The national bank follows NIC and the California PSI form uses different subjects and rules. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Texas Department of Licensing and Regulation (TDLR) | https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/ |
| Exam name | Texas Class A Barber written exam | https://test-takers.psiexams.com/api/content/bulletin/701 |
| Questions | 93 total, with 85 scored and 8 unscored | https://test-takers.psiexams.com/api/content/bulletin/701 |
| Time | 90 minutes for the scored items and 10 additional minutes for the unscored items | https://test-takers.psiexams.com/api/content/bulletin/701 |
| Passing score | 70% correct on the written exam | https://test-takers.psiexams.com/api/content/bulletin/701 |
| Licensing and regulation | 13 of the 85 scored questions | https://test-takers.psiexams.com/api/content/bulletin/701 |
| Infection control | 25 of the 85 scored questions | https://test-takers.psiexams.com/api/content/bulletin/701 |

## Written exam outline

PSI bulletin 701, November 30, 2026, p. 14. Use the printed counts where the percentages are rounded. Omit the unscored items. The three short tests divide up the full form.

| Practice subject | Scored items |
|---|---|
| Licensing and Regulation | 13 |
| Infection Control | 25 |
| Hair and Scalp Care | 4 |
| Haircutting and hairstyling | 12 |
| Haircoloring | 6 |
| Chemical texture services | 6 |
| Nail and skin care | 4 |
| Shaving | 15 |

## Sources and state mapping

The [item references](../../tools/barber/states/barber-tx/sources.md) document the original material. Of 85 practice questions, 59 use national sources with state-specific overrides and 26 are new. The [editable rows](../../tools/barber/states/tx.json) identify the source of each inherited item. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-tx.json` lists 115 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 85 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERTX-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
