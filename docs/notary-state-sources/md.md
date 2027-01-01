# Maryland Notary Public exam (notary-md): sources

State version `notary-md` of the Notary family (`/notary/md/*`). The bank mixes 60 questions on Maryland law (`tools/notary/states/md.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Maryland law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State-authorized course and examination providers (published list) | SOS provider list PDF; SG § 18-102(b), https://sos.maryland.gov/Documents/NotaryCourseofStudyandExaminationProviders.pdf |
| Format | At least 20 multiple-choice questions, 4 choices each, one correct; immediate pass/fail scoring | COMAR 01.02.08.16 |
| Pass score | At least 80 percent | COMAR 01.02.08.16F |
| Required course | Course of study required for initial and renewal applicants; exam required for initial applicants (since Oct 1, 2021) | SG § 18-102(a), https://mgaleg.maryland.gov/2026RS/Statute_Web/gsg/18-102.pdf |
| Study source | Maryland notary laws, regulations, ethics, procedures and the Handbook for Maryland Notaries Public | COMAR 01.02.08.16A |

## Sources

1. Maryland SOS, New Notary Applicant Information. https://sos.maryland.gov/Notary/Pages/NewApplicant.aspx (fetched 2026-12-12). Course and exam requirement, oath before circuit court clerk within 30 days, fees, process.
2. Maryland SOS, Notary Frequently Asked Questions. https://sos.maryland.gov/Notary/Pages/FAQ.aspx (fetched 2026-12-12). Term, renewal window, stamp contents, no commission number, journal contents and retention, fees, conflicts, remote notarization, discipline.
3. Maryland SOS, Notary Course of Study and Examination Providers. https://sos.maryland.gov/Documents/NotaryCourseofStudyandExaminationProviders.pdf (fetched 2026-12-12). Provider list; course for new and renewing applicants, exam for new applicants.
4. Maryland Code, State Government Article, Title 18 (mgaleg.maryland.gov, 2026 statute web), sections 18-101 to 18-105, 18-107, 18-108, 18-201 to 18-210, 18-214 to 18-225, e.g. https://mgaleg.maryland.gov/2026RS/Statute_Web/gsg/18-102.pdf (fetched 2026-12-12). Appointment, qualifications, term, qualification deadline, discipline, fees caps, definitions, identification, signing by another, refusal, remote acts, certificates, short forms, stamp, stamping device, journal, electronic acts, KBA and credential analysis (18-223), prohibitions and advertising (18-224).
5. COMAR 01.02.08.02 Charges and Fees. https://www.law.cornell.edu/regulations/maryland/COMAR-01-02-08-02 (fetched 2026-12-12). $8 original act, $30 remote, $4 additional copies, $2 reproductions, $6 certified journal copy, $5 travel fee.
6. COMAR 01.02.08 chapter index and sections .07, .08, .09, .16. https://regulations.justia.com/states/maryland/title-01/subtitle-02/chapter-01-02-08 (fetched 2026-12-12). Remote notary obligations (10 business days vendor change, persons present state identity), ID number in journal, 30-day change notice, exam standards.

## Not confirmed

- Whether renewal applicants must also pass the exam: the SOS FAQ says so in one place and not in another; the statute (SG 18-102(a)) requires renewals to complete the course only. Items follow the statute.
- Current clerk commission fee: statute says $11 or a lesser amount; SOS pages show $10 plus $1 and $11. No item uses it.
- Expired ID acceptance and number of credible witnesses: not addressed in SG 18-206.

## Left out

- The Handbook for Maryland Notaries Public (sold by SOS, not read).
- Exam administration details (booking, retakes).
- Name-change options and $6 SOS fee from the FAQ.
- Dishonored-check revocation (SG 18-103(e)(6)).

## Official recheck for 2027

- 2027-01-01: https://regs.maryland.gov/us/md/exec/comar/01.02.08.16 fetched 2027-01-01. COMAR 01.02.08.16 still requires at least 20 multiple-choice questions, 4 choices each with one correct, 80 percent to pass and immediate scoring. The statute (18-102) still requires the course for initial and renewal applicants and the exam for initial applicants. All match.
