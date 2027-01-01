# Washington CNA exam (cna-wa): sources

State version `cna-wa` of the CNA family (`/cna/wa/*`, landing `/cna-practice-test/washington`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Washington bank is 70 questions: 60 national items reused from `tools/cna/national.json` (same wording, new ids `CNAWA-...`, `sourceQuestionId` set to the national id) and 10 original Washington items `CNAWA-WALAW-001` to `-010`, written for Tigertest from the law below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/washington`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Credentia gives the knowledge (written or oral) test; the skills test is scheduled through the training program or the Department of Health | Washington State Board of Nursing "NAC exam", https://nursing.wa.gov/NAC-exam |
| Format | Written test of 70 multiple-choice questions in 2 hours, plus a skills test of 5 skills in 35 minutes | Credentia Washington "Types of Examination", https://kb-wa.credentia.com/en/article/types-of-examination |
| Pass score | No numeric passing score is published; each skill must meet its step standard with no missed critical steps | Washington State Board of Nursing Nursing Assistant Handbook (July 2026), https://nursing.wa.gov/sites/default/files/2025-11/Nursing-Assistant-Certified-Candidate-Handbook_0.pdf |
| Content areas | Daily living 22%, basic nursing 35%, self-care 7%, mental health 8%, spiritual and cultural 2%, communication 7%, client rights 8%, legal and ethical 5%, care team 6% | NCSBN 2024 NNAAP Written (Oral) Content Outline, https://Www.Ncsbn.org/public-files/2024_nnaap_content_outline.pdf |
| Languages | Online test in English; an oral version is available in English, or in Spanish with answer options in English | Washington State Board of Nursing Nursing Assistant Handbook (July 2026), https://nursing.wa.gov/sites/default/files/2025-11/Nursing-Assistant-Certified-Candidate-Handbook_0.pdf |
| Retakes | 4 attempts at each part; after the 4th failure the candidate must complete another training program | Washington State Board of Nursing Nursing Assistant Handbook (July 2026), https://nursing.wa.gov/sites/default/files/2025-11/Nursing-Assistant-Certified-Candidate-Handbook_0.pdf |
| Renewal | Certification renews every year before the birthday | Credentia "FAQ for Washington state", https://kb-wa.credentia.com/en/article/faqfrequently-asked-questions-for-washington-state |
| In-service | 12 hours of continuing education by the birthday each year | WAC 388-112A-0611, https://lawfilesext.leg.wa.gov/Law/WAC/WAC%20388%20%20TITLE/WAC%20388%20-112A%20CHAPTER/WAC%20388%20-112A-0611.htm |

## Exam and certification (facts, landing and FAQ only)

- Washington State Board of Nursing, "NAC exam", https://nursing.wa.gov/NAC-exam , read 2026-12-12. Two parts: an in-person skills test first, then an online (or oral) knowledge test registered on the Credentia website. Skills test scheduled through the training program, or by email to the Department of Health for other routes. Knowledge test fee $55. Route E8 (OBRA re-activation) gets only one attempt.
- Washington State Board of Nursing, Nursing Assistant Handbook (DOH 669-453, July 2026), https://nursing.wa.gov/sites/default/files/2025-11/Nursing-Assistant-Certified-Candidate-Handbook_0.pdf , read 2026-12-12. Knowledge test by Credentia; online in English; oral version with audio, also in Spanish with answer options in English; no interpreters. Skills: 5 of 22 skills (hand washing, one measurement skill and three random) in 35 minutes. Four attempts at each part, then retraining. OBRA registry status ends after a break of more than 24 months in paid work. The handbook does not give the question count or time.
- Washington State Board of Nursing, "Nursing Assistant exam process update", https://nursing.wa.gov/node/1109 , read 2026-12-12. Since October 1, 2023, candidates pass the skills test before registering for the written or oral test.
- Credentia Washington help center: "Types of Examination", https://kb-wa.credentia.com/en/article/types-of-examination ; "Introduction", https://kb-wa.credentia.com/en/article/introduction ; "FAQ for Washington state", https://kb-wa.credentia.com/en/article/faqfrequently-asked-questions-for-washington-state ; all read 2026-12-12. Written: 70 multiple-choice questions, 2 hours. Oral: 60 multiple-choice plus 10 reading comprehension questions, English or Spanish. Four attempts at each part. Certification renews each year before the birthday; in a nursing facility, training, testing and the certification application must be done within 4 months of starting work. Note: the Introduction says DSHS contracted Credentia for the whole NNAAP, skills included, while the Board's 2026 pages route skills testing through training programs or the Department of Health. Both agree Credentia gives the knowledge test.
- NCSBN, 2024 NNAAP Written (Oral) Content Outline, https://Www.Ncsbn.org/public-files/2024_nnaap_content_outline.pdf , read 2026-12-12. 70 written items, 10 unscored pretest, 60 scored; weights as in the table. Credentia's Washington outline page, https://kb-wa.credentia.com/en/article/the-2024-national-nurse-aide-assessment-program-nnaap , shows the same weights but lists one row twice and leaves out client rights.

## Law used in the Washington questions

- RCW 70.129.080 (mail and telephone), in chapter 70.129 RCW, https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%2070%20%20TITLE/RCW%20%2070%20.129%20%20CHAPTER/RCW%20%2070%20.129%20%20COMBINEDCHAPTER.pdf , read 2026-12-12. Right to send and promptly receive mail that is unopened (WALAW-001).
- RCW 70.129.120 and 70.129.010 (restraints; definitions), same chapter file, read 2026-12-12. Right to be free from physical and chemical restraint; physical restraint means a device or practice used for discipline or convenience and not required to treat the resident's medical symptoms (WALAW-002).
- RCW 70.129.110(4) (transfer and discharge), same chapter file, read 2026-12-12. Written notice at least 30 days in advance, with listed exceptions (WALAW-003).
- RCW 70.129.040 (financial affairs), same chapter file, read 2026-12-12. Residents manage their own finances; the facility may not require residents to deposit personal funds with it (WALAW-004).
- RCW 70.129.140(3)(f) (self-determination), same chapter file, read 2026-12-12. Right to choose whether to perform services for the facility unless voluntarily agreed to in the service plan (WALAW-005).
- RCW 74.34.035 (reports by mandated reporters), https://app.leg.wa.gov/RCW/default.aspx?cite=74.34.035 , read 2026-12-12. (1) reasonable cause to believe abandonment, abuse, financial exploitation or neglect: report immediately to the department (WALAW-006); (2) reason to suspect sexual assault: report immediately to the appropriate law enforcement agency and the department (WALAW-007).
- RCW 18.88A.080(2) and 18.88A.230(2), in chapter 18.88A RCW, https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%2018%20%20TITLE/RCW%20%2018%20.%2088A%20CHAPTER/RCW%20%2018%20.%2088A%20COMBINEDCHAPTER.pdf , read 2026-12-12 (certified 7/15/2026). 18.88A.080(2): apply for registration within three days of employment (WALAW-008); 18.88A.230(2): no employer reprisal or disciplinary action by the secretary for refusing a delegated nursing task based on patient safety issues (WALAW-010). WAC 246-841A-403, https://lawfilesext.leg.wa.gov/Law/WAC/WAC%20246%20%20TITLE/WAC%20246%20-841A%20CHAPTER/WAC%20246%20-841A-403.htm , read 2026-12-12, repeats the three-day rule for nursing home students and says they must certify within the federal timeline (WALAW-008).
- WAC 388-112A-0611 (continuing education), https://lawfilesext.leg.wa.gov/Law/WAC/WAC%20388%20%20TITLE/WAC%20388%20-112A%20CHAPTER/WAC%20388%20-112A-0611.htm , read 2026-12-12. A certified nursing assistant completes 12 hours of continuing education by the birthday each year; a worker who has not done so must not provide care until it is done (WALAW-009).

## National items checked against Washington law

- The national bank's client rights and legal and ethical items are left out of the Washington bank: the 10 Washington items cover those areas from Washington law instead.
- National items that touch Washington law agree with it: CNA-BNS-022 and CNA-BNS-024 (restraints need a physician's order; side rails a resident cannot lower are a restraint) with RCW 70.129.120; CNA-TEAM-015 (12 hours a year) matches the 12 hours of continuing education in WAC 388-112A-0611; CNA-TEAM-016 (24 months without paid nursing work) matches the 24-month OBRA registry break in the Board's handbook. The rest are care skills that Washington law does not change.

## Official recheck for 2027

- 2027-01-01: Washington State Board of Nursing NAC Candidate Handbook (DOH 669-453 July 2026), https://nursing.wa.gov/sites/default/files/2025-11/Nursing-Assistant-Certified-Candidate-Handbook_0.pdf, and Credentia Washington. 70 MC, 2 h, 5 skills in 35 min, 4 attempts. Conclusion: unchanged. WAC items not re-read.
