# Montana CNA exam (cna-mt): sources

State version `cna-mt` of the CNA family (`/cna/mt/*`, landing `/cna-practice-test/montana`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Montana bank is 72 questions: 62 national items reused from `tools/cna/national.json` (same wording, new ids `CNAMT-...`, `sourceQuestionId` set to the national id) and 10 original Montana items `CNAMT-MTLAW-001` to `-010`, written for Tigertest from the law below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/montana`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | D&S Diversified Technologies (Headmaster) gives the Montana nurse aide exams for Montana DPHHS | Montana DPHHS "Montana Nurse Aide Registry", https://dphhs.mt.gov/oig/Certification/cna |
| Format | Knowledge test of 72 multiple-choice questions in 90 minutes, plus a skill test of 3 or 4 tasks in 35 minutes | Headmaster Montana Nurse Aide Candidate Handbook, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf |
| Pass score | Knowledge test 75%; skill test needs every key step correct and at least 80% of steps | Headmaster Montana Nurse Aide Candidate Handbook, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf |
| Content areas | Of 72: nursing skills 11, infection control 11, safety 8, personal care 7, communication 6, care impaired 5, disease 5, rights 5, role 5, mental health 4, data 3, growth 2 | Headmaster Montana Nurse Aide Candidate Handbook, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf |
| Languages | English only; an English audio version of the knowledge test is available if requested before paying | Headmaster Montana Nurse Aide Candidate Handbook, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf |
| Retakes | Three attempts at each part within six months of finishing training; challenge candidates get one attempt, then must train | Headmaster Montana Nurse Aide Candidate Handbook, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf |
| Renewal | Certificates renew online only, through the BOUNDS portal, starting 90 days before expiry | Montana DPHHS "Montana Nurse Aide Registry", https://dphhs.mt.gov/oig/Certification/cna |

## Exam and certification (facts, landing and FAQ only)

- Montana DPHHS, Office of Inspector General, "Montana Nurse Aide Registry", https://dphhs.mt.gov/oig/Certification/cna , read 2026-12-12 (fetch tool served a stored copy dated 2026-12-09). Names D&S Diversified Technologies (Headmaster) as the exam provider and links its Montana page; renewals are online only through the BOUNDS portal and open 90 days before expiry; links the federal nurse aide rules (42 CFR 483 subpart D). It does not state a work-for-pay rule, in-service hours or a background check for aides, so those rows are left out.
- Headmaster (D&S Diversified Technologies), "MT CNA Home", https://www.hdmaster.com/testing/cnatesting/montana/MT_CNA_Home.htm , read 2026-12-12. Says Headmaster provides CNA testing for Montana and points to DPHHS for certification; links the candidate handbook "Effective February 2025".
- Headmaster, Montana Nurse Aide Candidate Handbook, Version 6, effective February 2025, https://hdmaster.com/assets/mt-cna-candidate-handbook.pdf , read 2026-12-12 (stored copy dated 2026-12-03; the first 100,000 of 120,000 characters were read). Knowledge test: 72 multiple-choice questions, 90 minutes, 75% to pass, English only, English audio version on request. Skill test: one mandatory first task plus 2 or 3 random tasks, 35 minutes. Three attempts within six months of training; challenge candidates one attempt. Content counts as in the table. The handbook does not mention unscored questions.

## Law used in the Montana questions

- Section 50-5-1104, MCA (Montana Code Annotated 2025), "Rights of long-term care facility residents", https://mca.legmt.gov/bills/mca/title_0500/chapter_0050/part_0110/section_0040/0500-0050-0110-0040.html , read 2026-12-12. (1) adopts the federal residents' rights for Medicare and Medicaid facilities by reference; (2)(d) residents may file grievances for themselves or others and the facility must have written procedures (MTLAW-002); (2)(g) prompt notice to the representative of a significant accident, unexplained absence or significant health change (MTLAW-005); (2)(i) privacy in the room, staff make reasonable efforts to announce themselves (MTLAW-001); (2)(l) reasonable safeguards for belongings and a means to safeguard small valuables (MTLAW-003); (2)(m) prompt investigation of a loss or theft, with results reported to the resident (MTLAW-004).
- Montana Vulnerable Adult Prevention of Abuse Act (Title 52, chapter 3, part 8, MCA), as published by Montana DPHHS (updated 2025), https://dphhs.mt.gov/assets/oig/LicensureBureau/MontanaVulnerableAdultPreventionofAbuseAct_updated2025.pdf , read 2026-12-12. 52-3-811: listed reporters, including facility staff, who know or have reasonable cause to suspect abuse, sexual abuse, neglect or exploitation must report (MTLAW-007); (1)(b) for a resident of a long-term care facility, to the long-term care ombudsman and the department; (1)(a) for others, to the department or the county attorney (MTLAW-006). 52-3-803(3) exploitation includes diverting a vulnerable adult's money by deception, duress, fraud, undue influence or intimidation; 52-3-803(7) neglect (MTLAW-010). 52-3-814(1) immunity for a required or authorized report unless materially false and in bad faith (MTLAW-008). 52-3-825(1)(a) purposely or knowingly failing to report is an offense (MTLAW-009).

## National items checked against Montana law

- The national bank's client rights and legal and ethical items are left out of the Montana bank: the 10 Montana items cover those areas from Montana law instead.
- No national care rule is changed by Montana law: section 50-5-1104(1), MCA, adopts the federal residents' rights by reference, so restraint, refusal and in-service items follow the federal rules the national bank uses. Montana's 21-day notice for an involuntary transfer or discharge (50-5-1104(2)(j)) was not used in a question, because the federal 30-day notice it adopts also applies to Medicare and Medicaid facilities.
