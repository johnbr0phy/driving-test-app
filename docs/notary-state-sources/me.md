# Maine Notary Public exam (notary-me): sources

State version `notary-me` of the Notary family (`/notary/me/*`). The bank mixes 60 questions on Maine law (`tools/notary/states/me.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Maine law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State or an entity it approves | 4 M.R.S. §1923(1), https://legislature.maine.gov/statutes/4/title4sec1923.html |
| Format | Examination based on the course of study; renewal exam is online, and a wrong answer must be corrected before the next category | 4 M.R.S. §1923; Maine SOS Notary FAQ, https://legislature.maine.gov/statutes/4/title4sec1923.html |
| Required course | Course of study offered regularly by the Secretary of State or an approved entity (laws, rules, procedures, ethics) | 4 M.R.S. §1923(2), https://legislature.maine.gov/statutes/4/title4sec1923.html |
| Study source | Maine Secretary of State "Course of Study" | Maine SOS Notary FAQ; Course of Study PDF, https://www.maine.gov/sos/cec/notary/npfaqs.html |

## Sources

1. Maine Revised Statutes, Title 4, Chapter 39 (Revised Uniform Law on Notarial Acts), section index. https://legislature.maine.gov/statutes/4/title4ch39sec0.html , fetched 2026-12-12. Gave the list of sections.
2. 4 M.R.S. §1902 Definitions. https://legislature.maine.gov/statutes/4/title4sec1902.html , fetched 2026-12-12. Acknowledgment, verification, notarial act list (incl. protest), official stamp.
3. 4 M.R.S. §1904 Authority; conflicts. https://legislature.maine.gov/statutes/4/title4sec1904.html , fetched 2026-12-12. Relative list, beneficial interest, bank/corporation rule, voidable acts.
4. 4 M.R.S. §1905 Requirements for certain acts. https://legislature.maine.gov/statutes/4/title4sec1905.html , fetched 2026-12-12. Copy certification standard ("full, true and accurate").
5. 4 M.R.S. §1906 Personal appearance. https://legislature.maine.gov/statutes/4/title4sec1906.html , fetched 2026-12-12.
6. 4 M.R.S. §1907 Identification. https://legislature.maine.gov/statutes/4/title4sec1907.html , fetched 2026-12-12. Personal knowledge, listed IDs, other government ID, credible witness, extra credentials.
7. 4 M.R.S. §1908 Refusal. https://legislature.maine.gov/statutes/4/title4sec1908.html , fetched 2026-12-12.
8. 4 M.R.S. §1909 Signature if unable to sign. https://legislature.maine.gov/statutes/4/title4sec1909.html , fetched 2026-12-12.
9. 4 M.R.S. §1915 Remote notarial acts. https://legislature.maine.gov/statutes/4/title4sec1915.html , fetched 2026-12-12. Identity methods, recording, 4-day return, certificate statement, 10-year retention, notice, prohibited remote acts, signers abroad.
10. 4 M.R.S. §1916 Certificate. https://legislature.maine.gov/statutes/4/title4sec1916.html , fetched 2026-12-12. Required contents, stamp optional on paper, no signing before act.
11. 4 M.R.S. §1918 Official stamp. https://legislature.maine.gov/statutes/4/title4sec1918.html , fetched 2026-12-12.
12. 4 M.R.S. §1919 Stamping device. https://legislature.maine.gov/statutes/4/title4sec1919.html , fetched 2026-12-12.
13. 4 M.R.S. §1920 Journal. https://legislature.maine.gov/statutes/4/title4sec1920.html , fetched 2026-12-12. When required, 10 years, one paper journal, bound/numbered, entry contents, resignation and death.
14. 4 M.R.S. §1921 Electronic records; technology. https://legislature.maine.gov/statutes/4/title4sec1921.html , fetched 2026-12-12.
15. 4 M.R.S. §1922 Commission; qualifications. https://legislature.maine.gov/statutes/4/title4sec1922.html , fetched 2026-12-12. Age, residence/employment, English, exam, oath before dedimus justice, 7-year term, no immunity.
16. 4 M.R.S. §1923 Examination. https://legislature.maine.gov/statutes/4/title4sec1923.html , fetched 2026-12-12.
17. 4 M.R.S. §1924 Grounds for discipline. https://legislature.maine.gov/statutes/4/title4sec1924.html , fetched 2026-12-12.
18. 4 M.R.S. §1926 Prohibited acts. https://legislature.maine.gov/statutes/4/title4sec1926.html , fetched 2026-12-12. Notario ban, ad disclaimer in every language, withholding records, $5,000 civil violation, treble damages.
19. Maine Secretary of State, Notary Public FAQ (web). https://www.maine.gov/sos/cec/notary/npfaqs.html , fetched 2026-12-12. $50 fee, 30/45/90-day qualification steps, 7-year term, journal and stamp practice, 30-day change notice, 10-business-day provider change, Zoom/FaceTime not allowed, marriage officiant change, renewal exam.
20. Maine Secretary of State, Notary Public FAQ (PDF). https://www.maine.gov/sos/cec/notary/faqnp.pdf , fetched 2026-12-12. Same facts as 19; electronic notarization needs physical presence.
21. Maine Secretary of State, Course of Study (PDF). https://apps.web.maine.gov/sos/cec/notary/courseofstudy.pdf , fetched 2026-12-12. No statutory fees; written fee disclosure and prior agreement; no copies of public or vital records; AG guidance on witness and notary; apostille by Secretary of State.

## Not confirmed

- Whether the initial exam is open book, its length and pass mark (application PDF could not be fetched).
- Any surety bond requirement (no source read mentions one).
- Whether ID must be current or may be expired for a set period (§1907 as read is silent).
- Notary Rules (29-250 C.M.R.) PDF could not be fetched; nothing taken from it.

## Left out

- Exam admin (booking, retakes, renewal login).
- Dedimus justice appointment rules and petition-circulator oath conflict (§1904(5)) as too narrow.
- Marriage officiant licensing details beyond the 2023 change.
