# Pennsylvania pesticide applicator Core exam (accessed 2026-12-22)

State version `pesticide-pa` of `pesticide`: the Core exam for commercial and public applicators. The form has the official 50 questions. Pennsylvania publishes the areas of knowledge without weights, so the split over areas is Tigertest's practice choice. Three shorter tests divide the same questions among them. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Pennsylvania Department of Agriculture (PDA) | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Exam | Commercial/public applicator Core exam. A category exam is a separate test. | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Delivery | PDA-proctored paper sessions, or computer testing through Metro Institute | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Questions | 50 multiple choice | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Passing score | 35 of 50 (70%) | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Time | No limit published for one exam. PDA sessions last 3 hours and candidates may take several exams in that time. | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Open or closed book | The page lists the private applicator exam and category 2 as the open book exams. It does not say in words that the core is closed book. | https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams |
| Areas of knowledge | 7 Pa. Code 128.43(a), no weights | https://www.pacodeandbulletin.gov/secure/pacode/data/007/chapter128/007_0128.pdf |
| Core and category parts | 7 Pa. Code 128.43(b) | https://www.pacodeandbulletin.gov/secure/pacode/data/007/chapter128/007_0128.pdf |
| Statute | Pennsylvania Pesticide Control Act of 1973 (Act of Mar. 1, 1974, P.L. 90, No. 24), section 16.1 | https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=1974&ActNum=0024.&SessInd=0 |

The PDA page is undated. The Pennsylvania Code PDF prints the date of each page: the pages used are from No. 435 Feb. 11 (2011) and No. 583 Jun. 23 (2023). A rewrite of Chapter 128 has been discussed but no proposed text was found or used. Nothing on the form is set to change on January 1, 2027.

## Practice blueprint

| Category | Area in 7 Pa. Code 128.43(a) | Questions |
|---|---|---:|
| Pennsylvania Certification & Licensing | (1)(viii) State laws and regulations | 6 |
| Pennsylvania Records, Notices & Use Rules | (1)(viii) State laws and regulations, (1)(vii) storage and disposal | 8 |
| Label Law & Federal Rules | (1)(viii) Federal and State laws | 3 |
| Pesticide Labeling | (3) Labeling and label comprehension | 6 |
| Formulations & Adjuvants | (1)(ii) control measures, including pesticides | 3 |
| Equipment, Calibration & Application | (1)(iv) equipment, calibration and dosage, (1)(vi) cleaning and maintenance | 5 |
| Hazards & First Aid | (1)(iii) hazards to people, (2) safety | 4 |
| Personal Protective Equipment | (1)(v) protective clothing and respiratory equipment | 4 |
| Pest Management & IPM | (1)(i) pests and their damage, (1)(ii) control measures | 4 |
| Pesticides in the Environment | (1)(iii) hazards to the environment | 4 |
| Storage & Spills | (1)(vii) transportation, storage, security and disposal | 3 |
| Total | | 50 |

## Question sources

The editable file `tools/pesticide/states/pa.json` maps 12 existing questions by `nationalId` to `tools/pesticide/national.json` and holds 38 questions written for this form. The 14 Pennsylvania questions rest on 7 Pa. Code Chapter 128. The rest rest on 40 CFR parts 156, 170 and 171, the EPA-hosted National Core Manual (2nd edition, 2014) and EPA's Recognition and Management of Pesticide Poisonings (6th edition, 2013). The [source list](../../tools/pesticide/states/pesticide-pa/sources.md) links every document.

Left out: fees, exam booking, insurance amounts, and the 16-year minimum ages in Chapter 128 (the federal minimum in 40 CFR part 171 is 18). National questions on two-year federal records and on advisory label statements were not reused, because Pennsylvania sets three years and treats some advisory statements as restrictions.

## Questions added from the national bank

`data/universal/pesticide-pa.json` lists 150 questions of `data/pesticide-applicator-questions.json` by ID, which brings the practice bank to 200. The real exam stays at 50 questions, and so does the full-length practice exam: the added questions (ids `PESTPA-X...`) are in the training sets and in the three short tests, which split all 200. The file also names the 50 national questions left out and why (7 already adapted here, 4 that Pennsylvania rules make risky, 4 near repeats of a state question, 1 of the easiest, 9 read for this state and judged not to fit, 15 too close to another question in the list, 10 dropped to reach exactly 200). The independent state-fit review of the list is recorded in its `review` field; while that is null the list is unreviewed.

## References by question

