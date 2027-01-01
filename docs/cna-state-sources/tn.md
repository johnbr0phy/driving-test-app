# Tennessee CNA exam (cna-tn): sources

State version `cna-tn` of the CNA family (`/cna/tn/*`, landing `/cna-practice-test/tennessee`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Tennessee bank is 75 questions: 65 national items reused from `tools/cna/national.json` (same wording, new ids `CNATN-...`, `sourceQuestionId` set to the national id) and 10 original Tennessee items `CNATN-TNLAW-001` to `-010`, written for Tigertest from the law below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/tennessee`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Credentia is the nurse aide registry and testing vendor for the Tennessee Health Facilities Commission from June 1, 2026 | https://www.tn.gov/hfc/division-of-licensure-and-regulation/nurse-aide-information.html |
| Format | Knowledge test of 75 multiple-choice questions (10 unscored) in 2 hours, or an oral version, plus a skills evaluation of 5 skills in 30 minutes | https://kb-tn.credentia.com/en/article/exam-overview |
| Pass score | 70% or better on the knowledge portion (since December 9, 2026); all 5 skills must pass, with every bolded step done correctly | https://kb-tn.credentia.com/en/article/exam-overview |
| Content areas | Daily living 22%, basic nursing 35%, self-care 7%, mental health 8%, spiritual and cultural 2%, communication 7%, client rights 8%, legal and ethical 5%, care team 6% | https://kb-tn.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap-knowledge-oral-examination-content-outline |
| Retakes | 4 attempts at the knowledge test and 4 at the skills test; after the fourth failure or 2 years, the candidate must retrain | https://kb-tn.credentia.com/en/article/eligibility-criteria |
| Renewal | Certification lasts 24 months; renewal needs proof of at least 8 hours worked in a licensed or certified healthcare facility in that period | https://www.tn.gov/hfc/division-of-licensure-and-regulation/nurse-aide-information.html |

## Exam and certification (facts, landing and FAQ only)

- Tennessee Health Facilities Commission, "Nurse Aide", https://www.tn.gov/hfc/division-of-licensure-and-regulation/nurse-aide-information.html , read 2026-12-12. "Credentia will be the new Nurse Aide Registry and Testing vendor for the Health Facilities Commission" from June 1, 2026; 24-month certification renewed with proof of 8 hours worked in a licensed or certified facility (private duty, sitter, companion and private physician office work does not count); lapsed aides reinstate with 8 hours for each year or retrain and retest; exam must be passed within 24 months of training; Elderly or Vulnerable Abuse Registry.
- Tennessee Department of Health, "Nurse Aide Information", https://www.tn.gov/health/health-professionals/hcf-main/nai , read 2026-12-12. Older page that still names D&SDT-Headmaster (TMU) as the vendor; it carries the same 24-month and 8-hour renewal rule. The Health Facilities Commission page above is the current regulator's page and names Credentia, so the vendor row follows it. A Headmaster Tennessee handbook dated 1.2026 is still online at hdmaster.com; it was not used.
- Credentia, "Tennessee Nurse Aide" test-takers page, https://credentia.com/test-takers/tn/ , read 2026-12-12. Credentia platform for TN testing, renewal and registry; renewal needs at least one documented day (8 consecutive hours) of paid nurse aide work in an approved facility in the previous 24 months; former vendor accounts carry over.
- Credentia TN help center, "Introduction", https://kb-tn.credentia.com/en/article/introduction , read 2026-12-12. The Health Facilities Commission has contracted with Credentia to develop, score and report the competency exam.
- Credentia TN help center, "Exam Overview", https://kb-tn.credentia.com/en/article/exam-overview , read 2026-12-12. Knowledge test 75 multiple-choice questions with 10 experimental questions mixed in and not scored, 2 hours; oral version 75 questions read by a recorded voice, 2 hours; skills 5 randomly selected in 30 minutes; pass 75% on the knowledge portion. The page gives no languages, so no language row is set.
- Credentia TN help center, "The NNAAP Knowledge (or Oral) Examination", https://kb-tn.credentia.com/en/article/the-nnaap-knowledge-or-oral-examination , read 2026-12-12. Two hours; 75% to pass; the question count is printed as "seventy-five (85)".
- Credentia TN help center, 2024 NNAAP content outline, https://kb-tn.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap-knowledge-oral-examination-content-outline , read 2026-12-12. Says 75 scored items plus 10 pretest items, which disagrees with the Exam Overview (75 in total, 10 of them unscored). The format row and meta use the Exam Overview figure of 75; confirm before launch.
- Credentia TN help center, "Eligibility Criteria", https://kb-tn.credentia.com/en/article/eligibility-criteria , read 2026-12-12. E1 new aide within 24 months of training, E2 challenge, E3 reciprocity (no testing); 3 knowledge and 3 skills attempts, then retrain.

## Law used in the Tennessee questions

- Tenn. Comp. R. & Regs. 0720-18-.12 (Resident Rights, Health Facilities Commission nursing home rules), https://www.law.cornell.edu/regulations/tennessee/Tenn-Comp-R-Regs-0720-18-.12 , read 2026-12-12 (rule text as published; transferred from 1200-08-06 effective 7/1/2022). (1)(f) send and receive mail promptly and unopened (TNLAW-001); (1)(n) refuse treatment and be informed of the consequences (TNLAW-002); (1)(q) manage personal financial affairs, any request for assistance in writing (TNLAW-003); (1)(k) retain and use personal clothing and possessions as space permits (TNLAW-004); (1)(g) free from mental and physical abuse, the facility notifies the department within five working days and Adult Protective Services immediately under T.C.A. 71-6-103 (TNLAW-008); (1)(h) free from chemical and physical restraints.
- Tenn. Comp. R. & Regs. 0720-18-.15 (Nurse Aide Training and Competency Evaluation), https://www.law.cornell.edu/regulations/tennessee/Tenn-Comp-R-Regs-0720-18-.15 , read 2026-12-12. (3) a facility must not use any individual as a nurse aide for more than four months unless the name is on the Nurse Aide Registry (TNLAW-009); (3)(b) removal from the registry after 24 consecutive months without nursing or nursing related services; (4) a performance review at least every 12 months with in-service education.
- T.C.A. sections 71-6-103 and 71-6-110 (Adult Protection Act), Tennessee Department of Human Services copy of Title 71, Chapter 6, Part 1, https://www.tn.gov/content/dam/tn/human-services/documents/101305677_westlaw_-_24_full_text_items_for_tennessee_statutes_and_court_rules_part_1adult_protection_716.pdf , read 2026-12-12 (current through the 2024 session). 71-6-103(b)(1) any person, including a physician, nurse or social worker, with reasonable cause to suspect abuse, neglect or exploitation of an adult shall report (TNLAW-005); 71-6-103(c) an oral or written report immediately to the department upon knowledge (TNLAW-006); 71-6-105 good faith immunity; 71-6-110 failing to make reasonable efforts to report is a Class A misdemeanor (TNLAW-007).
- Tennessee Health Facilities Commission renewal rule, https://www.tn.gov/hfc/division-of-licensure-and-regulation/nurse-aide-information.html , read 2026-12-12. 24-month certification renewed with proof of at least 8 hours worked in a licensed or certified healthcare facility in the past 24 months (TNLAW-010).

## National items checked against Tennessee law

- The national bank's client rights and legal and ethical items are left out of the Tennessee bank: the 10 Tennessee items cover those areas from Tennessee law instead.
- The reused national items that touch Tennessee law agree with it: CNA-BNS-024 (side rails a resident cannot lower are a restraint) with rule 0720-18-.12(1)(h); CNA-EMH-018 (honor a refused shower, offer later and tell the nurse) with rule 0720-18-.12(1)(n). No national care-skill rule found that Tennessee law changes.

## Official recheck for 2027

- 2027-01-01: Credentia Tennessee handbook, https://kb-tn.credentia.com/en/article/exam-overview and /eligibility-criteria. Pass mark 70% from December 9, 2026; four attempts each at knowledge and skills; 75 MC (10 unscored), 2 hours, 5 skills in 30 minutes. Conclusion: pass mark and attempts changed.

## Official recheck for 2027

- 2027-01-01 (repair): Pass mark changed to 70 percent, in force since December 9 2026, and attempts to four of each part. Source: https://kb-tn.credentia.com/en/article/exam-overview
