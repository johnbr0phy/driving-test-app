# Alaska CNA exam (cna-ak): sources

State version `cna-ak` of the CNA family (`/cna/ak/*`, landing `/cna-practice-test/alaska`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Alaska bank is 70 questions: 60 national items reused from `tools/cna/national.json` (same wording, new ids `CNAAK-...`, `sourceQuestionId` set to the national id) and 10 original Alaska items `CNAAK-AKLAW-001` to `-010`, written for Tigertest from the statutes and rules below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/alaska`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Credentia gives the Alaska nurse aide exam (NNAAP) for the Alaska Board of Nursing | Alaska Board of Nursing "Nurse Aide Registry", https://commerce.alaska.gov/web/cbpl/ProfessionalLicensing/NurseAideRegistry |
| Format | Written test of 70 multiple-choice questions (10 unscored), plus a skills test of 5 skills; no time limit is published on the pages read | Credentia Alaska Handbook "Exam Overview", https://kb-ak.credentia.com/en/article/exam-overview |
| Pass score | Both parts must be passed; all 5 skills must be satisfactory; no numeric written passing score is published | Credentia Alaska Handbook "Exam Results", https://kb-ak.credentia.com/en/article/exam-results |
| Languages | Written test in English; an English oral test (60 questions plus 10 reading items) is available on request | Credentia Alaska Handbook "Exam Overview", https://kb-ak.credentia.com/en/article/exam-overview |
| Retakes | 3 attempts to pass each part; after 3 failures a remedial course or new program is needed before retesting | Credentia Alaska Handbook "Exam Results", https://kb-ak.credentia.com/en/article/exam-results |
| Renewal | Certificates last two years to March 31 of even years; renewal needs 160 paid aide hours and 24 hours of continuing education | Alaska Board of Nursing "New Certificate Holder Information", https://www.commerce.alaska.gov/web/Portals/5/pub/nua4227.pdf |
| Background check | Fingerprint card sent to the Board for a state and FBI criminal history check | Alaska Board of Nursing exam application instructions, https://www.commerce.alaska.gov/web/Portals/5/pub/OnlineApp/NUAExamInstructions.pdf |

## Exam and certification (facts, landing and FAQ only)

- Alaska Board of Nursing, "Nurse Aide Registry", https://commerce.alaska.gov/web/cbpl/ProfessionalLicensing/NurseAideRegistry , read 2026-12-12. Names Credentia as Nurse Aide Testing Services; links the New Certificate Holder Information, statutes and regulations, and fingerprint pages.
- Credentia, "Alaska test takers", https://credentia.com/test-takers/ak/ , read 2026-12-12. Credentia gives the NNAAP nurse aide exam for Alaska; written or oral test can be taken in person or by online proctoring. Handbook at https://kb-ak.credentia.com/en/article/quick-reference .
- Credentia Alaska Handbook, "Exam Overview", https://kb-ak.credentia.com/en/article/exam-overview , and "The 2024 NNAAP Written (Oral) Examination Content", https://kb-ak.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap-written-oral-examination-content-online , read 2026-12-12. Written test 70 multiple-choice items, 10 of them unscored pretest items, in English; oral test 60 multiple-choice plus 10 reading comprehension items; skills test of 5 random skills. Neither page states a time limit. The content outline (effective October 2024) is shown only as an image, so no weights are recorded here.
- Credentia Alaska Handbook, "Exam Results", https://kb-ak.credentia.com/en/article/exam-results , and "FAQ", https://kb-ak.credentia.com/en/article/faq-frequently-asked-questions , read 2026-12-12. No numeric written pass score; all 5 skills must be satisfactory; 3 attempts per part; after 3 failures a remedial course or new program. Time to pass depends on the eligibility route (for example 12 months from approval for route E2). Initial certification runs to March 31 of even-numbered years.
- Alaska Board of Nursing, exam application instructions (Rev. 11/17/2025), https://www.commerce.alaska.gov/web/Portals/5/pub/OnlineApp/NUAExamInstructions.pdf , read 2026-12-12. Register with Credentia; one FD-258 fingerprint card for a state and FBI check; certificates last two years and expire March 31 of even years.
- Alaska Board of Nursing, "New Certificate Holder Information" (Form 08-4227, Rev. 07/24/2025), https://www.commerce.alaska.gov/web/Portals/5/pub/nua4227.pdf , read 2026-12-12. Renewal: 24 contact hours of continuing education and 160 hours of paid aide work for a certificate held two years or more; 12 hours and 160 work hours if held one to two years; neither if held under one year. Records kept 4 years for audit. No fees were recorded from these pages.

## Law used in the Alaska questions

- Board rule 12 AAC 44.870 (Unprofessional conduct), https://regulations.justia.com/states/alaska/title-12/part-1/chapter-44/article-8/section-12-aac-44-870 , read 2026-12-12. (30) sharing or posting online any information about a patient without a legal duty to disclose (AKLAW-001); (5) improper disclosure of client information, except reports to the long-term care ombudsman or under AS 47.24.010 to 47.24.015 (AKLAW-002); (6) disregarding a client's rights and dignity because of social or economic status, personal traits or health condition (AKLAW-003); (7) neglecting or mistreating a client physically, emotionally or verbally (AKLAW-004); (28) accepting or relaying verbal or written orders from a health care provider (AKLAW-009).
- AS 47.24.010 (Persons required to report; reports of harm), https://law.justia.com/codes/alaska/title-47/chapter-24/section-47-24-010 , read 2026-12-12. Certified nurse aides (a)(15) and nursing home and health care facility employees (a)(4) with reasonable cause to believe a vulnerable adult suffers undue influence, abandonment, exploitation, abuse, neglect or self-neglect must report not later than 24 hours after first having cause, to the department's vulnerable adult centralized intake office (AKLAW-005).
- Board rule 12 AAC 44.815 (Issuance and renewal of certification), https://regulations.justia.com/states/alaska/title-12/part-1/chapter-44/article-8/section-12-aac-44-815 , read 2026-12-12. (c) at least 160 hours of paid aide work in the concluding two-year period (AKLAW-006); (d) an applicant short of 160 hours may not make up hours after lapse and must pass a competency evaluation under 12 AAC 44.850 (AKLAW-007); (e) exemption for a first certificate issued less than 12 months before renewal; (g) retraining if not paid as an aide in the period and training was over two years ago.
- Board rule 12 AAC 44.825 (Continuing education requirements), https://regulations.justia.com/states/alaska/title-12/part-1/chapter-44/article-8/section-12-aac-44-825 , read 2026-12-12. 24 contact hours each certification period; 12 hours at a first renewal after at least one year; none if certified under one year (AKLAW-008).
- AS 08.68.333 (Registry of certified nurse aides) and AS 08.68.334 (Grounds for denial, suspension, or revocation), in the Board's statutes and regulations book (Rev. 9/28/2025), https://www.commerce.alaska.gov/web/Portals/5/pub/NursingStatutes.pdf , read 2026-12-12. If the board finds an aide committed abuse, neglect or misappropriation of property in aide employment, it shall revoke the certification and record the finding in the registry; a hearing can remove a finding for mistaken identity or if it was set aside (AKLAW-010).

## National items checked against Alaska law

- The national bank's client rights and legal and ethical items are left out of the Alaska bank: the 10 Alaska items cover those areas from Alaska law instead.
- CNA-TEAM-016 (a new training program or competency exam after 24 consecutive months without paid work) is looser than Alaska: 12 AAC 44.815(c) and (d) require 160 paid hours in each two-year period, or a competency evaluation, and 815(g) requires retraining in some cases. Leave CNA-TEAM-016 out of the Alaska bank. CNA-TEAM-015 (12 in-service hours a year) agrees with the 24 hours each two years in 12 AAC 44.825. CNA-RTS-003 (no resident photo on social media) agrees with 12 AAC 44.870(30). The care-skill items are not changed by Alaska law.

## Official recheck for 2027

- 2027-01-01: Credentia Alaska handbook, https://kb-ak.credentia.com/en/article/exam-overview, and Alaska Board of Nursing form nua4227 and statutes PDF. 70 MC (10 pretest), 5 skills, 3 attempts, renewal March 31 of even years, 24 CE hours and 160 paid hours. Conclusion: unchanged. AS 47.24.010 not re-read.
