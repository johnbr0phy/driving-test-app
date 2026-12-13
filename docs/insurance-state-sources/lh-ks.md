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

## Initial review of Kansas questions

The blind reviewer agreed on 38 of 40 items. Both disputed keys were retained.

- LHKS-KSREG-010. K.S.A. 40-4912(a) gives the insurer 30 days from appointment to send the form. The statute separately describes a penalty in working days.
- LHKS-KSREG-011. K.S.A. 40-4903(c) sets a minimum of 18 continuing education credits every two years for ordinary licensed agents. The 24-credit figure applies in other jurisdictions.

## Full form review (2026-12-13)

The second review covered all 140 questions, including 100 inherited from the national bank. The independent reader matched 139 answers. The appointment deadline in LHKS-KSREG-010 remains 30 days under K.S.A. 40-4912(a).

### General questions

The rows below cover the selected national IDs in bank order. State wording changes live in the editable state source. The regulator guides and model provisions describe general product features. The state authorities above control local requirements.

Kansas determines insurable interest when the contract takes effect. LIFE-001 does not assume a policy owner receives proceeds. The health defenses question tests a loss beginning after the applicable period, since the model and Kansas periods differ.

HLTH-015 asks for a patient share and HTYP-012 for the plan payment after a partly met deductible. HTYP-026 asks which activities count, without assuming that benefits are payable.

