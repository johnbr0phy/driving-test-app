# Texas Notary Public exam (notary-tx): sources

State version `notary-tx` of the Notary family (`/notary/tx/*`). The bank mixes 60 questions on Texas law (`tools/notary/states/tx.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Texas law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Texas Secretary of State, notary education course in the SOS Notary Portal (SOSPortal > Notary > Notary Education) | Become a notary page; Notary Public page, https://www.sos.texas.gov/notary-and-apostille/become-a-notary-or-renew-a-commission |
| Format | Online education course with questions presented during the course; course may not exceed two hours | 1 TAC §87.8(c) (Texas Register, Dec 26, 2025), https://www.sos.texas.gov/texreg/archive/December262025/Adopted%20Rules/1.ADMINISTRATION.html |
| Pass score | At least 70% of the questions presented | 1 TAC §87.8(c), §87.9(c), https://www.sos.texas.gov/texreg/archive/December262025/Adopted%20Rules/1.ADMINISTRATION.html |
| Required course | Yes: traditional course before applying and continuing education before renewing; separate RON course for online notaries; $20 nonrefundable per attempt; take within 90 days of paying; max 3 completions in 3 months; completion valid one year before application | 1 TAC §87.5, §87.8, §87.9, §87.13; Become a notary page, https://www.sos.texas.gov/texreg/archive/December262025/Adopted%20Rules/1.ADMINISTRATION.html |
| Study source | SOS notary education materials and training transcripts (SOS says reading them does not satisfy the requirement) | Notary education materials page, https://www.sos.texas.gov/notary-and-apostille/notary-education-materials |

## Sources

1. Texas Register, Adopted Rules, Title 1 Part 4 Chapter 87 (Dec 26, 2025 issue). https://www.sos.texas.gov/texreg/archive/December262025/Adopted%20Rules/1.ADMINISTRATION.html, fetched 2026-12-12. Gave: §87.5 course fee $20; §87.8 and §87.9 course, 70% pass mark, 90-day window, 3-in-3-months limit, two-hour limit; §87.13/87.14/87.20 one-year proof rule; $50 online application fee; effective Jan 1, 2026.
2. Texas SOS, Notary Public. https://www.sos.texas.gov/statdoc/notary-public.shtml, fetched 2026-12-12. Gave: SB 693 education requirement step; oath before a notary or authorized official; a notary cannot execute their own commission; state employee notaries.
3. Texas SOS, Become a notary or renew a commission. https://www.sos.texas.gov/notary-and-apostille/become-a-notary-or-renew-a-commission, fetched 2026-12-12. Gave: eligibility; $20 course fee per attempt; $21 application fee; $10,000 bond from Texas-licensed company, new bond each renewal; online $50 fee; state employee $11, no bond; identity proofing 80% and retake rules; retention 5 years electronic, 10 years traditional.
4. Texas SOS, Notary education materials. https://www.sos.texas.gov/notary-and-apostille/notary-education-materials, fetched 2026-12-12. Gave: record book contents and 10-year retention; seal rules; address change in 10 days; unauthorized practice of law; fee schedule (§406.024); fee posting and billing (§603.006-.008); prohibited acts; common questions.
5. Texas SOS, Notary Public Educational Information. https://www.sos.texas.gov/statdoc/edinfo.shtml, fetched 2026-12-12. Gave: same topics as source 4, record book entry list, definitions, ID methods (personal knowledge, government ID, introduction).
6. Texas SOS, Frequently Asked Questions for Notaries Public. https://www.sos.texas.gov/statdoc/faqs2300.shtml, fetched 2026-12-12. Gave: four-year term; record book items; copies within 10 business days; county clerk turn-in; spouse and employer conflicts; certified copies; I-9; certificate selection and language; credible witness; X signatures; electronic notarization; employer restrictions; RON terms, 5-year retention, 10-day seal replacement.
7. Texas SOS, FAQ Library. https://www.sos.texas.gov/resource-hub/faq-library, fetched 2026-12-12. Gave: 10-year/5-year retention; ID requirement; wet ink not required; $25 online fee; identity proofing 80%.
8. Texas SOS, Online Notary Public Educational Information. https://www.sos.texas.gov/statdoc/online-np-educational.shtml, fetched 2026-12-12. Gave: notary must be in Texas, signer anywhere; $25 extra fee; electronic record contents; 5-year retention; certificate must state online notarization; no notarizing without a certificate; wills excluded.
9. Texas SOS, Getting Started as an Online Notary. https://www.sos.texas.gov/statdoc/gettingstarted.shtml, fetched 2026-12-12. Gave: X.509 digital certificate; electronic seal content and size; online commission expires with traditional.
10. Texas SOS, training transcript "Notary Compliance". https://www.sos.texas.gov/statdoc/transcripts/NV4NotaryCompliance-CC.pdf, fetched 2026-12-12. Gave: complaint response within 21 days with last 15 entries; discipline types; certificate selection is the signer's.

## Not confirmed

- Number of questions in the education course and whether it is timed: not stated on pages read.
- Statute text (Gov't Code ch. 406, Civ. Prac. & Rem. Code ch. 121): statutes.capitol.texas.gov did not load; figures come from SOS summaries that cite the sections.
- Record book retention: older FAQ (faqs2300) says longer of term or 3 years after notarization; current SOS pages say 10 years past last entry. Item uses 10 years.
- Acceptance of foreign passports and whether a credible witness must be personally known to the notary: not stated on SOS pages read.

## Left out

- Course admin (booking, retakes) beyond what tests candidate knowledge.
- State employee notary scope (SOS pages differ on "cannot" vs "need not" notarize for the public).
- Military base jurisdiction (depends on deed of cession).
- Protest and deposition fees other than those used.
