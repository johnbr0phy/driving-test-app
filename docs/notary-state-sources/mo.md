# Missouri Notary Public exam (notary-mo): sources

State version `notary-mo` of the Notary family (`/notary/mo/*`). The bank mixes 60 questions on Missouri law (`tools/notary/states/mo.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Missouri law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Missouri Secretary of State administers the examination | RSMo 486.630.3(2), https://revisor.mo.gov/main/OneSection.aspx?bid=48481&hl=&section=486.630 |
| Pass score | 80% or better | RSMo 486.630.3(2); SOS Notary FAQ, https://revisor.mo.gov/main/OneSection.aspx?bid=48481&hl=&section=486.630 |
| Required course | Applicant attests to reading the Missouri Notary Public Handbook or completing training prescribed by the Secretary (Online or Written Notary Training Course) | RSMo 486.630.3(1); SOS Notary FAQ, https://revisor.mo.gov/main/OneSection.aspx?bid=48481&hl=&section=486.630 |
| Study source | Missouri Notary Public Handbook; exam and training based on notarial laws, procedures and ethics | RSMo 486.630.3, .4, https://revisor.mo.gov/main/OneSection.aspx?bid=48481&hl=&section=486.630 |

## Sources

1. RSMo 486.630, Application, contents, declaration, application fee (Missouri Revisor of Statutes). https://revisor.mo.gov/main/OneSection.aspx?bid=48481&hl=&section=486.630 (fetched 2026-12-12). Gave: application contents, declaration, training attestation, 80% exam, exam content, nonrefundable fee.
2. Missouri Notary Handbook, Missouri Secretary of State. https://www.sos.mo.gov/CMSImages/Business/Notary/NotaryHandbook.pdf (fetched 2026-12-12). Gave: qualifications, term, bond, oath and filing deadlines, seal, journal, fees, identification, credible witnesses, signature by mark, disqualifications, prohibited acts, advertising, name and address changes, resignation, lost seal or journal, electronic and remote online notarization, certificate rules (RSMo 486.600-486.1205 as printed).
3. Frequently Asked Questions, Missouri Secretary of State notary pages. https://s1.sos.mo.gov/business/notary/notary_faq (fetched 2026-12-12). Gave: four-year term, training course and 80% exam, fees, $10,000 bond, 60-day qualifying rule, seal contents, journal retention, change notices.

## Not confirmed

- Exam format, number of questions, time limit and delivery method: not stated in the pages read.
- Penalty classes for criminal notary violations (RSMo 578.700 and others): not in the text read.
- Rules on notarizing for minors and on interpreters: the handbook text read does not address them.
- Whether a foreign passport satisfies RSMo 486.600(21): wording read refers to a properly stamped passport without saying whose.
- The last part of the handbook (after RSMo 486.1185(7)), including electronic journal rules in 486.1190: not read.

## Left out

- Exam pass score and course attestation: exam administration, not tested in items.
- Remote online notarization recording retention: not read.
- Vendor penalties for seal manufacturers ($1,000 per violation): not a notary duty.
