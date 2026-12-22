# Ohio title insurance agent exam (accessed 2026-12-22)

State version `titleagent-oh` of `titleagent`. The form follows Ohio's own PSI outline, Series 11-37. Ohio law runs through every part of that outline, so most questions name Ohio. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Ohio Department of Insurance. The outline says Director; the code says superintendent of insurance | https://codes.ohio.gov/ohio-revised-code/section-3953.21 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Exam | Ohio Title Insurance Agent, Series 11-37 | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Bulletin | Ohio Insurance License Examination Candidate Information Bulletin, PDF created August 20, 2026 | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Questions | 100. The bulletin says a small number of unscored experimental items may be added | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Time | 2 hours | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Passing score | 70% | https://test-takers.psiexams.com/api/content/bulletin/5493 |
| Prelicensing study | None required for title | https://codes.ohio.gov/ohio-administrative-code/rule-3901-5-09 |
| Remote testing | Ended March 13, 2026 | https://test-takers.psiexams.com/api/content/bulletin/5493 |

No notice of a new vendor or outline was seen on December 22, 2026.

## Scored blueprint

PSI bulletin, content outline for Series 11-37. The percentages apply to 100 questions, so each share is also the item count. Tigertest splits sections 3.0 and 5.0 in two for study.

| Category | Outline section | Official share | Practice items |
|---|---|---:|---:|
| `ohTitleLaw` | 1.0 Insurance Regulation | 10% | 10 |
| `ohTitleGeneral` | 2.0 General Insurance | 10% | 10 |
| `ohTitleProperty` | 3.0 Real Property: ownership, descriptions, escrow and recording (3.1, 3.3 to 3.5 and types of joint ownership) | 35% with the next row | 18 |
| `ohTitleTransfer` | 3.0 Real Property: acquisition and transfer (3.2) | 35% with the row above | 17 |
| `ohTitlePolicy` | 4.0 Title Insurance | 20% | 20 |
| `ohTitleLiens` | 5.0 Title Exceptions and Procedures for Clearing Title (5.1 to 5.3) | 25% with the next row | 17 |
| `ohTitleClosing` | 5.0 Settlement or closing procedures (5.4) | 25% with the row above | 8 |

## Law in force

- Ohio Revised Code Chapter 3953 (title insurance), Chapter 3905 (agents) and the Title 53 real property sections, each read on its own page at codes.ohio.gov.
- Ohio Administrative Code rules 3901-7-01 (effective January 13, 2017), 3901-7-02 (November 11, 2011) and 3901-5-09 (March 27, 2025).
- Recent amendments used in their current wording: 3123.67 child support lien, 5301.255 memorandum of trust (both June 16, 2026) and 1337.04 recorded power of attorney (October 24, 2024).
- No cited page showed a version that takes effect on January 1, 2027.

## Question sources

The editable file `tools/titleagent/states/oh.json` maps 18 existing questions by `nationalId` to `tools/titleagent/national.json` and holds 82 items written for this form. 71 of the 100 rest on Ohio statutes or Department rules. A national question is reused only when the national source review holds its citation and it is true in Ohio.

The [source list](../../tools/titleagent/states/titleagent-oh/sources.md) names the source and place of every question, checked 2026-12-22. Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## Not modelled

- The unscored experimental items.
- Leasehold policies and the individual ALTA endorsements, which had no general or Ohio source open to quote.
- Ohio topics the outline lists that no question covers: rebating of life and health policies, insurer solvency and reserve filings, and the privacy act notices of Chapter 3904.
