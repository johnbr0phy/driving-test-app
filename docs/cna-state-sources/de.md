# Delaware CNA exam (cna-de): sources

State version `cna-de` of the CNA family (`/cna/de/*`, landing `/cna-practice-test/delaware`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Delaware bank is 60 questions: 50 national items reused from `tools/cna/national.json` (same wording, new ids `CNADE-...`, `sourceQuestionId` set to the national id) and 10 original Delaware items `CNADE-DELAW-001` to `-010`, written for Tigertest from the code and regulation below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/delaware`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Prometric gives the Delaware nurse aide exam for the Delaware Division of Health Care Quality | Delaware DHCQ "CNA Registry", https://dhss.delaware.gov/dhcq/cna-registry/ |
| Format | Written test of 60 multiple-choice questions in 90 minutes, plus a clinical skills test of 5 skills in 31 to 40 minutes | Prometric Delaware Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf |
| Pass score | Written result is pass or fail with no numeric passing score published; all 5 skills must be passed | Prometric Delaware Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf |
| Content areas | Role of the nurse aide 18%, safety 18%, promotion of function and health 24%, basic nursing care 26%, specialized care 14% | Prometric Delaware Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf |
| Languages | English only; the written test can be taken orally (audio) if chosen on the application | Prometric Delaware Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf |
| Retakes | 3 attempts to pass both tests within 24 months of training; after that the training program must be repeated | Prometric Delaware Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf |
| Renewal | Every 24 months: 64 paid hours under a nurse's supervision and 24 CE hours, with 6 on dementia and 2 on abuse prevention | Delaware DHCQ "CNA Registry", https://dhss.delaware.gov/dhcq/cna-registry/ |

## Exam and certification (facts, landing and FAQ only)

- Delaware Division of Health Care Quality, "CNA Registry", https://dhss.delaware.gov/dhcq/cna-registry/ , read 2026-12-12. Candidates register with Prometric and take written and clinical skills tests; passing both adds the candidate to the CNA Registry. Renewal each 24-month period: at least 64 paid hours under a nurse's or physician's supervision and 24 CE hours through RELIAS, including 6 hours of dementia training and 2 hours of abuse, neglect and mistreatment prevention. Lapsed aides retake both tests. Fees: exam $115 to Prometric, renewal $25. Links the Prometric bulletin and the state CNA regulations.
- Prometric, "Delaware Nurse Aide", https://www.prometric.com/NurseAide/DE , read 2026-12-12. Says the Delaware Division of Long Term Care Residents Protection contracted with Prometric; links the Candidate Information Bulletin. The agency name on Prometric's page is the division's former name; the DHCQ page is the current agency page and also names Prometric, so the vendor agrees.
- Prometric, Delaware Nurse Aide Candidate Information Bulletin (dated July 18, 2018, still the bulletin Prometric's page links today), https://www.prometric.com/files/Nurse-Aide/DE_CNA_CIB.pdf , read 2026-12-12. Written 60 multiple-choice questions, 90 minutes; oral option chosen on the application; English only, no translators; clinical skills test 31 to 40 minutes, 3 assigned skills plus handwashing and indirect care, all 5 must pass. Content weights as in the table. 3 attempts within 24 months of training, then retraining; each retake needs a new application and fee.

## Law used in the Delaware questions

- Title 16, Section 1121 (Resident's rights), Delaware Code, https://delcode.delaware.gov/title16/c011/sc02/index.html , read 2026-12-12. (25) inspect records within 24 hours of an oral or written request (DELAW-001); (20) privacy in the room, staff knock before entering (DELAW-002); (18) a facility managing funds on signed written request keeps a monthly accounting and gives a quarterly statement (DELAW-003); (10) free from chemical and physical restraints used for discipline or convenience rather than medical need (DELAW-004).
- Title 16, Sections 1131 to 1136, Delaware Code, https://delcode.delaware.gov/title16/c011/sc03/index.html , read 2026-12-12. Section 1132(a): any facility employee, or any person who provides services to a patient or resident regularly or intermittently, with reasonable cause to believe abuse, neglect, mistreatment or financial exploitation occurred must report immediately by oral communication and in writing within 48 hours to the Department (DELAW-005, DELAW-006). Section 1132(b) fine for not reporting; Section 1135 good-faith immunity and no retaliation.
- 16 DE Admin. Code 3220, Training and Qualifications for Nursing Assistants and Certified Nursing Assistants (last amended 26 DE Reg. 107, 08/01/22), https://archive.regulations.delaware.gov/AdminCode/title16/Department%20of%20Health%20and%20Social%20Services/Division%20of%20Health%20Care%20Quality/3220.shtml , read 2026-12-12. Section 2.3: certification lasts 2 years; each 24 months, 64 hours of paid nursing-related services under a nurse's supervision (DELAW-007) and 24 CE hours including 6 hours of dementia training and 2 hours of abuse, neglect and mistreatment prevention (DELAW-008); 2.3.6 to 2.3.8 late renewal up to 30 days after expiration, then the certification lapses, the aide may not work as a CNA and must pass the competency test (DELAW-009); 5.3.4 a hearing request must be postmarked within 20 calendar days of the notice, and 5.3.5 the discipline is imposed if it is not (DELAW-010).

## National items checked against Delaware law

- The national bank's client rights and legal and ethical items are left out of the Delaware bank: the 10 Delaware items cover those areas from Delaware law instead.
- CNA-TEAM-016 (a new training program or competency exam after 24 consecutive months without paid work) is looser than Delaware: 3220 section 2.3 requires 64 paid hours in every 24-month period, and a CNA who misses it must pass the competency test again. Leave CNA-TEAM-016 out of the Delaware bank. CNA-TEAM-015 (12 in-service hours a year) agrees with the 24 hours each 24 months, though Delaware also fixes 6 dementia hours and 2 abuse prevention hours. The care-skill items are not changed by Delaware law.
