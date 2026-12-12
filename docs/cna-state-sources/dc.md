# District of Columbia CNA exam (cna-dc): sources

State version `cna-dc` of the CNA family (`/cna/dc/*`, landing `/cna-practice-test/district-of-columbia`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The District of Columbia bank is 70 questions: 60 national items reused from `tools/cna/national.json` (same wording, new ids `CNADC-...`, `sourceQuestionId` set to the national id) and 10 original District of Columbia items `CNADC-DCLAW-001` to `-010`, written for Tigertest from the code and rules below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/district-of-columbia`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Credentia gives the District of Columbia nurse aide exam (NNAAP) | Credentia District of Columbia Handbook "Introduction", https://kb-dc.credentia.com/en/article/introduction |
| Format | Written test of 70 multiple-choice questions (60 scored, 10 pretest) in 2 hours, plus a skills test of 5 skills | Credentia District of Columbia Handbook "The 2024 NNAAP", https://kb-dc.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap |
| Pass score | Both parts must be passed; all 5 skills must be satisfactory; no numeric written passing score is published | Credentia District of Columbia Handbook "Exam Results", https://kb-dc.credentia.com/en/article/exam-results |
| Languages | Written test in English; an oral test in English or Spanish is available on request | Credentia District of Columbia Handbook "Exam Overview", https://kb-dc.credentia.com/en/article/exam-overview |
| Retakes | 3 attempts within 12 months of approval; after 3 failures a remedial course or new program is needed | Credentia District of Columbia Handbook "Exam Results", https://kb-dc.credentia.com/en/article/exam-results |
| Renewal | Expires October 31 of odd years; renewal needs 8 paid hours in 24 months, 24 hours of education and a background check | 17 DCMR Chapter 96, https://dchealth.dc.gov/sites/default/files/dc/sites/doh/publication/attachments/Chapter%2096%20Certified%20Nurse%20Aide%208.20.2021.pdf |
| Background check | Criminal background check with fingerprints taken through Fieldprint | DC Board of Nursing CNA checklist (Rev. 7/25), https://dchealth.dc.gov/sites/default/files/dc/sites/doh/service_content/attachments/Certified%20Nurse%20Aide%20Checklist-%20Pre-Registry%20by%20Examination.pdf |

## Exam and certification (facts, landing and FAQ only)

- Credentia District of Columbia Handbook, "Introduction", https://kb-dc.credentia.com/en/article/introduction , read 2026-12-12. The exam is the NNAAP; links the other handbook articles.
- Credentia District of Columbia Handbook, "Exam Overview", https://kb-dc.credentia.com/en/article/exam-overview , read 2026-12-12. Written 70 multiple-choice questions in English; oral in English or Spanish (60 multiple-choice plus 10 reading items), requested at registration; skills test of 5 random skills; both parts needed for the District of Columbia Nurse Aide Registry.
- Credentia District of Columbia Handbook, "The 2024 National Nurse Aide Assessment Program (NNAAP)", https://kb-dc.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap , read 2026-12-12. Written 70 items, 60 scored and 10 pretest, 2 hours; oral also 2 hours. The content outline (effective October 2024) is shown only as an image, so no weights are recorded here.
- Credentia District of Columbia Handbook, "Exam Results", https://kb-dc.credentia.com/en/article/exam-results , read 2026-12-12. All 5 skills must be satisfactory; 3 attempts; after 3 failures (or 3 scheduled attempts missed) a remedial course or new program; pass within 12 months of application approval.
- Credentia District of Columbia Handbook, "Renewing Your Registration", https://kb-dc.credentia.com/en/article/renewing-your-registration , read 2026-12-12. At least 8 hours of paid CNA work in the past 24 months and 24 hours of continuing education over the two-year period.
- DC Board of Nursing, "Certified Nurse Aide Checklist, Pre-Registry by Examination" (Rev. 7/25), https://dchealth.dc.gov/sites/default/files/dc/sites/doh/service_content/attachments/Certified%20Nurse%20Aide%20Checklist-%20Pre-Registry%20by%20Examination.pdf , read 2026-12-12. Training within the past 24 months (or a qualifying nursing course); criminal background check with Fieldprint fingerprinting; $100 application and background check fee. It does not name the exam vendor.
- Note: no DC Health page read today names Credentia; the vendor comes from Credentia's own District of Columbia handbook. 17 DCMR 9605.1 names the NCSBN NNAAP, which is the exam Credentia gives.

## Law used in the District of Columbia questions

- D.C. Code 44-504 (nursing facility resident rights set under (a)(4) and (e-1)), https://code.dccouncil.gov/us/dc/council/code/sections/44-504 , read 2026-12-12. Personal mail unopened by staff (DCLAW-001); a resident may manage personal funds or delegate this in writing and receive a quarterly report (DCLAW-002); privacy and dignity in care, private visits with a spouse or domestic partner, and sharing a room when both live in the facility (DCLAW-003); free from chemical and physical restraints except as federal or District law allows.
- D.C. Code 44-1004.03 (Civil action for damages), https://code.dccouncil.gov/us/dc/council/code/sections/44-1004.03 , read 2026-12-12. (b) no retaliation; a discharge, transfer or relocation attempt within 6 months after a lawsuit, hearing request or complaint is presumed retaliation, rebuttable only by clear and convincing evidence (DCLAW-004).
- 17 DCMR Chapter 96, Certified Nurse Aides (as published 8.20.2021), https://dchealth.dc.gov/sites/default/files/dc/sites/doh/publication/attachments/Chapter%2096%20Certified%20Nurse%20Aide%208.20.2021.pdf , read 2026-12-12. 9601.1 and 9601.2 no practice as an aide for more than four months without certification (DCLAW-005); 9602.1 expiry October 31 of odd years; 9607.1(a) at least 8 paid hours in the prior 24 months (DCLAW-006); 9607.1(b) 24 hours of in-service or continuing education including 2 hours of LGBTQ cultural competency (DCLAW-007); 9609 reinstatement within five years; 9613.2 no independent practice, work under an RN, LPN or other authorized licensed professional (DCLAW-008); 9618.4 and 9618.5 notice of a preliminary finding with the right to challenge within 20 days (DCLAW-009); 9618.9 registry entries stay permanently except for error, a not-guilty verdict or death (DCLAW-010).
- DC Health emergency and proposed rulemaking for Chapter 96 (effective April 29, 2024), https://Dchealth.Dc.Gov/sites/default/files/dc/sites/doh/documents/doh_chapter_96_cna_noepr-final_4.30.24.pdf , read 2026-12-12. Amends only 9600.5 (home-setting care); none of the sections used above changed.
- D.C. Code 7-1903 (Adult Protective Services reporting), https://code.dccouncil.gov/us/dc/council/code/sections/7-1903 , read 2026-12-12. Mandatory immediate reporting applies to listed groups such as licensed health professionals and health-care administrators; nurse aides are not named, so no item tests an aide's duty under this section.

## National items checked against District of Columbia law

- The national bank's client rights and legal and ethical items are left out of the District of Columbia bank: the 10 District of Columbia items cover those areas from District law instead.
- No reused national care rule conflicts with District law. CNA-TEAM-016 (new training or exam after 24 months without paid work) fits 9607.1(a), which asks only 8 paid hours in 24 months; CNA-TEAM-015 (12 in-service hours a year) fits the 24 hours each two years in 9607.1(b).
