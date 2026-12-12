# Oregon CNA exam (cna-or): sources

State version `cna-or` of the CNA family (`/cna/or/*`, landing `/cna-practice-test/oregon`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Oregon bank is 80 questions: 70 national items reused from `tools/cna/national.json` (same wording, new ids `CNAOR-...`, `sourceQuestionId` set to the national id) and 10 original Oregon items `CNAOR-ORLAW-001` to `-010`, written for Tigertest from the law below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/oregon`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | D&S Diversified Technologies (Headmaster) gives the Oregon nurse aide exam for the Oregon State Board of Nursing, scheduled through its TMU system | https://www.oregon.gov/osbn/Documents/Resource_CNAExamAppDirections.pdf |
| Format | Knowledge test of 80 multiple-choice questions in 90 minutes, plus a skills test of 3 or 4 tasks in 35 minutes | https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf |
| Pass score | 73% or better on the knowledge test; on the skills test, all key steps and at least 80% of other steps in each task | https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf |
| Content areas | Questions per area: basic nursing skills 10, infection control 10, personal care 10, data collection 9, client rights 8, communication 8, mental health 6, role 6, disease 5, care impaired 4, safety 4 | https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf |
| Languages | English only; an audio version is available if requested when applying to the Board | https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf |
| Retakes | No limit on attempts after training; each retest is paid to OSBN before it can be scheduled | https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf |
| Renewal | Certificate valid two years; two hours of cultural competency continuing education every 48 months | https://secure.sos.state.or.us/oard/displayDivisionRules.action?selectedDivision=3941 |
| Background check | Fingerprints taken by Fieldprint for an FBI check, after the application is filed | https://www.oregon.gov/osbn/Documents/Resource_CNAExamAppDirections.pdf |

## Exam and certification (facts, landing and FAQ only)

- Oregon State Board of Nursing, "CNA Exam Application Directions" (as of 12-31-25), https://www.oregon.gov/osbn/Documents/Resource_CNAExamAppDirections.pdf , read 2026-12-12. Candidates schedule the written/knowledge and manual/skills tests through TMU at https://or.tmutest.com/ ; retests are bought through the OSBN portal (knowledge retest $25, skills retest $45, fees not used in questions); fingerprints by Fieldprint, FBI results up to 4 weeks.
- D&S Diversified Technologies (Headmaster), Oregon TMU site, https://or.tmutest.com/ , read 2026-12-12. Oregon testing portal, phone 1-800-393-8664; no format details on the page.
- D&S Diversified Technologies (Headmaster), Oregon Nurse Aide Candidate Handbook, https://hdmaster.com/assets/or-na-candidate-handbook-10.19.26.pdf , read 2026-12-12. The file name is dated 10.19.26 and the text calls itself Version 20.0 (February 2026), with skill edits effective April 13, 2026; the Headmaster Oregon page calls it updated July 2026. Knowledge test 80 multiple-choice in 90 minutes, pass 73%; audio option by request to OSBN at extra cost; English only; outline counts as in the table; skills 3 or 4 tasks in 35 minutes; no limit on attempts after training, applications expire after one year; reinstatement candidates expired over two years get one attempt, then must retrain.
- Oregon State Board of Nursing, "Laws and Rules", https://www.oregon.gov/osbn/Pages/laws-rules.aspx , read 2026-12-12. Links Division 61, 62 and 63 rules and ORS 678.
- Oregon State Board of Nursing, "Division 62 Change Advisory" (rules effective January 1, 2026), https://www.oregon.gov/osbn/Documents/Resource_Div62_ChangeAdvisory12-31-25.pdf , read 2026-12-12. Removed the 400 paid work hour requirement for renewal; renamed reactivation to reinstatement for certificates expired over 90 days; added continuing education.
- Oregon State Board of Nursing, "Notice of Proposed Rulemaking, Division 62" (hearing July 21, 2026), https://www.oregon.gov/osbn/Documents/Notice_Div62_RuleHearing07-21-26.pdf , read 2026-12-12. Proposed the renewal, CE and reinstatement text that the current rules (effective 9/1/2026) now carry.

## Law used in the Oregon questions

- OAR 411-085-0310 (Residents' Rights: Generally), Oregon Department of Human Services nursing facility rules, https://www.oregon.gov/odhs/rules-policy/apdrules/411-085.pdf , read 2026-12-12. (13) communicate privately and send and receive personal mail unopened (ORLAW-001); (7) chemical and physical restraints only to ensure physical safety, only on a physician's order, never for discipline or convenience (ORLAW-002); (5) refuse any medication, treatment, care or experimental research unless found legally incapable (ORLAW-003); (10) voice grievances without fear of restraint, interference, coercion, discrimination or reprisal, and (20) no retaliation by raising charges or cutting services (ORLAW-004).
- OAR 411-085-0360 (Abuse), same document, https://www.oregon.gov/odhs/rules-policy/apdrules/411-085.pdf , read 2026-12-12. (2) nursing facility employees must report; (3)(a) the facility immediately notifies the Department, its local designee or law enforcement, and a physical injury of unknown cause is reported to the Department as suspected abuse unless an immediate investigation reasonably concludes otherwise (ORLAW-010); (3)(b) law enforcement first when abuse is believed to be a crime; (6) no retaliation and good faith immunity.
- OAR chapter 851, division 62 (certification of nursing assistants), https://secure.sos.state.or.us/oard/displayDivisionRules.action?selectedDivision=3941 , read 2026-12-12. 851-062-0070(1) a certificate is valid for two years from the date it is issued (ORLAW-005); (2)(c) two hours of cultural competency CE every 48 months; (4) once expired for more than 90 days, the person must apply for reinstatement (ORLAW-006); 851-062-0071 reinstatement; 851-062-0012 the CNA Registry lists findings of resident abuse, neglect or misappropriation of resident property. Rules effective 9/1/2026 (BN 5-2026). The removal of the old 400-hour rule is from the Board's change advisory above.
- OAR chapter 851, division 63 (standards and authorized duties for CNAs), https://secure.sos.state.or.us/oard/displayDivisionRules.action?selectedDivision=3942 , read 2026-12-12. 851-063-0021(1) follow the plan of care as directed and supervised by the licensed nurse; a CNA may not work independently (ORLAW-007); 851-063-0090(8)(i) soliciting or borrowing money, materials or property from a client is conduct unbecoming a nursing assistant (ORLAW-008); also (3)(h) and (8)(f) and (g) failing to report abuse through workplace channels or to the state agency.
- ORS chapter 124 (elder abuse reporting), https://www.oregonlegislature.gov/bills_laws/ors/ors124.html , read 2026-12-12 (2025 edition). 124.050(9)(b) public or private officials include nurse's aides; 124.060 report when there is reasonable cause to believe a person 65 or older was abused; 124.065 an oral report immediately by telephone or otherwise to the local Department of Human Services office or law enforcement (ORLAW-009); 124.075 good faith immunity.

## National items checked against Oregon law

- The national bank's client rights and legal and ethical items are left out of the Oregon bank: the 10 Oregon items cover those areas from Oregon law instead.
- The reused national items that touch Oregon law agree with it: CNA-BNS-024 (side rails a resident cannot lower are a restraint) with OAR 411-085-0310(7); CNA-EMH-018 (honor a refused shower, offer later and tell the nurse) with 411-085-0310(5) and 851-063-0021(2). No national care-skill rule found that Oregon law changes.
