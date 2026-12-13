# Ohio Notary Public exam (notary-oh): sources

State version `notary-oh` of the Notary family (`/notary/oh/*`). The bank mixes 60 questions on Ohio law (`tools/notary/states/oh.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Ohio law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State-authorized education providers (county bar associations, law libraries, others listed by the SOS) | Ohio SOS Education and Testing page, https://www.ohiosos.gov/notary/education-and-testing/ |
| Format | Test taken after the education program; offered online or in person depending on provider | Ohio SOS Education and Testing page; Ohio Adm. Code 111:6-1-03, https://www.ohiosos.gov/notary/education-and-testing/ |
| Required course | 3-hour education program for initial non-attorney and attorney applicants; 1 hour for non-attorney renewal; 2 hours plus test for online (RON) authorization | Ohio Adm. Code 111:6-1-03; Ohio SOS Education and Testing page, https://codes.ohio.gov/ohio-administrative-code/rule-111:6-1-03 |
| Study source | Ohio Revised Code Chapter 147 (curriculum topics set in R.C. 147.021(B)) | Ohio Rev. Code 147.021, https://codes.ohio.gov/ohio-revised-code/chapter-147 |

## Sources

1. Ohio Revised Code Chapter 147, Notaries Public. https://codes.ohio.gov/ohio-revised-code/chapter-147 . Fetched 2026-12-12. Gave: eligibility (147.01), education and testing (147.021), records check (147.022), term (147.03), renewal window (147.031), revocation (147.032), seal (147.04), name/address changes (147.05), database (147.051), jurisdiction (147.07), fees (147.08), acting after expiry (147.10, 147.11), prohibited acts (147.141, 147.142), identification and credible witness (147.50), acknowledgment and jurat (147.53, 147.54), certificates (147.542), jurat form (147.551), designated alternative signer (147.59), electronic documents (147.591), online notarization (147.63 to 147.66).
2. Ohio Administrative Code 111:6-1-03, Fee for application, education and testing. https://codes.ohio.gov/ohio-administrative-code/rule-111:6-1-03 . Fetched 2026-12-12. Gave: course hours (3, 1, 2), test requirement by applicant type, renewal education timing.
3. Ohio Administrative Code 111:6-1-05, Online notarization standards. https://codes.ohio.gov/ohio-administrative-code/rule-111:6-1-05 . Fetched 2026-12-12. Gave: credential analysis (unexpired ID with photo and signature), knowledge-based authentication (5 questions, 5 choices, 80%, 2 minutes, retakes).
4. Ohio Secretary of State, Education and Testing. https://www.ohiosos.gov/notary/education-and-testing/ . Fetched 2026-12-12. Gave: who must test, course hours table, authorized providers, proof of completion.
5. Ohio Secretary of State, Application Requirements. https://www.ohiosos.gov/notary/application-requirements/ . Fetched 2026-12-12. Gave: eligibility, revoked applicants ineligible, oath of office before performing duties, RON authorization required.
6. Ohio Secretary of State, Notary Resources and Frequently Asked Questions. https://www.ohiosos.gov/notary/become-a-notary-in-ohio/resources-and-frequently-asked-questions . Fetched 2026-12-12. Gave: journal not required but strongly recommended, seal size, fee caps, 3-year expired ID, vital-record copies, notary must be in Ohio, vehicle titles, weddings, spouse/family, translators, minors, designated alternative signer.
7. Ohio Secretary of State, Required Commission Updates. https://www.ohiosos.gov/notary/required-commission-updates . Fetched 2026-12-12. Gave: name and address changes within 30 days.

## Not confirmed

- Test length, question count, time limit and pass score: not published by the SOS.
- Retention period for online journals and recordings after the online authorization ends.
- Whether Ohio notaries may perform protests or signature-witnessing acts.
- Current application fee amounts (2019 rule text only).

## Left out

- Fee amounts paid to providers and the SOS (may have changed since the 2019 rule).
- Deposition procedure in R.C. 147.40 (narrow military-witness context).
- Exam administration (booking, retakes).
