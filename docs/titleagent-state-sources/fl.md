# Florida Title Insurance Agent exam (accessed 2026-12-22)

This is the Florida row of `titleagent`. The form follows the seven content areas and percentages of the
Florida outline effective January 1, 2027. Florida gives one exam with one passing score, not separate
general and state parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Florida Department of Financial Services | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf |
| Exam name | Florida Examination for Title Insurance | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121000.pdf |
| Questions | 70 scored | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf |
| Unscored questions | 5 pretest | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf |
| Time | 1.5 hours (90 minutes) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf |
| Passing score | 70% of scored questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121000.pdf |

## Exam outline

[Content outlines #121003](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf),
edition effective January 1, 2027, page S22. The three short tests divide up the whole bank.

| Topic | Outline | Practice items |
|---|---:|---:|
| Rules, regulations and statutes | 15% | 10 |
| Title insurance indemnity contract | 15% | 10 |
| Title searches | 11% | 8 |
| Examination of title | 20% | 14 |
| Closing procedures | 21% | 15 |
| Escrow handling | 10% | 7 |
| Agent and agency licensing | 8% | 6 |

## Sources and state mapping

The [item references](../../tools/titleagent/states/titleagent-fl/sources.md) give the source of each
question. Of 70 practice questions, 9 use national questions with Florida overrides and 61 are new. The
[editable rows](../../tools/titleagent/states/fl.json) identify the source of each inherited item.
Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## Not modelled

Pretest questions, and outline topics with no question here: guardianships, trusts, bankruptcy, water rights,
nonresident licensing and tenancies between co-owners.

## Recheck

Premium rates sit in Rule 69O-186.003, unchanged since 2002. Recheck it, the documentary stamp and
intangible tax rates and the statutes each summer, when the new Florida Statutes are published.

## The bank behind the form

The full-length exam is the 70 questions above. The bank adds 80 general questions (ids `TIAFL-X...`), and
50 more are listed by ID in `data/universal/titleagent-fl.json` (7 from other title agent states, 43 from the real estate broker
states), so it holds 200. The copied ones come from the national bank, or are general questions first written for another state's title agent
bank. All of them feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.
