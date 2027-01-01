# Florida CNA exam (cna-fl): sources

State version `cna-fl` of the CNA family (`/cna/fl/*`, landing `/cna-practice-test/florida`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Florida bank is 60 questions: 53 national items reused from `tools/cna/national.json` (same wording, new ids `CNAFL-...`, `sourceQuestionId` set to the national id) and 7 original Florida items `CNAFL-FLLAW-001` to `-007`, written for Tigertest from the statutes below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/florida`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Prometric gives the Florida nurse aide exam for the Florida Board of Nursing | Florida Board of Nursing "Certified Nursing Assistant", https://floridasnursing.gov/?p=841 |
| Format | Written test of 60 multiple-choice questions in 90 minutes, plus a skills test of 5 skills | Prometric Florida Nurse Aide Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf |
| Pass score | Each part is scored pass or fail; no numeric passing score is published | Prometric Florida Nurse Aide Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf |
| Content areas | Role of the nurse aide 20%, safety 22%, promotion of function and health 20%, basic nursing care 24%, specialized care 14% | Prometric Florida Nurse Aide Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf |
| Languages | English or Spanish; an oral (audio) version is available on request | Prometric Florida Nurse Aide Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf |
| Retakes | Each retake needs a new application and fee; after 3 failed attempts, an approved training program must be completed first | Prometric Florida Nurse Aide Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf ; section 464.203(2), Florida Statutes |
| In-service | 24 hours of in-service training each two-year renewal period | Florida Board of Nursing "CNA Renewal", https://floridasnursing.gov/certified-nursing-assistant-renewal/ |
| Background check | Level II background screening with fingerprints taken by Livescan | Florida Board of Nursing "Certified Nursing Assistant", https://floridasnursing.gov/?p=841 |

## Exam and certification (facts, landing and FAQ only)

- Florida Board of Nursing, "Certified Nursing Assistant", https://floridasnursing.gov/?p=841 , read 2026-12-12. Prometric gives the exam; written part of 60 multiple-choice questions in 90 minutes with oral or Spanish on request, plus a skills part; after 3 failures an approved training program is required; applicants without a program need a high school diploma or equivalent or to be 18; Level II screening by Livescan.
- Prometric, "Florida Nurse Aide", https://www.prometric.com/exams/nurseaide-fl/ , and the Candidate Information Bulletin, https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf (Rev. 11012025), read 2026-12-12. Written: 60 multiple-choice, 90 minutes, English and Spanish, audio available, pass or fail with no numeric score. Outline weights as in the table. Skills: 5 skills in about 31 to 40 minutes, every skill must pass. Fees: both parts $155, written only $35, skills only $120. A retake needs a new application.
- Florida Board of Nursing, "Certified Nursing Assistant Renewal", https://floridasnursing.gov/certified-nursing-assistant-renewal/ , read 2026-12-12. Certificates renew every two years (May 31). 24 hours of in-service before renewal; topics include infection control, domestic violence, documentation, resident rights, communicating with cognitively impaired clients, CPR and medical error prevention.

## Law used in the Florida questions

- Section 464.203, Florida Statutes, https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0464/Sections/0464.203.html , read 2026-12-12. (2) three failures require an approved training program; (3) oral exam on request; (5) 24 consecutive months without paid nursing-related services require a new training and competency evaluation program or a new competency evaluation program (FLLAW-001); (7) 24 hours of in-service each biennium (FLLAW-002).
- Section 400.211, Florida Statutes, https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0400/Sections/0400.211.html , read 2026-12-12. (2) a nursing home may employ an uncertified person for a single consecutive 4-month period (FLLAW-003).
- Section 415.1034, Florida Statutes, https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0415/Sections/0415.1034.html , read 2026-12-12. Nursing home staff who know or suspect abuse, neglect or exploitation of a vulnerable adult must report immediately to the central abuse hotline (FLLAW-004). Florida DCF "How to Report Adult Abuse", https://www.myflfamilies.com/services/abuse/adult-protective-services/how-report-adult-abuse , gives the hotline 1-800-96-ABUSE.
- Section 400.022, Florida Statutes, https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0400/Sections/0400.022.html , read 2026-12-12. (1)(b) unopened mail (FLLAW-005); (1)(o) restraints only when authorized in writing by a physician for a specified and limited period, or in an emergency, never for discipline or convenience (FLLAW-006); (1)(k) the right to refuse treatment and be told the consequences, with the refusal documented (FLLAW-007).

## National items checked against Florida law

- The national bank's client rights and legal and ethical items are left out of the Florida bank: the 7 Florida items cover those areas from Florida law instead.
- The reused national items that touch Florida law agree with it: CNA-BNS-024 (side rails that keep a resident in bed are a restraint and need an order) with s. 400.022(1)(o); CNA-EMH-018 (honor a refused shower, offer again and tell the nurse) with s. 400.022(1)(k). The rest are care skills (infection control, vital signs, positioning, nutrition, communication) that Florida law does not change.

## Official recheck for 2027

- 2027-01-01: Prometric Florida CNA Candidate Information Bulletin (Rev. 11012025), https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf. 60 MC, 90 min, weights 20/22/20/24/14, 3 attempts. F.S. 464.203 and 400.211 also read. Conclusion: unchanged.
