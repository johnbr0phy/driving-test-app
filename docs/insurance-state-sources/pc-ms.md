# Mississippi Property and Casualty producer exam sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Property and Casualty Producer (InsMS-PC06) | [Pearson VUE handbook, July 2025](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Vendor | Pearson VUE | [Candidate handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Time | 150 minutes | [Combination exam table](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Questions | 90 scored and 10 unscored | [Content outline effective November 16, 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) |
| State law | 20 of the 90 scored questions | [Content outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) |
| Pass mark | 70% | [Score explanation](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |

## Chosen form

The practice form uses all 90 scored places. It omits the vendor's unscored items.
The [combined outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) allocates 20 state law questions to Mississippi law.
The 70 general questions come from `tools/pnc/national.json`. The selection covers
property and liability risks, policy terms, commercial coverages and personal auto.
The exact general question IDs appear in `pc-ms-national.json`. The practice categories group
related topics and do not reproduce the vendor's section order. General questions that could
duplicate state items or imply a conflicting state deadline were left out.

## Item sources

All new questions are original and use the Mississippi Insurance Department and its exam vendor.
No questions from an exam, practice test or prep guide were used. To rebuild, edit
`tools/pnc/states/ms.json` and run `python3 -I tools/statefamily/build.py pnc`.

| Item | Authority |
|---|---|
| PCMS-MSREG-001 | [Mississippi licensing handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| PCMS-MSREG-002 | [Mississippi licensing handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| PCMS-MSREG-003 | [Education](https://www.mid.ms.gov/mississippi-insurance-department/licensing/pre-licensing-and-continuing-education/) |
| PCMS-MSREG-004 | [Education](https://www.mid.ms.gov/mississippi-insurance-department/licensing/pre-licensing-and-continuing-education/) |
| PCMS-MSREG-005 | [19 Miss. Admin. Code, Part 1 Chapter 1](https://www.mid.ms.gov/wp-content/uploads/2023/04/FC371reg.pdf) |
| PCMS-MSREG-006 | [19 Miss. Admin. Code, Part 1 Chapter 5](https://www.mid.ms.gov/wp-content/uploads/2023/04/FC601reg.pdf) |
| PCMS-MSREG-007 | [19 Miss. Admin. Code, Part 1 Chapter 11](https://www.mid.ms.gov/wp-content/uploads/2025/05/79001reg.pdf) |
| PCMS-MSPOL-001 | [19 Miss. Admin. Code, Part 1 Chapter 34](https://www.mid.ms.gov/wp-content/uploads/2026/09/20071reg.pdf) |
| PCMS-MSPOL-002 | [19 Miss. Admin. Code, Part 1 Chapter 34](https://www.mid.ms.gov/wp-content/uploads/2026/09/20071reg.pdf) |
| PCMS-MSHOME-001 | [19 Miss. Admin. Code, Part 1 Chapter 34](https://www.mid.ms.gov/wp-content/uploads/2026/09/20071reg.pdf) |
| PCMS-MSHOME-002 | [19 Miss. Admin. Code, Part 1 Chapter 34](https://www.mid.ms.gov/wp-content/uploads/2026/09/20071reg.pdf) |
| PCMS-MSHOME-003 | [19 Miss. Admin. Code, Part 1 Chapter 34](https://www.mid.ms.gov/wp-content/uploads/2026/09/20071reg.pdf) |
| PCMS-MSPOL-003 | [19 Miss. Admin. Code, Part 1 Chapter 31](https://www.mid.ms.gov/wp-content/uploads/2025/05/20031reg.pdf) |
| PCMS-MSPOL-004 | [19 Miss. Admin. Code, Part 1 Chapter 31](https://www.mid.ms.gov/wp-content/uploads/2025/05/20031reg.pdf) |
| PCMS-MSCOM-001 | [19 Miss. Admin. Code, Part 5 Chapter 5](https://www.mid.ms.gov/wp-content/uploads/2023/04/20091reg-1.pdf) |
| PCMS-MSCOM-002 | [19 Miss. Admin. Code, Part 5 Chapter 5](https://www.mid.ms.gov/wp-content/uploads/2023/04/20091reg-1.pdf) |
| PCMS-MSCOM-003 | [19 Miss. Admin. Code, Part 5 Chapter 5](https://www.mid.ms.gov/wp-content/uploads/2023/04/20091reg-1.pdf) |
| PCMS-MSAUTO-001 | [Auto insurance](https://www.mid.ms.gov/mississippi-insurance-department/consumers/auto-insurance/) |
| PCMS-MSAUTO-002 | [Auto insurance](https://www.mid.ms.gov/mississippi-insurance-department/consumers/auto-insurance/) |
| PCMS-MSAUTO-003 | [Auto insurance](https://www.mid.ms.gov/mississippi-insurance-department/consumers/auto-insurance/) |

## Review of Mississippi questions

The blind reviewer agreed on 19 of 20 items. The disputed PCMS-MSPOL-001 key was retained. Part 1, Rule 34.04(P) requires at least 45 days of notice for nonrenewal.

PCMS-MSREG-005 was rewritten to ask how Mississippi labels a loan condition that forces the replacement of existing coverage through the lender's agency. Part 1, Chapter 1 explicitly calls this twisting. The options review also prompted a rewrite of PCMS-MSCOM-003 to remove an unintended clue.
