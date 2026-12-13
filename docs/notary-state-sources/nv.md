# Nevada Notary Public exam (notary-nv): sources

State version `notary-nv` of the Notary family (`/notary/nv/*`). The bank mixes 60 questions on Nevada law (`tools/notary/states/nv.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Nevada law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State, or a qualified third party it authorizes, as part of the mandatory training course | NRS 240.018; NAC 240.270, https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRS/NRS-240.html |
| Format | Course of at least 3 hours of instruction plus an examination; in person or online | NRS 240.018, https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRS/NRS-240.html |
| Required course | Mandatory for first-time applicants and for renewals; completion certificate valid 90 days | NRS 240.018(3); NAC 240.270, https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRS/NRS-240.html |
| Study source | NRS chapter 240 and NAC chapter 240 | NRS 240.018 (course covers functions and duties of notaries), https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRS/NRS-240.html |

## Sources

1. Nevada Revised Statutes chapter 240 (Legislature). https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRS/NRS-240.html (fetched 2026-12-12). Appointment, eligibility, training and exam, bond, term, stamp, journal, fees, prohibited acts, relatives, advertising, penalties, definitions, ID evidence, certificates.
2. Nevada Administrative Code chapter 240 (Legislature). https://www.leg.state.nv.us/NAC/NAC-240.html (fetched 2026-12-12). Training certificate validity, residency period, electronic and audio-video rules (location, seal statement, tamper-evident, restart, KBA, credential analysis).

## Not confirmed

- Exam pass score, number of questions and exact format: the Secretary of State pages (nvsos.gov) returned a bot-protection page and could not be read.
- Audio-video recording retention period and electronic-notary bond and fee: NRS 240.181-240.206 text was cut off in the fetched copy.
- Any rule on how long expired ID remains acceptable (none found in NRS 240.1655).

## Left out

- Electronic-notary registration figures (not confirmed).
- Exam admin (booking, retakes).
- Marriage ceremony fee in NRS 240.100 (authority to marry comes from other law; not tested).
