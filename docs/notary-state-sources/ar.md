# Arkansas Notary Public exam (notary-ar): sources

State version `notary-ar` of the Notary family (`/notary/ar/*`). The bank mixes 60 questions on Arkansas law (`tools/notary/states/ar.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Arkansas law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

# Arkansas notary public: sources

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Arkansas Secretary of State; exam reached through the link in the online application | Notary Handbook 2025, https://sos.arkansas.gov/uploads/bcs/NotaryHandbook2025.pdf |
| Format | Online multiple-choice exam, 30 questions | Notary Handbook 2025; Notary FAQs 2024, https://sos.arkansas.gov/uploads/bcs/NotaryHandbook2025.pdf |
| Pass score | 80% minimum (at least 24 of 30 correct) | Notary Handbook 2025; Notary FAQs 2024, https://sos.arkansas.gov/uploads/bcs/NotaryHandbook2025.pdf |
| Required course | None for a traditional commission; training required only for eNotaries | Notary FAQs 2024; Notary Handbook 2025, https://www.sos.arkansas.gov/uploads/bcs/Notary_FAQs_2024_Updated.pdf |
| Study source | The Notary Handbook, plus SOS FAQs, Apostille and Certification brochure and free online training | Notary Handbook 2025, https://sos.arkansas.gov/uploads/bcs/NotaryHandbook2025.pdf |

## Sources (all fetched 2026-12-12)

1. Arkansas Secretary of State, Notary Public Handbook (Rev. 1-2025). https://sos.arkansas.gov/uploads/bcs/NotaryHandbook2025.pdf - fetched 2026-12-12. Gave: eligibility, $7,500 bond, exam and 80% pass mark, oath certificate filing, 10-year term, renewal, 30-day amendments, county transfer, seal rules, journal, ID, mark and proxy signing, certified copies, venue, jurisdiction, fees rule, employer rules, prohibited acts, notario notice, Class A misdemeanor penalty, complaints, eNotary and RON rules. Cites A.C.A. 21-14-101 et seq., 21-6-309, 21-14-112 and 4-109-101 et seq.
2. Arkansas Secretary of State, Notary FAQs (2024 update). https://www.sos.arkansas.gov/uploads/bcs/Notary_FAQs_2024_Updated.pdf - fetched 2026-12-12. Gave: 30-question exam with 24 correct to pass, renewal no earlier than 60 days before expiration, new seal at each renewal, lost-seal report and new commission number, corrections, foreign-language rule, depositions by court reporters only, vital records, resignation letter.

## Not confirmed

- The text of the Arkansas Code itself (official code is hosted by LexisNexis and was not reachable); items cite the handbook and FAQ, which cite the code.
- Any dollar maximum for notary fees under A.C.A. 21-6-309; the handbook states only a reasonable, agreed fee.
- eNotary record retention periods (handbook gives none).
- Who the bond protects (handbook does not say).
- FAQ statements on webcam notarization and on 2019 as the last law change; they conflict with the 2025 handbook's eNotary/RON section, so they were not used.

## Left out

- Exam admin (link, retakes) per house style.
- Application convenience fee (no amount stated).
- Copies of passports and Department of State documents: the handbook allows passport copies but also bars Department of State documents, so no item uses either.
- Military spouse eligibility detail (wording unclear in the summary read).
