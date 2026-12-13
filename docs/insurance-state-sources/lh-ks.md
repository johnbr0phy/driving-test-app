# Kansas Life and Health producer exam sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Life and Accident & Health Producer (12-KS-05) | [Pearson VUE handbook, July 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf) |
| Vendor | Pearson VUE | [Candidate handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf) |
| Time | 150 minutes | [Combination exam table](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf) |
| Questions | 140 scored and 14 unscored | [Content outline effective March 1, 2025](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121703.pdf) |
| State law | 40 of the 140 scored questions | [Content outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121703.pdf) |
| Pass mark | 70% | [Score explanation](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf) |

## Chosen form

The practice form uses all 140 scored places. It omits the vendor's unscored items.
The [combined outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121703.pdf) allocates 18 common, 11 life and 11 health to Kansas law.
The 100 general questions come from `tools/insurance/national.json`. The selection covers
life and health policy types, clauses, underwriting, social insurance and tax issues.
The exact general question IDs appear in `lh-ks-national.json`. The practice categories group
related topics and do not reproduce the vendor's section order. General questions that could
duplicate state items or imply a conflicting state deadline were left out.

## Item sources

All new questions are original and use the Kansas Revisor of Statutes.
No questions from an exam, practice test or prep guide were used. To rebuild, edit
`tools/insurance/states/ks.json` and run `python3 -I tools/statefamily/build.py insurance`.

| Item | Authority |
|---|---|
| LHKS-KSREG-001 | [K.S.A. 40-106](https://ksrevisor.gov/statutes/chapters/ch40/040_001_0006.html) |
| LHKS-KSREG-002 | [K.S.A. 40-2407](https://ksrevisor.gov/statutes/chapters/ch40/040_024_0007.html) |
| LHKS-KSREG-003 | [K.S.A. 40-4902](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0002.html) |
| LHKS-KSREG-004 | [K.S.A. 40-4903](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0003.html) |
| LHKS-KSREG-005 | [K.S.A. 40-4905](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0005.html) |
| LHKS-KSREG-006 | [K.S.A. 40-4905](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0005.html) |
| LHKS-KSREG-007 | [K.S.A. 40-4906](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0006.html) |
| LHKS-KSREG-008 | [K.S.A. 40-4907](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0007.html) |
| LHKS-KSREG-009 | [K.S.A. 40-4908](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0008.html) |
| LHKS-KSREG-010 | [K.S.A. 40-4912](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0012.html) |
| LHKS-KSREG-011 | [K.S.A. 40-4903](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0003.html) |
| LHKS-KSREG-012 | [K.S.A. 40-4902](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0002.html) |
| LHKS-KSREG-013 | [K.S.A. 40-4905](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0005.html) |
| LHKS-KSREG-014 | [K.S.A. 40-4909](https://ksrevisor.gov/statutes/chapters/ch40/040_049_0009.html) |
| LHKS-KSREG-015 | [K.S.A. 40-2404](https://ksrevisor.gov/statutes/chapters/ch40/040_024_0004.html) |
| LHKS-KSREG-016 | [K.S.A. 40-2404](https://ksrevisor.gov/statutes/chapters/ch40/040_024_0004.html) |
| LHKS-KSREG-017 | [K.S.A. 40-3002](https://ksrevisor.gov/statutes/chapters/ch40/040_030_0002.html) |
| LHKS-KSREG-018 | [K.S.A. 40-3002](https://ksrevisor.gov/statutes/chapters/ch40/040_030_0002.html) |
| LHKS-KSLPRO-001 | [K.S.A. 40-420](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0020.html) |
| LHKS-KSLPRO-002 | [K.S.A. 40-420](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0020.html) |
| LHKS-KSLPRO-003 | [K.S.A. 40-420](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0020.html) |
| LHKS-KSLPRO-004 | [K.S.A. 40-420](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0020.html) |
| LHKS-KSLPRO-005 | [K.S.A. 40-421](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0021.html) |
| LHKS-KSLTYP-001 | [K.S.A. 40-434](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| LHKS-KSLTYP-002 | [K.S.A. 40-434](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| LHKS-KSLTYP-003 | [K.S.A. 40-434](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| LHKS-KSLTYP-004 | [K.S.A. 40-434](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| LHKS-KSLBAS-001 | [K.S.A. 40-441](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0041.html) |
| LHKS-KSREG-019 | [K.S.A. 40-443](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0043.html) |
| LHKS-KSHPRO-001 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHPRO-002 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHPRO-003 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHPRO-004 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHPRO-005 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHPRO-006 | [K.S.A. 40-2203](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| LHKS-KSHTYP-001 | [K.S.A. 40-2210](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0010.html) |
| LHKS-KSHTYP-002 | [K.S.A. 40-2227](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0027.html) |
| LHKS-KSHTYP-003 | [K.S.A. 40-2228](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0028.html) |
| LHKS-KSHTYP-004 | [K.S.A. 40-2228](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0028.html) |
| LHKS-KSHTYP-005 | [K.S.A. 40-2228](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0028.html) |

## Review of Kansas questions

The blind reviewer agreed on 38 of 40 items. Both disputed keys were retained.

- LHKS-KSREG-010. K.S.A. 40-4912(a) gives the insurer 30 days from appointment to send the form. The statute separately describes a penalty in working days.
- LHKS-KSREG-011. K.S.A. 40-4903(c) sets a minimum of 18 continuing education credits every two years for ordinary licensed agents. The 24-credit figure applies in other jurisdictions.
