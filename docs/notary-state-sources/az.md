# Arizona Notary Public exam (notary-az): sources

State version `notary-az` of the Notary family (`/notary/az/*`). The bank mixes 60 questions on Arizona law (`tools/notary/states/az.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Arizona law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Pearson (register with Pearson for a Candidate ID; remote or at Pearson test sites) | https://azsos.gov/business/notary |
| Format | 45 questions, 60 minutes, open book with the 2026 Notary Public Reference Manual built into the exam (no physical copy) | https://azsos.gov/business/notary |
| Pass score | 80% | https://azsos.gov/business/notary |
| Required course | None stated; A.R.S. 41-270(B) lets the SOS offer a course | https://www.azleg.gov/ars/41/00270.htm |
| Study source | Arizona Notary Public Reference Manual (2026) | https://azsos.gov/business/notary-public/notary-resources |

## Sources (all fetched 2026-12-12)

- Arizona SOS, Notary Public main page. https://azsos.gov/business/notary - fetched 2026-12-12. Exam required for new and renewing notaries from July 1, 2025; exam format, pass mark, fee; $43 filing fee; 4-year term; eligibility list; SB 1479 thumbprint rule.
- Arizona SOS, New Notary. https://azsos.gov/business/notary-public/new-notary - fetched 2026-12-12. Steps to apply, bond form details, exam via Pearson.
- Arizona SOS, Services for Existing Notaries. https://azsos.gov/business/notary-public/services-existing-notaries - fetched 2026-12-12. Renewal window, address and loss notices, resignation and return of records within 3 months.
- Arizona SOS, Remote & eNotary. https://azsos.gov/business/notary-public/remote-enotary - fetched 2026-12-12. Remote eligibility, vendor contract, no extra fee or bond, $10 per act fee cap, notary must be in Arizona, signer may be abroad, electronic notarization is in person.
- Arizona SOS, Notary Resources. https://azsos.gov/business/notary-public/notary-resources - fetched 2026-12-12. Manual link, statute links.
- A.R.S. Title 41 index. https://www.azleg.gov/arsDetail/?title=41 - fetched 2026-12-12. Section list for Chapter 2 Articles 1 (RULONA) and 2.
- A.R.S. 41-252. https://www.azleg.gov/ars/41/00252.htm - fetched 2026-12-12. Spouse/party conflict, voidable act; copy of electronic record.
- A.R.S. 41-253. https://www.azleg.gov/ars/41/00253.htm - fetched 2026-12-12. Requirements for acknowledgment, jurat, copy certification; no copies of state public records; translators.
- A.R.S. 41-254. https://www.azleg.gov/ars/41/00254.htm - fetched 2026-12-12. Personal appearance; journal thumbprint and exceptions.
- A.R.S. 41-255. https://www.azleg.gov/ars/41/00255.htm - fetched 2026-12-12. Personal knowledge, ID documents, credible witness, real-estate-only IDs.
- A.R.S. 41-257. https://www.azleg.gov/ars/41/00257.htm - fetched 2026-12-12. Signature for individual unable to sign.
- A.R.S. 41-266. https://www.azleg.gov/ars/41/00266.htm - fetched 2026-12-12. Official stamp contents and size.
- A.R.S. 41-269. https://www.azleg.gov/ars/41/00269.htm - fetched 2026-12-12. Qualifications, oath, $5,000 assurance, 4-year term, notary's rights against employer.
- A.R.S. 41-270. https://www.azleg.gov/ars/41/00270.htm - fetched 2026-12-12. Exam and course authority.
- A.R.S. 41-273. https://www.azleg.gov/ars/41/00273.htm - fetched 2026-12-12. Prohibited acts, notario, disclaimer, penalties.
- A.R.S. 41-316. https://www.azleg.gov/ars/41/00316.htm - fetched 2026-12-12. Fees set by rule; travel at state rate; no unauthorized fees.
- A.R.S. 41-317. https://www.azleg.gov/ars/41/00317.htm - fetched 2026-12-12. Resignation, delivery of records, 5-year retention.
- A.R.S. 41-319. https://www.azleg.gov/ars/41/00319.htm - fetched 2026-12-12. Journal format, entries, repeat signers, two journals, public access.
- A.R.S. 41-323. https://www.azleg.gov/ars/41/00323.htm - fetched 2026-12-12. Address change 30 days; loss notice 10 days; $25 and $1,000 penalties.

## Not confirmed

- The Notary Public Reference Manual PDF (https://azsos.gov/sites/default/files/docs/Notary-Manual-Oct-2026.pdf) could not be read (site error), so what the manual stresses is not confirmed.
- Which acts Arizona notaries may perform: the SOS page lists only acknowledgments, jurats, copy certifications and oaths; A.R.S. 41-253 also describes signature witnessing and protests.
- Exam vendor: one SOS page also names Prometric.
- A.R.S. 41-256 (refusal), 41-263 (remote acts), 41-264/265 (certificates), 41-271 (discipline grounds) and 41-327 (surname change) were not read because of fetch limits.

## Left out

- Exam administration (fees, retakes, ID at test) as test content.
- Current fee rule text in the Administrative Code: a stored copy of R2-12-1102 showed $2 per act and R2-12-1202 a $25,000 eNotary bond; both conflict with current SOS pages, so no item uses them.
- Commission number on the stamp (SOS page only, not in A.R.S. 41-266 text read).
