# Colorado Notary Public exam (notary-co): sources

State version `notary-co` of the Notary family (`/notary/co/*`). The bank mixes 60 questions on Colorado law (`tools/notary/states/co.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Colorado law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

# Colorado notary public: sources

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State, or an approved vendor or course provider | SOS Notary FAQ A7, A9; C.R.S. 24-21-522; Rule 2.1.5, https://www.sos.state.co.us/pubs/notary/FAQ/apply.html |
| Format | Online exam; open book; covers C.R.S. 24-21 Part 5, 38-30, 1-40 and the Official Notary Handbook | SOS Notary FAQ A7; Rule 2.1.7, https://www.sos.state.co.us/pubs/notary/FAQ/apply.html |
| Required course | Approved training before the exam, for new and renewing notaries; completed no more than 90 days before filing | SOS Notary FAQ A7; Rules 2.1.3, 2.1.4, 3.3.2, https://www.sos.state.co.us/pubs/notary/FAQ/apply.html |
| Study source | Colorado Notary Handbook and the statutes listed in Rule 2.1.7 | Rule 2.1.7, https://www.coloradosos.gov/pubs/rule_making/CurrentRules/8CCR1505-11Notary.pdf |

## Sources

1. **Notary Public FAQs (apply)**, Colorado Secretary of State. https://www.sos.state.co.us/pubs/notary/FAQ/apply.html, fetched 2026-12-12. Gave: eligibility list (age, lawful presence, residence or workplace, English, never a felony, no dishonesty misdemeanor in five years, never revoked, passed exam); training and online exam for new and renewing notaries; four-year term; renew up to 90 days before expiration; lapsed notaries file a renewal; start after approval email.
2. **Colorado Revised Uniform Law on Notarial Acts, C.R.S. 24-21-501 to 24-21-538** (SOS-hosted PDF). https://www.coloradosos.gov/pubs/info_center/laws/RULONA.pdf, fetched 2026-12-12. Gave: disqualification (504), powers and protest limit (505), personal appearance (506), identification and one-year expired-ID rule, credible witness (507), refusal (508), signing for a person unable to sign (509), remote notarization (514.5), certificates (515), stamp and embosser ban (517, 518), journal entries, ten-year retention, 30-day loss notice, termination options, certified copies (519), commission term and eligibility (521), exam (522), grounds for denial, revocation bar (523), prohibited acts, advertising statement, blanks (525), fees $15 and $25 (529), 30-day change notice (530), petty offense (531, 532).
3. **Notary Program Rules, 8 CCR 1505-11**, Colorado Secretary of State. https://www.coloradosos.gov/pubs/rule_making/CurrentRules/8CCR1505-11Notary.pdf, fetched 2026-12-12. Gave: 90-day training and certificate window, open-book exam scope, electronic notarization notice and DAN rules, interpreter certification for deaf signers, fee presumption without itemization, employer-held journal duties, remote notary qualification, electronic seal and journal, restart after interruption, provider rules.
4. **Colorado Notary Handbook**, Colorado Secretary of State. https://www.sos.state.co.us/pubs/notary/files/notaryHandbook.pdf, fetched 2026-12-12. Gave: stamp contents, certificate attachment, copy-certification limits (Colorado birth certificates only through vital records; out-of-state vital records allowed; clerk and recorder, SOS and archives records barred), resignation and job change, remote recording kept 10 years and signer consent, remote certificate wording, interpreter conflicts, foreign passports.
5. **Colorado Secretary of State notary application checklist** (pointer only). https://www.sos.state.co.us/notary/pages/common/intro.xhtml, seen in search, not used for facts.

## Not confirmed

- Exam length, time limit and pass mark: not stated on the pages read.
- Application filing fee amount: the FAQ points to a fee schedule; not used.
- Whether a commission's certificate must show the expiration date: the handbook pages conflict; not used.
- Notarizing for relatives beyond those in C.R.S. 24-21-504 (for example in-laws): not addressed; used only as distractors where clearly outside the listed relatives.

## Left out

- Exam administration (booking, attempts, retakes, vendor list).
- Remote provider protocol details (knowledge-based authentication counts), which the rules leave to provider protocols.
- Impersonation penalty range (C.R.S. 18-1.3-503 not read).
- Recent or pending bills.