| Question | Reuses | Source and passage |
|---|---|---|
| PESTPA-LIC-001 | new | 7 Pa. Code Chapter 128, 128.2, definition of under the direct supervision of, (i). 7 Pa. Code Chapter 128, 128.2, definition of available if and when needed. |
| PESTPA-LIC-002 | new | 7 Pa. Code Chapter 128, 128.42(11). |
| PESTPA-LIC-003 | new | 7 Pa. Code Chapter 128, 128.52(a). 7 Pa. Code Chapter 128, 128.52(b). |
| PESTPA-LIC-004 | new | 7 Pa. Code Chapter 128, 128.31(c). |
| PESTPA-LIC-005 | new | 7 Pa. Code Chapter 128, 128.44(b). 7 Pa. Code Chapter 128, 128.31(b). 7 Pa. Code Chapter 128, 128.52(c). |
| PESTPA-LIC-006 | new | 7 Pa. Code Chapter 128, 128.41(a)(3)(vi). 7 Pa. Code Chapter 128, 128.41(a). |
| PESTPA-RUL-001 | new | 7 Pa. Code Chapter 128, 128.35(e). |
| PESTPA-RUL-002 | new | 7 Pa. Code Chapter 128, 128.35(d). 7 Pa. Code Chapter 128, 128.35(b). |
| PESTPA-RUL-003 | new | 7 Pa. Code Chapter 128, 128.112(a)(1). |
| PESTPA-RUL-004 | new | 7 Pa. Code Chapter 128, 128.112(a)(3). 7 Pa. Code Chapter 128, 128.2, definition of prior notification. |
| PESTPA-RUL-005 | new | 7 Pa. Code Chapter 128, 128.106(a). |
| PESTPA-RUL-006 | new | 7 Pa. Code Chapter 128, 128.102(a). 7 Pa. Code Chapter 128, 128.102(a)(1). |
| PESTPA-RUL-007 | new | 7 Pa. Code Chapter 128, 128.103(i). |
| PESTPA-RUL-008 | new | 7 Pa. Code Chapter 128, 128.83a(c)(2). 7 Pa. Code Chapter 128, 128.83a(a). |
| PESTPA-LAW-001 | new | 40 CFR part 170, 170.311(b)(5). 40 CFR part 170, 170.311(b)(6). 40 CFR part 170, 170.409(b)(3)(iv). |
| PESTPA-LAW-002 | new | 40 CFR part 170, 170.409(a)(1)(ii). 40 CFR part 170, 170.409(a)(1)(iii). |
| PESTPA-LAW-005 | PESTICIDE-LAW-005 | 40 CFR part 171, 171.201(c)(1). 40 CFR part 171, 171.201(c)(2). 40 CFR part 171, 171.201(c)(3). 40 CFR part 171, 171.201(c). |
| PESTPA-LBL-001 | new | National Core Manual, Chapter 3, PDF page 52. |
| PESTPA-LBL-005 | PESTICIDE-LBL-005 | 40 CFR part 156, 156.64(a)(2). 40 CFR part 156, 156.64(a)(1). 40 CFR part 156, 156.64(a)(3). |
| PESTPA-LBL-019 | PESTICIDE-LBL-019 | 40 CFR part 156, 156.208(c)(2)(ii). 40 CFR part 156, 156.208(c)(2)(i). 40 CFR part 156, 156.208(c)(2)(iii). |
| PESTPA-LBL-004 | new | National Core Manual, Chapter 5, PDF page 92. |
| PESTPA-LBL-009 | PESTICIDE-LBL-009 | National Core Manual, Chapter 5, PDF page 90. |
| PESTPA-LBL-006 | new | National Core Manual, Chapter 6, PDF page 105. |
| PESTPA-MGT-002 | PESTICIDE-MGT-002 | National Core Manual, Chapter 1, PDF page 26. |
| PESTPA-MGT-101 | new | National Core Manual, Chapter 1, PDF pages 27 and 28. |
| PESTPA-MGT-102 | new | National Core Manual, Chapter 1, PDF page 27. |
| PESTPA-MGT-103 | new | National Core Manual, Chapter 1, PDF page 29. |
| PESTPA-FRM-011 | PESTICIDE-FRM-011 | National Core Manual, Chapter 4, PDF page 76. |
| PESTPA-FRM-101 | new | National Core Manual, Chapter 4, PDF page 66. |
| PESTPA-FRM-102 | new | National Core Manual, Chapter 10, PDF page 161. |
| PESTPA-HAZ-009 | PESTICIDE-HAZ-009 | National Core Manual, Chapter 5, PDF page 95. Recognition and Management of Pesticide Poisonings, Chapter 5, signs and symptoms, and treatment with atropine. National Core Manual, Chapter 5, PDF page 100. |
| PESTPA-HAZ-101 | new | National Core Manual, Chapter 5, PDF page 88. |
| PESTPA-HAZ-102 | new | National Core Manual, Chapter 5, PDF page 95. |
| PESTPA-HAZ-103 | new | National Core Manual, Chapter 5, PDF page 99. |
| PESTPA-PPE-004 | PESTICIDE-PPE-004 | National Core Manual, Chapter 6, PDF page 110. |
| PESTPA-PPE-101 | new | National Core Manual, Chapter 6, PDF page 113. |
| PESTPA-PPE-102 | new | National Core Manual, Chapter 6, PDF page 113. |
| PESTPA-PPE-007 | PESTICIDE-PPE-007 | National Core Manual, Chapter 6, PDF page 109. |
| PESTPA-ENV-005 | PESTICIDE-ENV-005 | National Core Manual, Chapter 7, PDF page 125. |
| PESTPA-ENV-010 | PESTICIDE-ENV-004 | National Core Manual, Chapter 7, PDF page 125. |
| PESTPA-ENV-101 | new | National Core Manual, Chapter 7, PDF page 130. |
| PESTPA-ENV-102 | new | National Core Manual, Chapter 7, PDF page 126. |
| PESTPA-STO-011 | PESTICIDE-STO-011 | National Core Manual, Chapter 9, PDF page 153. National Core Manual, Chapter 9, PDF page 154. |
| PESTPA-STO-101 | new | National Core Manual, Chapter 8, PDF page 142. National Core Manual, Chapter 8, PDF page 143. |
| PESTPA-STO-102 | new | National Core Manual, Appendix B, PDF page 190. National Core Manual, Chapter 5, PDF page 97. National Core Manual, Chapter 10, PDF page 164. |
| PESTPA-APP-101 | new | National Core Manual, Chapter 11, PDF page 181. |
| PESTPA-APP-003 | new | National Core Manual, Chapter 11, PDF page 181. |
| PESTPA-APP-102 | new | National Core Manual, Chapter 11, PDF page 177. |
| PESTPA-APP-103 | new | National Core Manual, Chapter 11, PDF page 179. |
| PESTPA-APP-104 | new | National Core Manual, Chapter 10, PDF page 167. |

Rebuild this state's bank from the editable rows with `tools/statefamily/build.py` (`banks("pesticide")`).
