# Indiana Notary Public exam (notary-in): sources

State version `notary-in` of the Notary family (`/notary/in/*`). The bank mixes 60 questions on Indiana law (`tools/notary/states/in.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Indiana law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Indiana Secretary of State, through its online Learner Hub | Indiana SOS New Notary System FAQs; INBiz Notaries page, https://www.in.gov/sos/business/files/New-Notary-System-FAQs-5-4-26.pdf |
| Format | Online exam after the education course; 30 questions | Indiana SOS New Notary System FAQs, https://www.in.gov/sos/business/files/New-Notary-System-FAQs-5-4-26.pdf |
| Pass score | At least 80% (24 of 30 correct) | Indiana SOS New Notary System FAQs, https://www.in.gov/sos/business/files/New-Notary-System-FAQs-5-4-26.pdf |
| Required course | Notary education course before commission; continuing education every two years (three courses per eight-year term) | IC 33-42-12-2; INBiz Notaries page, https://inbiz.in.gov/certification/notary |

## Sources

1. Indiana Secretary of State, Indiana Notary Public System: Frequently Asked Questions (5-4-26). https://www.in.gov/sos/business/files/New-Notary-System-FAQs-5-4-26.pdf . Fetched 2026-12-12. Gave: exam length and pass score, nonresident Employer Consent form, bond of at least $25,000 with 8-year term, records report within 6 months, renewal window and commission-number rule.
2. INBiz Notaries page (Indiana Secretary of State). https://inbiz.in.gov/certification/notary . Fetched 2026-12-12. Gave: course and exam, continuing education and expiration for missing it, $25,000 bond, seal contents, 8-year term, remote authorization steps.
3. Indiana SOS, 2024 Indiana Notary Public Update (State Board of Accounts presentation). https://www.in.gov/sboa/files/SOS_2024-Indiana-Notary-Public-Update.pdf . Fetched 2026-12-12. Gave: prohibited acts summary, change-of-information within 30 days, name-change bond rider, CE schedule, remote rules (notary in Indiana, electronic documents only, 10-year journal), revocation periods, advertising disclaimer, employer and seal ownership, special circumstances.
4. Indiana SOS, Indiana Notary Public Update NEO 2024 (State Board of Accounts presentation). https://www.in.gov/sboa/files/SOS_Indiana-Notary-Public-Update_NEO_2024.pdf . Fetched 2026-12-12. Gave: fee figures ($10 act, $25 remote, federal mileage), word "seal" no longer required after July 1, 2024.
5. Indiana SOS Business Services Division, notary presentation (April 2025). https://secure.in.gov/sboa/files/Grosser_SOS-Business-Services-Division_Notary.pdf . Fetched 2026-12-12. Gave: copy certification allowed, jurat as verification on oath, no notarizing outside Indiana, customer chooses certificate, fees.
6. Indiana Code 33-42-12-1 (2022 text, Justia reproduction). https://law.justia.com/codes/indiana/2022/title-33/article-42/chapter-12/section-33-42-12-1/ . Fetched 2026-12-12. Gave: eligibility, $25,000 assurance, 30-day bond filing, 8-year term, acts only within Indiana.
7. Indiana Code 33-42-12-2 (2025 text, Justia). https://law.justia.com/codes/indiana/title-33/article-42/chapter-12/section-33-42-12-2 . Fetched 2026-12-12. Gave: course and exam for initial and subsequent commissions; CE up to 2 hours every 2 years.
8. Indiana Code 33-42-9-2, 9-4, 9-6 (2025 text, Justia) and 9-5 (2023), 9-12 (2022). https://law.justia.com/codes/indiana/title-33/article-42/chapter-9 . Fetched 2026-12-12. Gave: determinations for acknowledgments, verifications, witnessing and copies; ID documents, 3-year expiry, one credible witness; designated signatory; refusal; certificate contents, timing, corrections, seal impression.
9. Indiana Code 33-42-13-3 (FindLaw reproduction). https://codes.findlaw.com/in/title-33-courts-and-court-officers/in-code-sect-33-42-13-3/ . Fetched 2026-12-12. Gave: prohibited acts, spouse bar, notario rule, advertising disclaimer, revocation and reapplication periods.
10. Indiana Code 33-42-14-1 (2025 text, Justia). https://law.justia.com/codes/indiana/title-33/article-42/chapter-14/section-33-42-14-1 . Fetched 2026-12-12. Gave: $10 per signature cap, travel fee limit, fee list, public officials.
11. Indiana Code 33-42-10-2 (FindLaw) and 33-42-0.5-13 (Justia). https://codes.findlaw.com/in/title-33-courts-and-court-officers/in-code-sect-33-42-10-2/ . Fetched 2026-12-12. Gave: seal contents and copyability.
12. Indiana Code 33-42-17-8 (FindLaw). https://codes.findlaw.com/in/title-33-courts-and-court-officers/in-code-sect-33-42-17-8/ . Fetched 2026-12-12. Gave: remote electronic journal duties, contents, 10-year retention, employer may not keep it.

Note: the official Indiana Code site (iga.in.gov) and the SOS Notary Guide (inbiz.in.gov/Assets/NotaryGuide.pdf) did not load in the fetch tool, so statute text came from Justia and FindLaw reproductions of the code.

## Not confirmed

- Whether a journal is required for traditional (paper) notarizations.
- Retention period for remote audio-video recordings.
- Whether Indiana notaries may certify copies of vital or public records.
- Fee counting: statute says per signature, SOS slides say per act.
- Seal loss or theft reporting deadline (IC 33-42-10-3 not read).

## Left out

- Application, CE and remote authorization fee amounts.
- Exam administration (retake wait, unlimited attempts).
- Commission number format.
