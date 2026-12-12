# Nevada CNA exam (cna-nv): sources

State version `cna-nv` of the CNA family (`/cna/nv/*`, landing `/cna-practice-test/nevada`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Nevada bank is 75 questions: 65 national items reused from `tools/cna/national.json` (same wording, new ids `CNANV-...`, `sourceQuestionId` set to the national id) and 10 original Nevada items `CNANV-NVLAW-001` to `-010`, written for Tigertest from the statutes and rules below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/nevada`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | D&S Diversified Technologies (Headmaster) gives the Nevada nursing assistant exam for the Nevada State Board of Nursing, since July 1, 2026 | https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf |
| Format | Knowledge test of 75 multiple-choice questions in 60 minutes (audio version on request), plus a skills test of 3 or 4 tasks in 30 minutes | https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf |
| Pass score | 80% or better on the knowledge test; on each skill task, all key steps and 80% of the other steps | https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf |
| Content areas | Questions per area: safety 9, infection control 9, basic nursing 9, role 8, personal care 7, client rights 6, care impaired 6, communication 5, data 5, mental health 4, disease 4, restorative 3 | https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf |
| Retakes | Three attempts to pass each part within 1 year of finishing training; after 3 failures, training must be taken again | https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf |
| Renewal | Certificate renews every 2 years on the holder's birthday, with 24 hours of continuing training and 40 hours of supervised work in those 2 years | https://www.leg.state.nv.us/nAC/NAC-632.html |
| Background check | Fingerprints for a Nevada Department of Public Safety and FBI check; no permanent certificate until the reports arrive | https://nevadanursingboard.org/wp-content/uploads/2023/11/CNA-Exam-Instructions.pdf |

## Exam and certification (facts, landing and FAQ only)

- Nevada State Board of Nursing, minutes of the May 2026 board meeting, https://nevadanursingboard.org/wp-content/uploads/2026/07/May-2026-Board-Meeting-Mins-05.26-FINAL.pdf , read 2026-12-12. The CNA state test vendor RFP was completed and approved by the Board of Examiners; Headmaster takes over from Credentia starting July 1, 2026.
- Nevada State Board of Nursing, September 2026 board agenda, https://nevadanursingboard.org/wp-content/uploads/2026/09/September-2026-NSBN-Agenda-FINAL.pdf , read 2026-12-12. Item C.13 names Headmaster as the new CNA test vendor; item C.12 reviews Credentia second quarter and Headmaster third quarter 2026 pass rates.
- D&S Diversified Technologies (Headmaster), Nevada CNA page, https://hdmaster.com/testing/cnatesting/nevada/NV_CNA_Home.htm , read 2026-12-12. Headmaster is approved by NSBN to provide CNA testing; links the current handbook.
- D&S Diversified Technologies, Nevada Nursing Assistant Candidate Handbook (Version 2.0, October 19, 2026), https://hdmaster.com/assets/nv-candidate-handbook-10.19.26-%281%29.pdf , read 2026-12-12. 75 multiple-choice questions in 60 minutes, pass 80%, audio version on request; skills 3 or 4 tasks in 30 minutes, all key steps and 80% of other steps; 3 attempts within 1 year of training, then retrain; outline counts as in the table (they total 75). Fees are in the handbook and are not used in questions. No language list beyond the audio option was found.
- Credentia, Nevada test-taker page, https://credentia.com/test-takers/nv/ , and help center, https://kb-nv.credentia.com/en/article/introduction , read 2026-12-12 (stored copies of unknown date). Both still describe the NNAAP exam for Nevada (70 questions). They conflict with the Board's own minutes and agenda above, which say Headmaster replaced Credentia on July 1, 2026, so they are not used for any fact.
- Nevada State Board of Nursing, "CNA Exam Instructions" (rev. 11/2023), https://nevadanursingboard.org/wp-content/uploads/2023/11/CNA-Exam-Instructions.pdf , read 2026-12-12. Apply through the Nevada Nurse Portal; proof of an approved training program, applying within one year of completing it; pass the clinical and knowledge exams; fingerprint card or electronic submission, and no permanent certificate until the DPS and FBI reports arrive. Names no vendor.
- Nevada State Board of Nursing, "CNA Endorsement Instructions" (rev. 9/2026), https://nevadanursingboard.org/wp-content/uploads/2026/09/CNA-Endorsement-Instructions.pdf , read 2026-12-12. The Board sends no renewal notices; the holder tracks the expiration date.

## Law used in the Nevada questions

- NRS chapter 449A (rights of patients), https://www.leg.state.nv.us/nrs/NRS-449A.html , read 2026-12-12. NRS 449A.112(1)(b) refuse treatment to the extent permitted by law and be informed of the consequences (NVLAW-001); NRS 449A.112(2) consent needed before anyone not directly involved in care is present at an examination or treatment (NVLAW-002); NRS 449A.114 written notice to the patient and the State Long-Term Care Ombudsman at least 30 calendar days before a transfer or discharge from a skilled nursing, intermediate care or group residential facility, with a meeting with the administrator offered within 10 days (NVLAW-003); NRS 449A.106(9) receive visitors of the patient's choosing within reasonable restrictions as to time and place (NVLAW-004).
- NRS 200.5093 (reports of abuse, neglect, exploitation, isolation or abandonment of older or vulnerable persons), official chapter https://www.leg.state.nv.us/NRS/NRS-200.html (the official page was cut off before this section; the text was read at https://nevada.public.law/statutes/nrs_200.5093 ), read 2026-12-12. (4)(i) anyone who maintains or is employed by a care facility must report; (1)(b) as soon as reasonably practicable but not later than 24 hours after knowing or having reasonable cause to believe (NVLAW-005); (1)(a) to a local office of the Aging and Disability Services Division, a police department or sheriff's office, or the designated toll-free telephone service (NVLAW-006); (9) knowingly and willfully violating the section is a misdemeanor.
- NAC chapter 632, https://www.leg.state.nv.us/nAC/NAC-632.html , read 2026-12-12. NAC 632.192(5) after the first period, each certificate expires biennially on the holder's birthday (NVLAW-010); NAC 632.193(1)(a) 24 hours of continuing training in the 2 years before renewal (NVLAW-007); NAC 632.193(1)(b) at least 40 hours of employment as a nursing assistant under direct supervision of an RN or LPN in the 2 years before renewal (NVLAW-008); NAC 632.249(1) a CNA's name tag shows first name, last initial and title, legible from at least 3 feet (NVLAW-009). NAC 632.193 also checked at https://www.law.cornell.edu/regulations/nevada/NAC-632-193 .
- NRS chapter 632, https://www.leg.state.nv.us/NRS/NRS-632.html , read 2026-12-12. NRS 632.125(2) a medical facility checks with the Board before hiring a nursing assistant or trainee; NRS 632.0168 a trainee is a person in a training program or awaiting exam results. Background only; no item uses it.

## National items checked against Nevada law

- The national bank's client rights and legal and ethical items are left out of the Nevada bank: the 10 Nevada items cover those areas from Nevada law instead.
- No national care-skill rule found that Nevada law changes. Nevada's 24-hour abuse report deadline (NRS 200.5093(1)(b)) is a hard outer limit; a reused national item that says to report abuse right away to the nurse agrees with it.
