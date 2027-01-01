# Kansas CNA exam (cna-ks): sources

State version `cna-ks` of the CNA family (`/cna/ks/*`, landing `/cna-practice-test/kansas`). The national CNA exam (`/cna`, ids 1101 to 1104) stays as it is and is the family's "Other state" version.

The Kansas bank is 100 questions: 90 national items reused from `tools/cna/national.json` (same wording, new ids `CNAKS-...`, `sourceQuestionId` set to the national id) and 10 original Kansas items `CNAKS-KSLAW-001` to `-010`, written for Tigertest from the statutes and regulations below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing (`/cna-practice-test/kansas`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | The Kansas Department for Aging and Disability Services (KDADS) sets the state test, given at approved test sites; no outside test vendor is named | https://kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000 |
| Format | Written state test of 100 multiple-choice questions in two hours; skills are checked in the 90-hour course with a task checklist, not in a separate state skills test | https://kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000 |
| Pass score | 75 percent or higher | https://www.law.cornell.edu/regulations/kansas/K-A-R-26-50-24 |
| Content areas | Questions follow the Kansas 90-hour curriculum: part I (role, communication, infection control, safety, care) and part II (care plan, aging, dementia, end of life) | https://kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000 |
| Languages | English only; a candidate whose second language is English may use a bilingual dictionary | https://kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000 |
| Retakes | Up to three attempts within 12 months of the course start date; after that, the whole course must be taken again | https://www.law.cornell.edu/regulations/kansas/K-A-R-26-50-24 |
| Renewal | Renew every two years; certification goes inactive without at least 8 hours of direct care work in two years | https://kdads.ks.gov/home/showpublisheddocument/1486/638521519504900000 |
| Background check | Adult care home applicants with direct access may be fingerprinted for state and national checks; provisional work for one 60-day period while results are pending | https://ksrevisor.gov/statutes/chapters/ch39/039_009_0070.html |

## Exam and certification (facts, landing and FAQ only)

- KDADS, Kansas 90-Hour Certified Nurse Aide Program Instruction Manual, https://kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000 , read 2026-12-12 (undated). The state test is separate from the course, timed, 100 multiple-choice questions, two hours, 75 percent to pass; English only, bilingual dictionary allowed; oral reading and other aids as accommodations; up to three attempts within one year of the course start, then the whole course again; bridge course completers get one attempt. Part I tasks are checked with the Part I task checklist before direct care. Adult care homes check the Kansas Nurse Aide Registry before hiring. Test site and computer testing fees are listed and not used in questions.
- KDADS, Health Occupations Credentialing FAQ, https://kdads.ks.gov/home/showpublisheddocument/1486/638521519504900000 , read 2026-12-12 (undated). CNA certification renews every two years; it goes inactive without at least 8 hours of activities of daily living work in two years; reactivation by employment verification, an RN-given 18-skill checklist or a 10-hour refresher course. Out-of-state aides may challenge the Kansas test once. Fees not used.
- KDADS, "Allied Health Verification for 90-hour Kansas Nurse Aide Certification", https://kdads.ks.gov/home/showpublisheddocument/1380/638521460491530000 , read 2026-12-12. Certificates go to those scoring at least 75 percent; testing at approved in-person sites; one attempt on the allied health route.
- KDADS, Health Occupations Credentialing, https://www.kdads.ks.gov/licensing-policy/health-occupations-credentialing , read 2026-12-12. Lists the Kansas Nurse Aide Registry, renewal and findings of abuse, neglect or exploitation; names no outside test vendor.
- Not confirmed: an outside testing vendor. Every KDADS page read describes a KDADS state test at approved sites, so the meta vendor is "KDADS". The KDADS certification policies page (www.kdads.ks.gov/licensing-policy/health-occupations-credentialing/certification-policies-faqs) did not load.

## Law used in the Kansas questions

- K.A.R. 26-39-103 (Resident rights in adult care homes), https://www.law.cornell.edu/regulations/kansas/K-A-R-26-39-103 , read 2026-12-12 (effective May 22, 2009). (l)(1) unopened mail sent and received promptly (KSLAW-001); (m)(2) the right to deny or withdraw visitation consent for any person at any time (KSLAW-002); (k)(1) the right to refuse to perform services for the home, (k)(2) work only with a signed written agreement (KSLAW-003); (f)(3) refuse treatment; (j) grievances without reprisal.
- K.A.R. 28-39-150 (Resident behavior and nursing facility practices), https://www.law.cornell.edu/regulations/kansas/K-A-R-28-39-150 , read 2026-12-12 (amended Feb. 21, 1997; still the nursing facility rule, as article 26-40 covers only the physical environment). (a) no restraints for discipline or convenience; (a)(1)(A) written physician's order with type, duration and reason; (a)(4) in an emergency a licensed nurse may apply a physical restraint after assessment, and physician approval is obtained within 12 hours (KSLAW-004); (d)(2) no hiring of a person listed on the registry for abuse, neglect or exploitation.
- K.A.R. 26-50-20 (Nurse aide; training program), https://www.law.cornell.edu/regulations/kansas/K-A-R-26-50-20 , read 2026-12-12 (effective Oct. 25, 2013). (a)(1) 90-hour course; (c)(1) a trainee II gives direct care only under the direct supervision of an RN or LPN (KSLAW-006); (c)(2) trainee II status for employment is valid for one four-month period from the course start date (KSLAW-005).
- K.A.R. 26-50-10 (Definitions), https://www.law.cornell.edu/regulations/kansas/K-A-R-26-50-10 , read 2026-12-12. Trainee I and II; direct supervision means a supervisor on the premises and readily accessible; (e) eligible for employment means at least eight hours of nursing or nursing-related work in the preceding 24 months and no disqualifying record (KSLAW-008).
- K.S.A. 39-936, https://kslegislature.gov/li/s/statute/039_000_0000_chapter/039_009_0000_article/039_009_0036_section/039_009_0036_k.pdf , read 2026-12-12 (last amended L. 2024, ch. 103). (c)(7) a home checks the state registry before using a certified nurse aide; (c)(8) a certified nurse aide who has gone 24 consecutive months without giving direct, individual care completes an approved refresher course (KSLAW-007).
- K.S.A. 39-1402, https://ksrevisor.gov/statutes/chapters/ch39/039_014_0002.html , read 2026-12-12 (last amended L. 2019, ch. 64). (a) listed mandated reporters with reasonable cause to believe a resident is abused, neglected or exploited report immediately to KDADS (or KDHE or DCF as the statute sets), and to law enforcement when the departments are not open for business (KSLAW-009); (c) anyone else may report; (e) knowingly failing to report is a class B misdemeanor.
- K.S.A. 39-970, https://ksrevisor.gov/statutes/chapters/ch39/039_009_0070.html , read 2026-12-12 (last amended L. 2024, ch. 15). (b) offenses that bar employment in an adult care home; (d)(2) fingerprinting; (e) provisional employment on a one-time basis of 60 calendar days pending results, supervised by a fully trained employee (KSLAW-010).

## National items checked against Kansas law

- The national bank's client rights and legal and ethical items are left out of the Kansas bank: the 10 Kansas items cover those areas from Kansas law instead.
- Kansas law read here does not change a national care rule. CNA-BNS-022 (a physician's order before a restraint) agrees with K.A.R. 28-39-150(a)(1)(A); the 12-hour emergency rule in (a)(4) is for licensed nurses, not aides. Kansas certifies medication aides separately (K.A.R. 26-50-30 to 26-50-40), and K.S.A. 39-936(c) covers nurse aides who do not give medication, so the national medication items (CNA-BNS-076, CNA-TEAM-001) stand. Note for item writers: K.S.A. 39-1402(a) does not list certified nurse aides as mandated reporters, so KSLAW-009 is written about a mandated reporter, not an aide.

## Official recheck for 2027

- 2027-01-01: KDADS Kansas 90-Hour CNA Program Instruction Manual, https://www.kdads.ks.gov/home/showpublisheddocument/1512/638521580252470000. 100 MC, two hours, 75 percent, three attempts within one year, English only. Conclusion: unchanged. Renewal document not re-read.
