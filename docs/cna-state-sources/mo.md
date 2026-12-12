# Missouri CNA exam (cna-mo): sources

State version `cna-mo` of the CNA family (`/cna/mo/*`, landing `/cna-practice-test/missouri`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Missouri bank is 75 questions: 65 national items reused from `tools/cna/national.json` (same wording, new ids `CNAMO-...`, `sourceQuestionId` set to the national id) and 10 original Missouri items `CNAMO-MOLAW-001` to `-010`, written for Tigertest from the statutes and rules below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/missouri`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | D&S Diversified Technologies (Headmaster) gives the Missouri CNA exam for the Department of Health and Senior Services | https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf |
| Format | Knowledge test of 75 multiple-choice questions in 60 minutes, plus a skills test of 3 or 4 tasks in 30 minutes | https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf |
| Pass score | 80% on the knowledge test; on the skills test, every key step and 80% of other steps in each task | https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf |
| Content areas | Questions per area: safety 9, basic nursing 8, infection 8, personal care 8, communication 6, disease 6, mental health 6, aging 5, care impaired 5, resident rights 5, role 5, data 4 | https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf |
| Languages | English or Spanish; an audio version is available | https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf |
| Retakes | Two retakes within 90 calendar days of the first exam; after a third failure the whole basic course must be taken again | https://www.sos.mo.gov/cmsimages/adrules/csr/current/19csr/19c30-84.pdf |
| Renewal | Proof of at least one day (8 hours) of paid nursing work in each 24-month period keeps active status | https://www.sos.mo.gov/cmsimages/adrules/csr/current/19csr/19c30-84.pdf |
| Background check | Before a new hire has resident contact, the provider requests a criminal background check and checks the employee disqualification list | https://revisor.mo.gov/main/OneSection.aspx?section=192.2495 |

## Exam and certification (facts, landing and FAQ only)

- Missouri DHSS, "Certified Nurse Assistant (CNA)", https://www.dhss.mo.gov/CNARegistry/cna.php , read 2026-12-12. Course of 75 classroom hours and 100 on-the-job hours, then a two-part final exam (written or oral, and practicum); test requests go to Headmaster at least 14 days before the test event; DHSS and Headmaster are the contacts; a challenge candidate gets one attempt.
- D&S Diversified Technologies (Headmaster), Missouri CNA page, https://hdmaster.com/missouri/missouri-cna , read 2026-12-12. Headmaster partners with DHSS for testing and registry services; links the current handbook and one effective January 1, 2027.
- D&S Diversified Technologies, Missouri Nurse Aide Candidate Handbook (Version 15.0, September 2026), https://hdmaster.com/assets/mo-cna-candidate-handbook-10.19.26.pdf , read 2026-12-12. 75 multiple-choice in 60 minutes, pass 80%, audio for the first 67 questions, English and Spanish only; outline counts as in the table; skills 3 or 4 tasks in 30 minutes; three attempts, retakes within 90 days; renewal every 24 months with 8 consecutive paid hours; no such work in 24 months means passing both parts again. Fees are in the handbook and are not used in questions.
- D&S Diversified Technologies, Missouri Candidate Handbook effective January 1, 2027 (Version 16.0), https://hdmaster.com/assets/mo-cna-candidate-handbook-1.1.2027.pdf , read 2026-12-12. Same knowledge test (75 questions, 60 minutes, 80%, English and Spanish) and same retake rule.

## Law used in the Missouri questions

- Section 198.088, RSMo (residents' rights), https://revisor.mo.gov/main/OneSection.aspx?section=198.088 , read 2026-12-12. (6)(k) send and receive personal mail unopened (MOLAW-001); (6)(g) free from chemical and physical restraints except as part of a total program of care, when authorized in writing by a physician for a specified period, or in an emergency by designated professional personnel who promptly tell the physician, using the least restrictive device (MOLAW-002); (6)(n) privacy for spouse visits and married residents may share a room (MOLAW-003); (6)(j) not required to perform services for the facility (MOLAW-004); also (6)(c) right to refuse treatment and (6)(f) manage personal financial affairs.
- Section 198.070, RSMo (abuse and neglect reports), https://revisor.mo.gov/main/OneSection.aspx?section=198.070 , read 2026-12-12. 198.070.1 a long-term care facility employee with reasonable cause to believe a resident has been abused or neglected shall immediately report or cause a report to be made to the department (MOLAW-005); 198.070.3 knowingly failing to report is a class A misdemeanor, and 198.070.4 an administrator who knowingly conceals abuse or neglect causing death or serious injury commits a class E felony (MOLAW-006); 198.070.11 no retaliation; 198.070.13 employee disqualification list.
- Section 198.082, RSMo (nursing assistant training), https://revisor.mo.gov/main/OneSection.aspx?section=198.082 , read 2026-12-12. Training completed within four months of employment, enrolling in the first program that starts within 90 days of hire; at least 75 classroom hours and 100 hours of supervised on-the-job training (MOLAW-007).
- 19 CSR 30-84.010 (Nursing Assistant Training Program), https://www.sos.mo.gov/cmsimages/adrules/csr/current/19csr/19c30-84.pdf , read 2026-12-12. (7) completion within four months of employment (MOLAW-007); (17)(D) two retakes within 90 calendar days, then the entire basic course; (18)(B) documentation of at least one day (8 hours) of nursing work in each 24-consecutive-month period to stay active (MOLAW-008); (18)(C) inactive under five years without such proof must challenge the final exam; (18)(D) inactive over five years must complete the entire basic course (MOLAW-009).
- Section 192.2495, RSMo (background checks), https://revisor.mo.gov/main/OneSection.aspx?section=192.2495 , read 2026-12-12. 192.2495.3 before a new hire has contact with patients or residents, the provider requests a criminal background check and asks the department whether the person is on the employee disqualification list (MOLAW-010); 192.2495.5 the applicant discloses criminal history; 192.2495.6 knowingly failing to disclose is a class A misdemeanor.

## National items checked against Missouri law

- The national bank's client rights and legal and ethical items are left out of the Missouri bank: the 10 Missouri items cover those areas from Missouri law instead.
- No national care-skill rule found that Missouri law changes. Missouri's restraint rule (s. 198.088(6)(g): written physician authorization for a set period, or an emergency) agrees with any reused national item that says a restraint needs an order.
