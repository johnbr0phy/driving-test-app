# Connecticut Notary Public exam (notary-ct): sources

State version `notary-ct` of the Notary family (`/notary/ct/*`). The bank mixes 63 questions on Connecticut law (`tools/notary/states/ct.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Connecticut law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

# Connecticut notary public: sources

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of the State; the exam is part of the online application (eLicense) | CT SOTS Notary Public Licensing page; C.G.S. 3-94b, https://portal.ct.gov/sots/business-services/notary/notary-public-licensing |
| Format | Written examination built into the application, completed under oath | CT SOTS Notary Public Licensing page; Notary Public Manual sec. 2, https://portal.ct.gov/sots/business-services/notary/notary-public-licensing |
| Pass score | Every question must be answered correctly | CT SOTS Notary Public Licensing page; Notary Public Manual sec. 2, https://portal.ct.gov/sots/business-services/notary/notary-public-licensing |
| Study source | Connecticut Notary Public Manual | CT SOTS Notary Public Licensing page, https://portal.ct.gov/sots/business-services/notary/notary-public-licensing |

## Sources

1. Connecticut Secretary of the State, "Notary Public Licensing". https://portal.ct.gov/sots/business-services/notary/notary-public-licensing (fetched 2026-12-12). Gave: eligibility, $120 / $60 fees, five-year term, exam built into the application (all questions must be answered correctly), Certificate of Character, oath and 30-day recording, 90-day renewal window, P.A. 26-81 fee change to $10 from July 1, 2026.
2. Connecticut Secretary of the State, "Notary Public Manual (Rev. 2026-1)". https://portal.ct.gov/-/media/sots/business-services/notary/state_of_connecticut_notary_public_manual_rev2023 (fetched 2026-12-12). Gave: application, appointment, recording fee $20, renewal grace period, name and address changes, acknowledgments, jurats, oaths and affirmations, identification (two documents; Social Security card and birth certificate not acceptable), credible witness, signature by mark, minors, copy certification and vital records, seal rules, lost seal notice, journal (recommended), wills, translations, corporate facts, remote notarization (4.20-4.25 and FAQ), bond not required (5.6), fees (5.8), and the statute appendix (C.G.S. 1-23, 3-94a to 3-95a).
3. Connecticut General Statutes sec. 3-94b (2022 edition, via Justia). https://law.justia.com/codes/connecticut/2022/title-3/chapter-33/section-3-94b/ (fetched 2026-12-12). Gave: written examination requirement, $120 fee, recommendation from a non-relative known one year, denial grounds, $5 replacement certificate.
4. Connecticut General Statutes sec. 3-95b (via FindLaw, marked current as of 2025-01-01). https://codes.findlaw.com/ct/title-3-state-elective-officers/ct-gen-st-sect-3-95b/ (fetched 2026-12-12). Gave: remote notarization identification methods, out-of-state signer conditions, delivery of the original, date of the act, and the list of records that may not be remotely acknowledged.

## Not confirmed

- Exam length, number of questions and time limit: not published.
- Exact current text of C.G.S. 3-95 after P.A. 26-81: read from the manual (Rev. 2026-1) and the SOTS page, not from cga.ct.gov (site could not be fetched).
- Whether the commission term ends on the last day of the anniversary month: the manual says "ending in the anniversary month"; not used in questions.
- Address change fee: the statute (3-94n) states $15, but the manual and SOTS page say address changes are made free online; not used in questions.

## Left out

- Exam administration (online steps, retakes, pending-application 90-day rule).
- Penalty amounts under C.G.S. 51-88 (not read).
- Remote signer outside the United States conditions (summary wording unclear).
- Remote oaths: the manual says oaths must be given in person, while 3-95b covers remote acts; left out as unclear.
- RULONA acts (signature witnessing as a separate act, verification on oath) do not apply in Connecticut.
