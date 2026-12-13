# North Carolina Notary Public exam (notary-nc): sources

State version `notary-nc` of the Notary family (`/notary/nc/*`). The bank mixes 60 questions on North Carolina law (`tools/notary/states/nc.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with North Carolina law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

# North Carolina notary public: sources

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Written exam approved by the Secretary of State (initial); recommissioning exam approved and administered under the Secretary's direction | G.S. 10B-8(a), (b), https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-8.html |
| Format | Recommissioning: online exam, 3 chances within 30 days | sosnc.gov renewal page, https://sosnc.gov/online_services/notary/reappointment |
| Pass score | At least 80% correct (initial); 80% or better (recommissioning) | G.S. 10B-8(a); sosnc.gov renewal page, https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-8.html |
| Required course | At least 6 hours of Secretary-approved classroom instruction, within 3 months before applying; NC State Bar members exempt | G.S. 10B-8(a); G.S. 10B-5(b)(6), https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-8.html |
| Study source | Most recent manual approved by the Secretary (2026 NC Notary Public Manual); applicant must buy and keep it | G.S. 10B-5(b)(7); b2b.sosnc.gov instructor page, https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-5.html |

## Sources (all fetched 2026-12-12)

1. North Carolina General Statutes Chapter 10B, Notary Public Act (full chapter). https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_10B.html - fetched 2026-12-12. Gave: definitions, eligibility, course, exam, term, oath, fees, seal, journal, certificates, status changes, penalties, cure provisions, electronic notary course and fee (Articles 1 and 2).
2. G.S. 10B-3 Definitions. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-3.html - fetched 2026-12-12. Gave: jurat, satisfactory evidence, credible witness, personal knowledge, personal appearance.
3. G.S. 10B-5 Qualifications. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-5.html - fetched 2026-12-12. Gave: qualifications, commissioning county, 10-year felony and 5-year discipline bars.
4. G.S. 10B-8 Course and exam. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-8.html - fetched 2026-12-12. Gave: 6-hour course within 3 months, 80% pass mark, recommissioning exam, State Bar exemption.
5. G.S. 10B-9 Term. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-9.html - fetched 2026-12-12. Gave: 5-year statewide term; acts before oath invalid.
6. G.S. 10B-10 Oath. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-10.html - fetched 2026-12-12. Gave: oath before register of deeds within 45 days; return of commission if missed.
7. G.S. 10B-11 Recommissioning. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-11.html - fetched 2026-12-12. Gave: 10-week window; one year after expiration.
8. G.S. 10B-20 Powers and limitations. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-20.html - fetched 2026-12-12. Gave: permitted acts, disqualifications and exceptions, mark, designee, advertising notice, certificate selection, blanks, confidentiality, journal not public record.
9. G.S. 10B-22 False certificate; foreign language. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-22.html - fetched 2026-12-12. Gave: English-only certificate rule.
10. G.S. 10B-23 Improper records. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-23.html - fetched 2026-12-12. Gave: oath without jurat; photographs.
11. G.S. 10B-31 Fees. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-31.html - fetched 2026-12-12. Gave: $10, $15, $25 maximums; mileage rule.
12. G.S. 10B-35 Signature. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-35.html - fetched 2026-12-12. Gave: sign by hand in ink after the act; no facsimile.
13. G.S. 10B-36 Seal duties. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-36.html - fetched 2026-12-12. Gave: seal security and placement; 10-day lost/stolen report.
14. G.S. 10B-37 Seal image. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-37.html - fetched 2026-12-12. Gave: seal contents, sizes, optional expiration date.
15. G.S. 10B-38 Journal. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-38.html - fetched 2026-12-12. Gave: journal optional ("may maintain").
16. G.S. 10B-40 Certificate requirements. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-40.html - fetched 2026-12-12. Gave: acknowledgment certificate content; capacity rules.
17. G.S. 10B-50 Address change. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-50.html - fetched 2026-12-12. Gave: 45-day notice.
18. G.S. 10B-51 Name change. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-51.html - fetched 2026-12-12. Gave: 45-day steps (used for national review only).
19. G.S. 10B-54 Resignation. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-54.html - fetched 2026-12-12. Gave: resignation notice (used for national review only).
20. G.S. 10B-55 Seal disposition. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-55.html - fetched 2026-12-12. Gave: deliver seal within 45 days; 3-month recommission exception.
21. G.S. 10B-60 Enforcement and penalties. https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_10B/GS_10B-60.html - fetched 2026-12-12. Gave: Class 1 misdemeanors, Class I felonies.
22. NC Secretary of State, Notary renewal steps. https://sosnc.gov/online_services/notary/reappointment - fetched 2026-12-12. Gave: online renewal exam, 80%, $50 fee, oath within 45 days.
23. NC Secretary of State, notary instructor page. https://b2b.sosnc.gov/divisions/notary/instructor - fetched 2026-12-12. Gave: 2026 NC Notary Public Manual named as required manual.

## Not confirmed

- Length, time limit and format of the initial exam (not stated on the pages read).
- Remote electronic notarization details (Part 4A, G.S. 10B-134.x): not read in full because the fetch budget ran out; no state item uses them.
- Emergency video notarization (G.S. 10B-25) sunsets by July 1, 2027; left out as temporary.
- The content of the 2026 NC Notary Public Manual (sold by UNC School of Government; not read).

## Left out

- Exam admin (retakes, scheduling) per house style.
- Cure and validation sections for acts before 2021 (historical).
- Nonsubscribing-witness verification details (G.S. 10B-42.1): only a summary was read.
