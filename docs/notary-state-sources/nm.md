# New Mexico Notary Public exam (notary-nm): sources

State version `notary-nm` of the Notary family (`/notary/nm/*`). The bank mixes 60 questions on New Mexico law (`tools/notary/states/nm.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with New Mexico law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | National Notary Association, the SOS "approved provider" | https://www.sos.nm.gov/notary-and-apostille/notary-commissions/training-resources/ |
| Format | Online education course followed by an exam; certificate of completion uploaded with the application | https://www.sos.nm.gov/notary-and-apostille/notary-commissions/become-a-notary/ |
| Pass score | 80% or higher | https://www.sos.nm.gov/notary-and-apostille/notary-commissions/training-resources/ |
| Required course | New Mexico Notary Education course (required for notaries public and automatic notarial officers); $30 fee paid to the vendor | https://www.sos.nm.gov/notary-and-apostille/notary-commissions/rulona-faqs/ |
| Study source | New Mexico Notarial Officer Handbook | https://www.sos.nm.gov/wp-content/uploads/2023/10/Notary-Handbook-100223.pdf |

## Sources (all fetched 2026-12-12)

- NM SOS, Become a Notary. https://www.sos.nm.gov/notary-and-apostille/notary-commissions/become-a-notary/ - fetched 2026-12-12. Eligibility, course and exam, $10,000 bond, notarized bond and oath, $30 fee, stamp registration.
- NM SOS, Training Resources. https://www.sos.nm.gov/notary-and-apostille/notary-commissions/training-resources/ - fetched 2026-12-12. Approved provider, 80% pass mark, separate RON course and exam, ANO grace period.
- NM SOS, RULONA FAQs. https://www.sos.nm.gov/notary-and-apostille/notary-commissions/rulona-faqs/ - fetched 2026-12-12. $30 application fee, $30 course fee, 45-day stamp proof, ANO exam requirement.
- NM SOS, Notary Public Law page. https://www.sos.nm.gov/notary-and-apostille/notary-commissions/notary-public-law/ - fetched 2026-12-12. Points to RULONA (NMSA 14-14A).
- New Mexico Notarial Officer Handbook, revised July 2023. https://www.sos.nm.gov/wp-content/uploads/2023/10/Notary-Handbook-100223.pdf - fetched 2026-12-12. Main source: term, renewal, stamp contents, short-form certificates, journal rules, fees, prohibited acts, penalties, resignation, discipline, RON duties.
- NM Legislature, SB 246 (2023), amending RULONA. https://www.nmlegis.gov/Sessions/23%20Regular/bills/senate/SB0246PAS.HTML - fetched 2026-12-12. Sections 14-14A-5, -7, -16, -18, -19, -20, -21, -24, -28.
- NM Legislature, SB 12 (2021), enacting RULONA. https://www.nmlegis.gov/Sessions/21%20Regular/bills/senate/SB0012.pdf - fetched 2026-12-12. Identification (3-year expired ID rule, credible witness), signature for person unable to sign, refusal, spouse conflict, certificate contents.

## Not confirmed

- Exam length, time limit and format details (provider pages only; not read).
- Whether RULONA sections 14-14A-6 and 14-14A-8 were amended after 2023.
- Rules on interpreters, signature by mark and employer limits on notary employees.

## Left out

- Exam administration (fees, retakes) as test content.
- Domestic partner conflict wording (handbook only; statute text read names spouse).
- National Notary Association pages (prep provider; not used as a fact source).
