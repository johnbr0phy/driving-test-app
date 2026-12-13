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

## Initial review of Mississippi questions

The blind reviewer agreed on all 15 items. LHMS-MSREG-007 was rewritten to ask what the agent must explain. Part 1, Rule 3.01 requires an agent who signs a misleading ad to explain why the license should be retained, even if the error was unintentional.

## Full form review (2026-12-13)

The second review covered all 115 questions, including 100 inherited from the national bank. The independent reader matched all 115 answers. Under Part 3, Chapter 3, Rule 3.01, the minimum continuation period in LHMS-MSHPRO-002 is five years from issue at age 48. The rollover question states the gross distribution before withholding.

### General questions

The rows below cover the selected national IDs in bank order. State wording changes live in the editable state source. The regulator guides and model provisions describe general product features. The state authorities above control local requirements.

The group conversion and health defenses questions avoid assuming a national deadline applies in Mississippi. ANN-007 calculates the survivor payment, while PROV-028 asks which settlement pays across both lives.

HLTH-015 asks for a patient share and HTYP-012 for the plan payment after a partly met deductible. HTYP-026 asks which activities count, without assuming that benefits are payable.

| Selected IDs | Sources and sections fetched 2026-12-13 |
|---|---|
| GEN-002 to GEN-009 | Risk, hazards and insurer types - [IRS Rev. Rul. 2005-40, risk distribution](https://www.irs.gov/pub/irs-drop/rr-05-40.pdf), [NAIC glossary, adverse selection, morale hazard, risk retention and mutual companies](https://content.naic.org/glossary-insurance-terms), [NAIC annuity guide, financial strength](https://content.naic.org/sites/default/files/consumer-what-to-know-before-buying-annuity.pdf) |
| GEN-011 to GEN-017 | Contract terms and representations - [Rev. Rul. 2007-47, fortuity](https://www.irs.gov/irb/2007-30_IRB), [Commissioner v. Standard Life, part I](https://tile.loc.gov/storage-services/service/ll/usrep/usrep433/usrep433148/usrep433148.pdf), [Insurance Compact application standards, 3.K](https://www.insurancecompact.org/standards/record-adopted-standards/individual-life-insurance-application-standards), [Heckler, 467 US 51, reasonable reliance](https://www.govinfo.gov/content/pkg/USREPORTS-467/pdf/USREPORTS-467-51.pdf) |
| LIFE-006 | Insurable interest and cash needs - [NAIC Life Insurance, needs and insurable interest](https://content.naic.org/consumer/life-insurance.htm), [Mississippi Insurance Department, insurance needs](https://www.mid.ms.gov/mississippi-insurance-department/consumers/life-insurance-and-annuities/) |
| LIFE-008 to LIFE-010 | Business ownership and buyouts - [NAIC MO-602, ownership and premium payer](https://content.naic.org/sites/default/files/model-law-602.pdf), [Connelly v. United States, pp. 8-9, cross-purchase](https://www.supremecourt.gov/opinions/23pdf/23-146_i42j.pdf) |
| LIFE-012 | Executive compensation - [26 USC 162(a)(1)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partVI-sec162.htm), [26 USC 61(a)(1)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partI-sec61.htm) |
| LIFE-014 to LIFE-016 | Individual ownership and group conversion - [Compact application standards, owner and beneficiary](https://www.insurancecompact.org/standards/record-adopted-standards/individual-life-insurance-application-standards), [NAIC MO-565, sections 1 and 5](https://content.naic.org/sites/default/files/model-law-565.pdf) |
| LIFE-017 to LIFE-020 | Life benefits and accelerated payments - [NAIC MO-620, sections 2 and 5, benefit reduction](https://content.naic.org/sites/default/files/model-law-620.pdf), [26 USC 101(g), terminal illness](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIII-sec101.htm), [IRS Publication 15-B, group term](https://www.irs.gov/publications/p15b), [SSA survivor eligibility](https://www.ssa.gov/survivor/eligibility) |
| TYPE-002 to TYPE-006 | Term and whole life - [Texas insurance department, renewability and conversion](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [Virginia consumer guide, chapter 4, term and permanent coverage](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [Compact return of premium provisions](https://www.insurancecompact.org/sites/default/files/2024-08/20101017_amendment_intermediate_endowment_benefit_features_individual.pdf) |
| TYPE-009 | Modified endowment test - [26 USC 7702A(a)-(b)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleF-chap79-sec7702A.htm) |
| TYPE-013 to TYPE-019 | Premiums, account values and market risk - [Virginia guide, chapter 4, adjustable and variable life](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [NAIC MO-585, policy values and charges](https://content.naic.org/sites/default/files/model-law-585.pdf), [Compact index crediting standards](https://www.insurancecompact.org/sites/default/files/2022-12/l-08-lb-i-index-standard-nov-15-2014.pdf), [SEC Variable Life Insurance, investment risk](https://www.investor.gov/introduction-investing/investing-basics/investment-products/insurance-products/variable-life) |
| TYPE-021 to TYPE-022 | Coverage on multiple lives or loans - [Texas guide, spouse and child riders](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [NAIC glossary, credit life and survivor coverage](https://content.naic.org/glossary-insurance-terms), [Mississippi outline I.E, joint and survivorship life](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122501.pdf) |
| PROV-001 to PROV-006 | Contract, ownership and loans - [Compact whole life standards, section 3, beneficiary, contract and loan clauses](https://www.insurancecompact.org/sites/default/files/2023-01/221215_iiprcl_07_i_amended.pdf), [California life guide, policy loans and glossary](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| PROV-010 to PROV-018 | Exclusions and beneficiary designations - [Compact whole life standards, beneficiary and exclusions](https://www.insurancecompact.org/sites/default/files/2023-01/221215_iiprcl_07_i_amended.pdf), [NAIC Journal, beneficiary levels and estates, pp. 7-8](https://content.naic.org/sites/default/files/cipr-jir-2023-6.pdf), [Life guide, suicide clause](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| PROV-021 to PROV-024 | Nonforfeiture and dividends - [Virginia guide, nonforfeiture benefits and dividend options](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [IRS Publication 550, Dividends on insurance policies](https://www.irs.gov/publications/p550), [Life guide, surrender and loans](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| PROV-025 to PROV-031 | Settlement options and riders - [Virginia guide, chapter 6, settlement options and chapter 4, joint income](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [Texas guide, riders](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [MO-620, section 2](https://content.naic.org/sites/default/files/model-law-620.pdf) |
| ANN-004 to ANN-007 | Annuity payouts and sales - [NAIC Annuity Buyer's Guide, sales and payout choices](https://content.naic.org/sites/default/files/publication-anb-lp-consumer-annuities.pdf), [NY DFS, annuity income options](https://www.dfs.ny.gov/consumers/life_insurance/annuity_products), [Life guide, joint and survivor annuities](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| ANN-010 to ANN-016 | Tax on distributions and death proceeds - [26 USC 72(e), (q) and (v)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partII-sec72.htm), [26 USC 101(a), transfer for value](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIII-sec101.htm), [26 USC 262(a), personal expenses](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIX-sec262.htm), [IRS Rev. Rul. 2009-13, situation 1, surrender](https://www.irs.gov/irb/2009-21_IRB) |
| ANN-017 to ANN-019 | Retirement accounts - [IRS Publication 590-B, Roth distributions](https://www.irs.gov/publications/p590b), [IRS Publication 575, rollovers and withholding](https://www.irs.gov/publications/p575) |
| HLTH-001 to HLTH-007 | Medical coverage and provider payment - [NAIC glossary, disability, capitation and health plans](https://content.naic.org/glossary-insurance-terms), [HealthCare.gov plan types](https://www.healthcare.gov/choose-a-plan/plan-types/) |
| HLTH-013 | Disability premium and renewal - [NAIC, waiting period and renewability](https://content.naic.org/article/consumer-insight-workers-most-valuable-asset), [Compact individual disability standards, conditional renewal](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies) |
| HLTH-015 to HLTH-016 | Cost sharing and HSA eligibility - [HealthCare.gov coinsurance examples](https://www.healthcare.gov/glossary/co-insurance/), [IRS Publication 969, HSA eligibility](https://www.irs.gov/publications/p969) |
| HLTH-017 to HLTH-019 | Coordination, third parties and injuries - [MO-120, sections 3 and 6, birthday rule](https://content.naic.org/sites/default/files/model-law-120.pdf), [NAIC glossary, subrogation and workers compensation](https://content.naic.org/glossary-insurance-terms) |
| HPRV-006 to HPRV-012 | Individual health provisions - [MO-180 section 3, required and other provisions, claim timing, age and unpaid premiums](https://content.naic.org/sites/default/files/model-law-180.pdf) |
| HPRV-013 to HPRV-015 | Disability definitions and waiting periods - [MO-171, sections 5-7](https://content.naic.org/sites/default/files/model-law-171.pdf), [Compact, total and recurrent disability definitions](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies) |
| HPRV-016 to HPRV-020 | Continuation, benefit limits and tax - [Department of Labor COBRA guide, duration and cost](https://www.dol.gov/sites/dolgov/files/EBSA/about-ebsa/our-activities/resource-center/publications/an-employees-guide-to-health-benefits-under-cobra.pdf), [HealthCare.gov dollar limits](https://www.healthcare.gov/health-care-law-protections/lifetime-and-yearly-limits/), [IRS Publication 525, sickness and injury benefits](https://www.irs.gov/publications/p525) |
| HTYP-001 to HTYP-008 | Disability, income loss and business expenses - [Compact disability policy definitions and future increases](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies), [NAIC Small Business, key employees and overhead](https://content.naic.org/consumer/small-business.htm), [MO-171 section 5, residual disability](https://content.naic.org/sites/default/files/model-law-171.pdf) |
| HTYP-009 to HTYP-015 | Accident, medical bills and deductibles - [MO-171, section 7, major medical and indemnity benefits](https://content.naic.org/sites/default/files/model-law-171.pdf), [NAIC glossary, accident and hospital indemnity](https://content.naic.org/glossary-insurance-terms), [HealthCare.gov coinsurance and deductible](https://www.healthcare.gov/glossary/co-insurance/), [Out-of-pocket maximum](https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/), [Maryland insurance department, AD&D](https://insurance.maryland.gov/Consumer/Pages/Accidental-Death-Dismemberment.aspx) |
| HTYP-018 to HTYP-024 | Medicare and supplements - [CMS Medicare and You, disability, inpatient care, skilled nursing and Part C](https://www.medicare.gov/publications/10050-medicare-and-you.pdf), [CMS Choosing a Medigap Policy, section 2, pp. 6-10](https://www.medicare.gov/publications/02110-choosing-a-medigap-policy.pdf) |
| HTYP-025 to HTYP-028 | Medicaid and long-term care - [Administration for Community Living glossary, Spend Down and custodial care](https://acl.gov/ltc/glossary), [Medicaid eligibility and asset transfers](https://www.medicaid.gov/medicaid/eligibility-policy), [26 USC 7702B(b)-(c), renewal, certification and daily activities](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleF-chap79-sec7702B.htm) |
