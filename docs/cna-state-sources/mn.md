# Minnesota CNA exam (cna-mn): sources

State version `cna-mn` of the CNA family (`/cna/mn/*`, landing `/cna-practice-test/minnesota`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Minnesota bank is 70 questions: 60 national items reused from `tools/cna/national.json` (same wording, new ids `CNAMN-...`, `sourceQuestionId` set to the national id) and 10 original Minnesota items `CNAMN-MNLAW-001` to `-010`, written for Tigertest from the statutes below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/minnesota`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | D&S Diversified Technologies (Headmaster) gives the Minnesota nursing assistant test for the Minnesota Department of Health, on its platform since February 1, 2022 | https://www.health.state.mn.us/facilities/providers/nursingassistant/testing.html |
| Format | Knowledge test of 70 multiple-choice questions in two hours, plus a skills test of 3 or 4 tasks in 30 minutes | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |
| Pass score | 74% on the knowledge test; on the skills test, every key step and 80% of other steps in each task | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |
| Content areas | Questions per area: basic nursing 15, infection 8, safety 8, care impaired 6, resident rights 5, role 5, aging 4, communication 4, data 4, disease 4, personal care 4, mental health 3 | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |
| Languages | English, Spanish, Somali and Hmong; an audio version is available | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |
| Retakes | 4 knowledge attempts and 3 skills attempts within 24 months of training; after that, another MDH-approved training program | https://www.health.state.mn.us/facilities/providers/nursingassistant/testing.html |
| Renewal | At least 8 paid hours of nursing assistant work every 24 months; a 24-month gap in work means expired status | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |
| Background check | Background studies are run by the Minnesota Department of Human Services, not the registry | https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf |

## Exam and certification (facts, landing and FAQ only)

- Minnesota Department of Health, "Nurse Aide Registry: Testing", https://www.health.state.mn.us/facilities/providers/nursingassistant/testing.html , read 2026-12-12. MDH chose D&SDT-Headmaster as test contractor, testing on its platform from Feb. 1, 2022; Minnesota State Colleges and Universities runs test sites on that platform; 70 questions; pass 52 correct (74%) from August 5, 2024; 4 knowledge and 3 skills attempts within 24 months of training completion (or of the first attempt for challenge candidates); Spanish, Somali and Hmong knowledge testing. The page gives no official time limit (only an average completion time); the time comes from the handbook.
- Minnesota Department of Health, "Nurse Aide Registry", https://health.state.mn.us/facilities/providers/nursingassistant/index.html , read 2026-12-12. The registry lists nurse aides with substantiated findings of abuse, neglect and theft.
- D&S Diversified Technologies (Headmaster), Minnesota CNA page, https://hdmaster.com/minnesota/minnesota-cna , read 2026-12-12. Links the current handbook (updated October 2026) and a handbook effective January 1, 2027.
- D&S Diversified Technologies, Minnesota Nurse Aide Candidate Handbook (October 2026), https://hdmaster.com/assets/mn-na-candidate-handbook-10.2026.pdf , read 2026-12-12. 70 multiple-choice in two hours, pass 74%, audio option, English, Spanish, Somali and Hmong; outline counts as in the table; skills 3 or 4 tasks in 30 minutes; attempts as above; facilities may not employ a student as an aide after 4 knowledge or 3 skills failures; 8 paid hours every 24 months to stay active; background studies through DHS. Fees are in the handbook and are not used in questions.
- D&S Diversified Technologies, Minnesota Candidate Handbook effective January 1, 2027 (Version 9.1), https://hdmaster.com/assets/mn-cna-candidate-handbook-1.2027-with-edits.pdf , read 2026-12-12. Same knowledge test (70 questions, two hours, 74%, same outline); edits are to skill task steps.

## Law used in the Minnesota questions

- Minnesota Statutes, section 144.651 (Health Care Bill of Rights), https://www.revisor.mn.gov/statutes/cite/144.651 , read 2026-12-12. Subd. 21 personal mail sent without interference and received unopened unless medically or programmatically contraindicated and documented (MNLAW-001); subd. 12 competent patients and residents have the right to refuse treatment (MNLAW-002); subd. 25 competent residents may manage their personal financial affairs (MNLAW-003); subd. 23 residents shall not perform labor or services for the facility unless therapeutic and goal-related in the medical record (MNLAW-004); subd. 20 voice grievances and recommend changes in policies and services (MNLAW-005); also subd. 14 free from nontherapeutic chemical and physical restraints, subd. 15 treatment privacy.
- Minnesota Statutes, section 626.557 (Vulnerable Adults Act, reporting), https://www.revisor.mn.gov/statutes/cite/626.557 , read 2026-12-12. Subd. 3 and 4 a mandated reporter shall immediately report to the common entry point (MNLAW-006); subd. 4a a mandated reporter may report internally, the facility stays responsible for the immediate report and gives the reporter written notice within two working days of whether it reported (MNLAW-008); 4a(d) no retaliation against a mandated reporter; subd. 7 liability for failing to report.
- Minnesota Statutes, section 626.5572 (definitions), https://www.revisor.mn.gov/statutes/cite/626.5572 , read 2026-12-12. Subd. 10 "immediately" means as soon as possible, but no longer than 24 hours from initial knowledge (MNLAW-007); subd. 16 mandated reporter includes an employee or person providing services in a facility (MNLAW-009); subd. 21 vulnerable adult includes a resident of a facility.
- Minnesota Statutes, section 144A.61 (nursing assistant training), https://www.revisor.mn.gov/statutes/cite/144A.61 , read 2026-12-12. Subd. 6a training and competency evaluation completed within four months from the date of employment (MNLAW-010); subd. 3a written test available in other commonly spoken languages.

## National items checked against Minnesota law

- The national bank's client rights and legal and ethical items are left out of the Minnesota bank: the 10 Minnesota items cover those areas from Minnesota law instead.
- No national care-skill rule found that Minnesota law changes. Minnesota's report path (common entry point, or internal report under s. 626.557 subd. 4a) means any reused national item that has the aide report suspected abuse to the nurse or supervisor still fits Minnesota law.
