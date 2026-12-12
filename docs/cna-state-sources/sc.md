# South Carolina CNA exam (cna-sc): sources

State version `cna-sc` of the CNA family (`/cna/sc/*`, landing `/cna-practice-test/south-carolina`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The South Carolina bank is 70 questions: 60 national items reused from `tools/cna/national.json` (same wording, new ids `CNASC-...`, `sourceQuestionId` set to the national id) and 10 original South Carolina items `CNASC-SCLAW-001` to `-010`, written for Tigertest from the law below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/south-carolina`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Credentia gives the South Carolina nurse aide exam and runs the registry platform for the SC Department of Health and Human Services | https://credentia.com/test-takers/sc/ |
| Format | Written test of 70 multiple-choice questions in 2 hours, plus a skills evaluation of 5 skills | https://kb-sc.credentia.com/en/article/exam-overview |
| Pass score | Written score scale not published; all 5 skills must be rated satisfactory to pass the skills evaluation | https://kb-sc.credentia.com/en/article/exam-results |
| Content areas | Daily living 22%, basic nursing 35%, restorative 7%, mental health 8%, spiritual and cultural 2%, communication 7%, client rights 8%, legal and ethical 5%, care team 6% | https://credentia.com/storage/sc-handbook_2024.pdf |
| Languages | Written test in English; an oral version in English or Spanish is available on request | https://credentia.com/storage/sc-handbook_2024.pdf |
| Retakes | Both parts must be passed within 2 years of training or 3 attempts, whichever comes first; then a new 100-hour program is required | https://credentia.com/storage/sc-handbook_2024.pdf |
| Renewal | Certification lasts 24 months; renewal needs at least 8 hours of paid nursing-related work in that period | https://credentia.com/storage/sc-handbook_2024.pdf |
| Background check | The application asks about felony convictions and abuse registry listings; a yes answer sends it to SCDHHS for review | https://credentia.com/storage/sc-handbook_2024.pdf |

## Exam and certification (facts, landing and FAQ only)

- SC Department of Health and Human Services, "Nurse Aide", https://scdhhs.gov/resources/programs-and-initiatives/long-term-living/nursing-facilities/nurse-aide , read 2026-12-12. Direct care staff in Medicaid-certified nursing facilities must be on the Nurse Aide Registry; a non-certified aide in or done with a state-approved program may work up to four months; facilities must check the registry, a card alone does not prove certification; registry search on Credentia's platform (cna365.examroom.ai). The page does not name the test vendor.
- SC Department of Health and Human Services, "Nurse Aide FAQs", https://www.scdhhs.gov/site-page/nurses-aid-faqs , read 2026-12-12. Same four-month rule and registry check.
- Credentia, "South Carolina Nurse Aide" test-takers page, https://credentia.com/test-takers/sc/ , read 2026-12-12. Credentia platform for SC testing and registry; notes former Pearson VUE accounts carried over to Credentia; names SCDHHS as state contact.
- Credentia SC help center, "Exam Overview", https://kb-sc.credentia.com/en/article/exam-overview , read 2026-12-12. Written 70 multiple-choice in 2 hours, English; oral option in two parts (60 questions plus 10 word items); skills evaluation by a Nurse Aide Evaluator.
- Credentia SC help center, "Exam Results", https://kb-sc.credentia.com/en/article/exam-results , read 2026-12-12. Must pass both parts; 5 skills must be satisfactory; written score scale not stated.
- Credentia SC help center, "Eligibility Criteria", https://kb-sc.credentia.com/en/article/eligibility-criteria , read 2026-12-12. Routes E1 to E5; 100-hour program with 40 clinical hours; certificates expired up to 24 months may test under E3 or E4.
- Credentia, South Carolina NNAAP Candidate Handbook (January 2024, SCNA2.0), https://credentia.com/storage/sc-handbook_2024.pdf , read 2026-12-12. 70 questions, 10 of them unscored pretest, 2 hours; oral English or Spanish; skills 5 in 30 minutes; 2 years or 3 attempts; 24-month certification renewed with 8 paid hours (renewal fee in handbook, not used in questions); outline weights as in the table. An older February 2022 handbook (https://credentia.com/storage/sc/sc-handbook-(final).pdf) gives the same format.

## Law used in the South Carolina questions

- S.C. Code section 44-81-40 (Bill of Rights for Residents of Long-Term Care Facilities), https://www.scstatehouse.gov/code/t44c081.php , read 2026-12-12. (K) freedom and privacy in sending and receiving mail (SCLAW-001), and family and relatives must be allowed immediate access subject to the resident's right to deny access (SCLAW-004); (G) free from chemical and physical restraints except those ordered by a physician (SCLAW-002); (F) manage personal finances unless delegated in writing, then a quarterly account report (SCLAW-003); (I) privacy in treatment and personal care; 44-81-70 no retaliation.
- S.C. Code section 43-35-25 (Omnibus Adult Protection Act, reporting), https://www.scstatehouse.gov/code/t43c035.php , read 2026-12-12, as amended by 2026 Act No. 146 effective May 15, 2026. (A) mandated reporters include caregivers and staff or volunteers of a facility who have reason to believe a vulnerable adult has been or is likely to be abused, neglected or exploited; reports within 24 hours or the next working day (SCLAW-005); (D) reports about facilities other than those run or contracted by OMH, DVA or OIDD go to the Long Term Care Ombudsman Program, with law enforcement called immediately in an emergency, serious injury or suspected sexual assault (SCLAW-006); (C) the reporter is personally responsible for making the report (SCLAW-007).
- S.C. Code section 43-35-15 (investigative entities), same page, read 2026-12-12. The Long Term Care Ombudsman Program investigates noncriminal facility reports (SCLAW-006).
- S.C. Code section 43-35-85 (penalties), same page, read 2026-12-12. A person required to report who knowingly and wilfully fails to report is guilty of a misdemeanor (SCLAW-008). Section 43-35-75 gives good faith reporters immunity.
- SCDHHS nurse aide rules, https://scdhhs.gov/resources/programs-and-initiatives/long-term-living/nursing-facilities/nurse-aide , read 2026-12-12. A non-certified aide enrolled in or done with a state-approved training program may work up to four months in a Medicaid-certified nursing facility (SCLAW-009).
- SC registry renewal rule as published by the state's vendor, Credentia South Carolina NNAAP Candidate Handbook (January 2024), https://credentia.com/storage/sc-handbook_2024.pdf , read 2026-12-12. Certification valid 24 months; renewal needs at least 8 hours of nursing or nursing-related services for pay in the 24 months before expiration (SCLAW-010).

## National items checked against South Carolina law

- The national bank's client rights and legal and ethical items are left out of the South Carolina bank: the 10 South Carolina items cover those areas from South Carolina law instead.
- The reused national items that touch South Carolina law agree with it: CNA-BNS-024 (side rails a resident cannot lower are a restraint and need an order) with s. 44-81-40(G). No national care-skill rule found that South Carolina law changes; any reused item that has the aide tell the nurse about suspected abuse should be read with s. 43-35-25(C), which keeps the aide personally responsible for the report.