| Selected IDs | Sources and sections fetched 2026-12-13 |
|---|---|
| GEN-003 to GEN-009 | Risk, hazards and insurer types - [IRS Rev. Rul. 2005-40, risk distribution](https://www.irs.gov/pub/irs-drop/rr-05-40.pdf), [NAIC glossary, adverse selection, morale hazard, risk retention and mutual companies](https://content.naic.org/glossary-insurance-terms), [NAIC annuity guide, financial strength](https://content.naic.org/sites/default/files/consumer-what-to-know-before-buying-annuity.pdf) |
| GEN-011 to GEN-013 | Contract terms and representations - [Rev. Rul. 2007-47, fortuity](https://www.irs.gov/irb/2007-30_IRB), [Commissioner v. Standard Life, part I](https://tile.loc.gov/storage-services/service/ll/usrep/usrep433/usrep433148/usrep433148.pdf), [Insurance Compact application standards, 3.K](https://www.insurancecompact.org/standards/record-adopted-standards/individual-life-insurance-application-standards), [Florida DFS, characteristics of insurance contracts](https://myfloridacfo.com/docs-sf/insurance-agents-and-agency-services-libraries/public-archive/licensure/exams/crophailstudymanual.pdf) |
| GEN-018 to GEN-020 | Receipts and effective date - [Pham, pp. 2-3, conditional coverage terms](https://www.ca5.uscourts.gov/opinions/pub/21/21-10028-CV0.pdf), [Compact 3.K(1)(d), delivery and premium](https://www.insurancecompact.org/standards/record-adopted-standards/individual-life-insurance-application-standards) |
| LIFE-001 to LIFE-006 | Insurable interest and cash needs - [NAIC Life Insurance, needs and insurable interest](https://content.naic.org/consumer/life-insurance.htm), [K.S.A. 40-453(a), effective date](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0053.html), [K.S.A. 40-414(a), beneficiaries](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0014.html) |
| LIFE-008 to LIFE-010 | Business ownership and buyouts - [NAIC MO-602, ownership and premium payer](https://content.naic.org/sites/default/files/model-law-602.pdf), [Connelly v. United States, pp. 8-9, cross-purchase](https://www.supremecourt.gov/opinions/23pdf/23-146_i42j.pdf), [K.S.A. 40-452, employer interest and consent](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0052.html) |
| LIFE-011 to LIFE-012 | Executive compensation - [26 USC 162(a)(1)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partVI-sec162.htm), [26 USC 61(a)(1)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partI-sec61.htm), [T.D. 9092, split-dollar arrangements](https://www.irs.gov/irb/2003-46_IRB) |
| LIFE-014 to LIFE-016 | Individual ownership and group conversion - [Compact application standards, owner and beneficiary](https://www.insurancecompact.org/standards/record-adopted-standards/individual-life-insurance-application-standards), [NAIC MO-565, sections 1 and 5](https://content.naic.org/sites/default/files/model-law-565.pdf), [K.S.A. 40-434(8)-(10)](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| LIFE-019 | Life benefits and accelerated payments - [NAIC MO-620, sections 2 and 5, benefit reduction](https://content.naic.org/sites/default/files/model-law-620.pdf), [26 USC 101(g), terminal illness](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIII-sec101.htm) |
| TYPE-003 to TYPE-007 | Term and whole life - [Texas insurance department, renewability and conversion](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [Virginia consumer guide, chapter 4, term and permanent coverage](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf) |
| TYPE-009 | Modified endowment test - [26 USC 7702A(a)-(b)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleF-chap79-sec7702A.htm) |
| TYPE-010 to TYPE-019 | Premiums, account values and market risk - [Virginia guide, chapter 4, adjustable and variable life](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [NAIC MO-585, policy values and charges](https://content.naic.org/sites/default/files/model-law-585.pdf), [Compact index crediting standards](https://www.insurancecompact.org/sites/default/files/2022-12/l-08-lb-i-index-standard-nov-15-2014.pdf), [SEC Variable Life Insurance, investment risk](https://www.investor.gov/introduction-investing/investing-basics/investment-products/insurance-products/variable-life) |
| TYPE-024 | Coverage on multiple lives or loans - [Texas guide, spouse and child riders](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [NAIC glossary, credit life and survivor coverage](https://content.naic.org/glossary-insurance-terms), [K.S.A. 40-434(11)](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0034.html) |
| PROV-001 to PROV-007 | Contract, ownership and loans - [Compact whole life standards, section 3, beneficiary, contract and loan clauses](https://www.insurancecompact.org/sites/default/files/2023-01/221215_iiprcl_07_i_amended.pdf), [California life guide, policy loans and glossary](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm), [K.S.A. 40-420(2) and (9), application and reinstatement](https://ksrevisor.gov/statutes/chapters/ch40/040_004_0020.html) |
| PROV-010 to PROV-014 | Exclusions and beneficiary designations - [Compact whole life standards, beneficiary and exclusions](https://www.insurancecompact.org/sites/default/files/2023-01/221215_iiprcl_07_i_amended.pdf), [NAIC Journal, beneficiary levels and estates, pp. 7-8](https://content.naic.org/sites/default/files/cipr-jir-2023-6.pdf), [Life guide, suicide clause](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| PROV-019 to PROV-024 | Nonforfeiture and dividends - [Virginia guide, nonforfeiture benefits and dividend options](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [IRS Publication 550, Dividends on insurance policies](https://www.irs.gov/publications/p550), [Life guide, surrender and loans](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| PROV-025 to PROV-032 | Settlement options and riders - [Virginia guide, chapter 6, settlement options and chapter 4, joint income](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/scc-news/september-is-life-insurance-awareness-month-news/lifeguide.pdf), [Texas guide, riders](https://www.tdi.texas.gov/pubs/consumer/cb018.html), [MO-620, section 2](https://content.naic.org/sites/default/files/model-law-620.pdf) |
| ANN-002 to ANN-008 | Annuity payouts and sales - [NAIC Annuity Buyer's Guide, sales and payout choices](https://content.naic.org/sites/default/files/publication-anb-lp-consumer-annuities.pdf), [NY DFS, annuity income options](https://www.dfs.ny.gov/consumers/life_insurance/annuity_products), [Life guide, joint and survivor annuities](https://www.insurance.ca.gov/01-consumers/105-type/95-guides/07-life/life-ins-guide.cfm) |
| ANN-011 to ANN-016 | Tax on distributions and death proceeds - [26 USC 72(e), (q) and (v)](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partII-sec72.htm), [26 USC 101(a), transfer for value](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIII-sec101.htm), [26 USC 262(a), personal expenses](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapB-partIX-sec262.htm), [IRS Rev. Rul. 2009-13, situation 1, surrender](https://www.irs.gov/irb/2009-21_IRB) |
| ANN-017 to ANN-018 | Retirement accounts - [IRS Publication 590-B, Roth distributions](https://www.irs.gov/publications/p590b), [IRS employer SEP contributions](https://www.irs.gov/retirement-plans/plan-sponsor/simplified-employee-pension-plan-sep) |
| HLTH-001 to HLTH-007 | Medical coverage and provider payment - [NAIC glossary, disability, capitation and health plans](https://content.naic.org/glossary-insurance-terms), [HealthCare.gov plan types](https://www.healthcare.gov/choose-a-plan/plan-types/) |
| HLTH-008 to HLTH-013 | Disability premium and renewal - [NAIC, waiting period and renewability](https://content.naic.org/article/consumer-insight-workers-most-valuable-asset), [Compact individual disability standards, conditional renewal](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies) |
| HLTH-015 to HLTH-016 | Cost sharing and HSA eligibility - [HealthCare.gov coinsurance examples](https://www.healthcare.gov/glossary/co-insurance/), [IRS Publication 969, HSA eligibility](https://www.irs.gov/publications/p969) |
| HLTH-017 to HLTH-019 | Coordination, third parties and injuries - [MO-120, sections 3 and 6, birthday rule](https://content.naic.org/sites/default/files/model-law-120.pdf), [NAIC glossary, subrogation and workers compensation](https://content.naic.org/glossary-insurance-terms), [K.S.A. 44-501b(b), work injury](https://ksrevisor.gov/statutes/chapters/ch44/044_005_0001b.html) |
| HPRV-006 to HPRV-012 | Individual health provisions - [MO-180 section 3, required and other provisions, claim timing, age and unpaid premiums](https://content.naic.org/sites/default/files/model-law-180.pdf), [K.S.A. 40-2203(A)-(B), including the Kansas two-year defense limit](https://ksrevisor.gov/statutes/chapters/ch40/040_022_0003.html) |
| HPRV-013 to HPRV-015 | Disability definitions and waiting periods - [MO-171, sections 5-7](https://content.naic.org/sites/default/files/model-law-171.pdf), [Compact, total and recurrent disability definitions](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies) |
| HPRV-016 to HPRV-020 | Continuation, benefit limits and tax - [Department of Labor COBRA guide, duration and cost](https://www.dol.gov/sites/dolgov/files/EBSA/about-ebsa/our-activities/resource-center/publications/an-employees-guide-to-health-benefits-under-cobra.pdf), [HealthCare.gov dollar limits](https://www.healthcare.gov/health-care-law-protections/lifetime-and-yearly-limits/), [IRS Publication 525, sickness and injury benefits](https://www.irs.gov/publications/p525) |
| HTYP-002 to HTYP-008 | Disability, income loss and business expenses - [Compact disability policy definitions and future increases](https://www.insurancecompact.org/standards/record-adopted-standards/standards-individual-disability-income-insurance-policies), [NAIC Small Business, key employees and overhead](https://content.naic.org/consumer/small-business.htm), [MO-171 section 5, residual disability](https://content.naic.org/sites/default/files/model-law-171.pdf) |
| HTYP-012 to HTYP-016 | Accident, medical bills and deductibles - [MO-171, section 7, major medical and indemnity benefits](https://content.naic.org/sites/default/files/model-law-171.pdf), [NAIC glossary, accident and hospital indemnity](https://content.naic.org/glossary-insurance-terms), [HealthCare.gov coinsurance and deductible](https://www.healthcare.gov/glossary/co-insurance/), [Out-of-pocket maximum](https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/), [Kansas state plan, Major Restorative Dentistry](https://sehp.healthbenefitsprogram.ks.gov/media/cms/2026_Dental_Benefit_Description_302067ae23b90.pdf) |
| HTYP-017 to HTYP-024 | Medicare and supplements - [CMS Medicare and You, disability, inpatient care, skilled nursing and Part C](https://www.medicare.gov/publications/10050-medicare-and-you.pdf), [CMS Choosing a Medigap Policy, section 2, pp. 6-10](https://www.medicare.gov/publications/02110-choosing-a-medigap-policy.pdf) |
| HTYP-025 to HTYP-028 | Medicaid and long-term care - [Administration for Community Living glossary, Spend Down and custodial care](https://acl.gov/ltc/glossary), [Medicaid eligibility and asset transfers](https://www.medicaid.gov/medicaid/eligibility-policy), [26 USC 7702B(b)-(c), renewal, certification and daily activities](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleF-chap79-sec7702B.htm) |
