# Nebraska CNA exam (cna-ne): sources

State version `cna-ne` of the CNA family (`/cna/ne/*`, landing `/cna-practice-test/nebraska`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Nebraska bank is 50 questions: 40 national items reused from `tools/cna/national.json` (same wording, new ids `CNANE-...`, `sourceQuestionId` set to the national id) and 10 original Nebraska items `CNANE-NELAW-001` to `-010`, written for Tigertest from the statutes and rules below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/nebraska`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | No single vendor: DHHS gives, contracts or approves providers; approved colleges and the Nebraska Health Care Learning Center test | https://regulations.justia.com/states/nebraska/health-and-human-services-system/title-172/chapter-108/section-172-108-006 |
| Format | State-approved written or oral exam of 50 multiple-choice questions, plus a skills exam of 6 skills; DHHS publishes no time limit | https://dhhs.ne.gov/licensure/Pages/Nurse-Aide.aspx |
| Pass score | 70% or better on the written or oral exam; 70% or better on each skill, with mandatory steps done correctly | https://dhhs.ne.gov/licensure/Pages/Nurse-Aide.aspx |
| Retakes | Three opportunities to pass each exam; after three failures the 75-hour nurse aide course must be taken again | https://dhhs.ne.gov/licensure/Pages/Nurse-Aide.aspx |
| Renewal | No expiration date; to stay active, work in a paid nurse aide position within 24 months of the last nurse aide job | https://dhhs.ne.gov/licensure/Pages/Nurse-Aide-Requirements.aspx |
| In-service | Nursing assistants in nursing homes get at least 12 hours of ongoing training per year | https://www.law.cornell.edu/regulations/nebraska/175-Neb-Admin-Code-ch-12-SS-006 |
| Background check | No conviction for a crime of moral turpitude related to the job; nursing homes run criminal background and registry checks before hire | https://www.law.cornell.edu/regulations/nebraska/175-Neb-Admin-Code-ch-12-SS-006 |

## Exam and certification (facts, landing and FAQ only)

- Nebraska DHHS, "Nurse Aide", https://dhhs.ne.gov/licensure/Pages/Nurse-Aide.aspx , read 2026-12-12. State-approved written or oral exam of 50 multiple-choice questions, pass 70%; skills exam of 6 skills, 70% on each, mandatory steps; three opportunities per exam, then the 75-hour course again; at least 16, 75 hours of approved training plus one hour of Nebraska abuse, neglect and misappropriation training; no fee and no application for nurse aides; registry statuses active, lapsed and ineligible; no physical cards. No time limit, language list or test vendor is named.
- Nebraska DHHS, "Nurse Aide Requirements", https://dhhs.ne.gov/licensure/Pages/Nurse-Aide-Requirements.aspx , read 2026-12-12. Paid nurse aide work within 24 months of the last job keeps active status; a lapsed aide reactivates by passing the written or oral and clinical exams again at an approved re-competency provider.
- Nebraska DHHS, "Post-Secondary Education Providers Approved for Nurse Aide Re-Competency Testing" (updated 9/10/2026), https://dhhs.ne.gov/licensure/Documents/NARecompetencyCollegeList.pdf , read 2026-12-12. Lists the approved testing providers, including the Nebraska Health Care Learning Center and several colleges.
- 172 NAC 108-006 (competency evaluation), https://regulations.justia.com/states/nebraska/health-and-human-services-system/title-172/chapter-108/section-172-108-006 , read 2026-12-12. DHHS may give the evaluation, contract for it or approve providers; written or oral part plus skills part; PASS needed on both; 3 opportunities; nursing homes may not give the evaluation.
- Nebraska Health Care Learning Center, "2023 Test Instructor Guide", https://nehca.org/common/Uploaded%20files/NHCLC/2023-Test-Instructor-Guide-FINAL.pdf , read 2026-12-12. One approved provider's guide: one hour for the written test, read-aloud option, 70% to pass, three chances. It is from 2023 and covers one provider only, so its time limit is not used as the state rule.

## Law used in the Nebraska questions

- 175 NAC 12-006 (skilled nursing and nursing facilities: standards of operation, care and treatment), https://www.law.cornell.edu/regulations/nebraska/175-Neb-Admin-Code-ch-12-SS-006 , read 2026-12-12. 006.05 item 12 privacy in written communication, including mail (NELAW-001); item 8 free from chemical and physical restraints imposed for discipline or convenience and not required to treat medical symptoms (NELAW-002); item 19 manage own financial affairs, facility helps only under specific written authorization (NELAW-003); item 10 may refuse to perform services for the facility (NELAW-004); 006.04B2a ongoing training of at least 12 hours per year (NELAW-008); 006.04A3 pre-employment criminal background and registry checks.
- Section 71-6039, Neb. Rev. Stat., https://nebraskalegislature.gov/laws/statutes.php?statute=71-6039 , read 2026-12-12. (1) at least 16, no crime of moral turpitude, basic course completed within 120 days of initial employment as a nurse aide (NELAW-005); (2) registry conviction finding may be petitioned off after one year; (3) training covers the duty to report suspected abuse or neglect, nursing homes may not give the competency evaluation; (4) at least 75 hours. Also compiled in DHHS "Statutes Relating to Nursing Assistants and Paid Dining Assistants", https://dhhs.ne.gov/licensure/Documents/NurseAssistantsAndPaidDiningAssistants.pdf .
- 471 NAC 12-012 (nurse aides in nursing facilities), https://www.law.cornell.edu/regulations/nebraska/471-Neb-Admin-Code-ch-12-SS-012 , read 2026-12-12. 012.02(A) check the registry before an individual serves as a nurse aide; 012.04(C)(vii) the registry records individuals with no nursing or nursing-related services for 24 consecutive months (NELAW-006).
- Nebraska DHHS registry rules, https://dhhs.ne.gov/licensure/Pages/Nurse-Aide.aspx and https://dhhs.ne.gov/licensure/Pages/Nurse-Aide-Requirements.aspx , read 2026-12-12. Paid nurse aide work within 24 months of the last job to stay active (NELAW-006); a lapsed aide passes the written or oral and clinical exams again (NELAW-007).
- Section 28-372, Neb. Rev. Stat. (Adult Protective Services Act, mandatory reports), https://nebraskalegislature.gov/laws/statutes.php?statute=28-372 , read 2026-12-12. Nurses, nurse aides, caregivers and staff of licensed facilities with reasonable cause to believe a vulnerable adult was abused report to the appropriate law enforcement agency or to the department; a written report within 48 hours if the department asks (NELAW-009).
- Section 28-384, Neb. Rev. Stat., https://nebraskalegislature.gov/laws/statutes.php?statute=28-384 , read 2026-12-12. Willfully failing to make a required report is a Class III misdemeanor (NELAW-010).
- 172 NAC 108-004 (training programs), https://www.law.cornell.edu/regulations/nebraska/172-Neb-Admin-Code-ch-108-SS-004 , read 2026-12-12. 75 clock hours with at least 16 hours of supervised practical training and at least 1 hour on the duty to report suspected abuse or neglect. Background only; no item uses it.

## National items checked against Nebraska law

- The national bank's client rights and legal and ethical items are left out of the Nebraska bank: the 10 Nebraska items cover those areas from Nebraska law instead.
- No national care-skill rule found that Nebraska law changes. Two numbers differ from the federal rules a national item might state: Nebraska gives 120 days (s. 71-6039(1)) to finish training, where federal law says 4 months, and 175 NAC 12-006.04B2a matches the federal 12 hours of in-service a year. Nebraska's restraint rule (175 NAC 12-006.05 item 8) agrees with any reused national item that says a restraint is only for a medical need, never for convenience.
