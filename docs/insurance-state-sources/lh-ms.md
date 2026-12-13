# Mississippi Life and Health producer exam sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Life, Accident & Health or Sickness Producer (InsMS-LAH05) | [Pearson VUE handbook, July 2025](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Vendor | Pearson VUE | [Candidate handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Time | 150 minutes | [Combination exam table](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| Questions | 115 scored and 10 unscored | [Content outline effective November 16, 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) |
| State law | 15 of the 115 scored questions | [Content outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) |
| Pass mark | 65% | [Score explanation](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |

## Chosen form

The practice form uses all 115 scored places. It omits the vendor's unscored items.
The [combined outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) allocates 15 state law questions to Mississippi law.
The 100 general questions come from `tools/insurance/national.json`. The selection covers
life and health policy types, clauses, underwriting, social insurance and tax issues.
The exact general question IDs appear in `lh-ms-national.json`. The practice categories group
related topics and do not reproduce the vendor's section order. General questions that could
duplicate state items or imply a conflicting state deadline were left out.

## Item sources

All new questions are original and use the Mississippi Insurance Department and its exam vendor.
No questions from an exam, practice test or prep guide were used. To rebuild, edit
`tools/insurance/states/ms.json` and run `python3 -I tools/statefamily/build.py insurance`.

| Item | Authority |
|---|---|
| LHMS-MSREG-001 | [Mississippi licensing handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| LHMS-MSREG-002 | [Mississippi licensing handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| LHMS-MSREG-003 | [Mississippi licensing handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122500.pdf) |
| LHMS-MSREG-004 | [Producer licensing](https://www.mid.ms.gov/mississippi-insurance-department/licensing/producer-individual-licensing/) |
| LHMS-MSREG-005 | [Education](https://www.mid.ms.gov/mississippi-insurance-department/licensing/pre-licensing-and-continuing-education/) |
| LHMS-MSREG-006 | [Producer licensing](https://www.mid.ms.gov/mississippi-insurance-department/licensing/producer-individual-licensing/) |
| LHMS-MSREG-007 | [19 Miss. Admin. Code, Part 1 Chapter 3](https://www.mid.ms.gov/wp-content/uploads/2023/04/LAH531reg.pdf) |
| LHMS-MSREG-008 | [19 Miss. Admin. Code, Part 1 Chapter 11](https://www.mid.ms.gov/wp-content/uploads/2025/05/79001reg.pdf) |
| LHMS-MSREG-009 | [19 Miss. Admin. Code, Part 1 Chapter 24](https://www.mid.ms.gov/wp-content/uploads/2023/04/202012reg-1.pdf) |
| LHMS-MSREG-010 | [19 Miss. Admin. Code, Part 1 Chapter 24](https://www.mid.ms.gov/wp-content/uploads/2023/04/202012reg-1.pdf) |
| LHMS-MSREG-011 | [19 Miss. Admin. Code, Part 1 Chapter 24](https://www.mid.ms.gov/wp-content/uploads/2023/04/202012reg-1.pdf) |
| LHMS-MSREG-012 | [19 Miss. Admin. Code, Part 1 Chapter 24](https://www.mid.ms.gov/wp-content/uploads/2023/04/202012reg-1.pdf) |
| LHMS-MSHPRO-001 | [19 Miss. Admin. Code, Part 3 Chapter 3](https://www.mid.ms.gov/wp-content/uploads/2023/04/LAH621reg.pdf) |
| LHMS-MSHPRO-002 | [19 Miss. Admin. Code, Part 3 Chapter 3](https://www.mid.ms.gov/wp-content/uploads/2023/04/LAH621reg.pdf) |
| LHMS-MSHTYP-001 | [19 Miss. Admin. Code, Part 3 Chapter 12](https://www.mid.ms.gov/wp-content/uploads/2023/04/20002reg-1.pdf) |

## Review of Mississippi questions

The blind reviewer agreed on all 15 items. LHMS-MSREG-007 was rewritten to ask what the agent must explain. Part 1, Rule 3.01 requires an agent who signs a misleading ad to explain why the license should be retained, even if the error was unintentional.
