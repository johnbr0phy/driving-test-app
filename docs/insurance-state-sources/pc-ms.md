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

The state law questions are original and use the Mississippi Insurance Department and its exam vendor.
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

## Initial review of Mississippi questions

The blind reviewer agreed on 19 of 20 items. The disputed PCMS-MSPOL-001 key was retained. Part 1, Rule 34.04(P) requires at least 45 days of notice for nonrenewal.

PCMS-MSREG-005 was rewritten to ask how Mississippi labels a loan condition that forces the replacement of existing coverage through the lender's agency. Part 1, Chapter 1 explicitly calls this twisting. The options review also prompted a rewrite of PCMS-MSCOM-003 to remove an unintended clue.

## Full form review (2026-12-13)

Reviewed all 90 placements, including the questions selected from the national bank.
The state file records wording changes to selected questions in `overrides`.
The selection, order, category and keyed position stay the same. POL-012 now tests
the minimum amount of insurance required by a coinsurance clause. COM-012 tests
the payment for a partial loss after coinsurance and the deductible.

The following sources supplement the state authorities above. The forms identify
the provisions used for general questions. State regulator guides from other
jurisdictions illustrate terminology and policy mechanics only.

| Topic | Sources and provisions checked |
|---|---|
| Risk and contract terms | NAIC [A Regulator's Introduction to the Insurance Industry](https://content.naic.org/sites/default/files/inline-files/prod_serv_marketreg_rii_zb.pdf), ch. 2 and glossary, including moral and morale hazards. NAIC [Glossary of Insurance Terms](https://content.naic.org/glossary-insurance-terms), underwriting, reinsurance, perils and policy types. |
| Contract and agency | Cornell LII Wex on [adhesion](https://www.law.cornell.edu/wex/adhesion_contract), [unilateral contracts](https://www.law.cornell.edu/wex/unilateral_contract), [consideration](https://www.law.cornell.edu/wex/consideration), [estoppel](https://www.law.cornell.edu/wex/estoppel), [agency](https://www.law.cornell.edu/wex/agency) and [apparent authority](https://www.law.cornell.edu/wex/apparent_authority). [Rev. Rul. 2007-47](https://www.irs.gov/irb/2007-30_IRB), Law and Analysis, aleatory contracts. [Phoenix Life v. Raddin](https://www.govinfo.gov/content/pkg/USREPORTS-120/pdf/USREPORTS-120-183.pdf), 120 U.S. 183, 189-190, representations and warranties. |
| Policy provisions | Texas Department of Insurance [home insurance glossary](https://www.tdi.texas.gov/consumer/home-insurance-glossary.html), binder and endorsement. Cornell LII Wex on [proximate cause](https://www.law.cornell.edu/wex/proximate_cause). |
| Dwellings and homeowners | [NAIC homeowners definitions](https://content.naic.org/sites/default/files/industry-data-call-property-ho-definitions.pdf), pp. 1-2. [Dwelling Fire Policy](https://www.cfpnet.com/wp-content/uploads/2026/01/Dwelling-Fire-Policy_effective-3-17-26.pdf), Perils Insured Against 1 and 4, basic and extended coverage. [ISO HO 00 03 05 11](https://swyfftmarketingpro.com/wp-content/uploads/2019/11/Homeowners-3-Special-Form-HO-00-03-05-11.pdf), Sections I and II, property and liability coverages, perils, exclusions and conditions. |
| Personal auto | [ISO PP 00 01 01 05](https://www.independentagent.com/wp-content/uploads/2024/04/PP00010105.pdf), definition J and Parts A, C, D and F, liability, uninsured motorists, physical damage and recovery rights. |
| Commercial coverage | [ISO CP 00 10 10 00](https://www.independentagent.com/wp-content/uploads/2024/04/CP00101000.pdf), A, F.1 and G, covered property, coinsurance and optional coverages. [ISO CP 10 30 09 17](https://ogs.ny.gov/system/files/documents/2021/09/cp10300917-sample.pdf), A-B, special form exclusions. [Texas commercial property guide](https://www.tdi.texas.gov/pubs/consumer/cb021.html), causes of loss and valuation. [California commercial insurance guide](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/09-comm/commercialguide.cfm), package eligibility, liability, claims-made policies and umbrellas. |
| Liability and workers compensation | [ISO CG 00 01 07 98](https://www.independentagent.com/wp-content/uploads/2024/04/CG00010798.pdf), Sections I, III, IV and V, coverage, limits, other insurance and definitions. [NCCI WC 00 00 00 C](https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf), Parts One through Three, statutory benefits, employers liability and other states. |
| Flood insurance and bonds | [44 CFR 62.23(c)-(e)](https://www.law.cornell.edu/cfr/text/44/62.23), Write Your Own insurers. [FAR 28.001](https://www.acquisition.gov/far/28.001), bond parties, payment and performance. |
| Non-owned autos | [ISO PP 03 06 01 05](https://www.independentagent.com/wp-content/uploads/2024/04/PP03060105.pdf), extended non-owned coverage. [Texas auto insurance glossary](https://www.tdi.texas.gov/consumer/auto-insurance-glossary.html), non-owners policy. |

MSHOME-002 pairs records under Rule 34.04(M). The insurer may withhold
privileged documents and documents it prepares for a fraud investigation.
LIA-009 applies the separate general and products-completed operations
aggregates in Section III of the CGL form. OTH-012 now tests watercraft hull
coverage under outline I.F.3. OTH-013 tests the farmowners package using the
NAIC glossary entries for hull, boatowners and farmowners insurance.

Rechecked MSPOL-001 against Part 1, Rule 34.04(P), which specifies at least
45 days' notice for nonrenewal. MSPOL-002 now specifies an outstanding premium
finance agreement because Rule 34.04(J) directs the refund to the company that
financed the premium. MSREG-005 tests the loan condition prohibited under
Rule 1.01. MSREG-006 identifies the Rule 5.01 hearing that precedes a decision
on revocation. LIA-004 applies the daily lost earnings limit in Supplementary
Payments 1.d on page 6 of the July 1998 CGL form.
