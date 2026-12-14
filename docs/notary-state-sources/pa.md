# Pennsylvania Notary Public exam (notary-pa): sources

State version `notary-pa` of the Notary family (`/notary/pa/*`). The bank mixes 60 questions on Pennsylvania law (`tools/notary/states/pa.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Pennsylvania law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Pearson VUE, the Department of State's examination vendor | https://www.pa.gov/agencies/dos/programs/notaries/examination-requirement.html |
| Format | Computer-based, 30 multiple-choice items (25 scored, 5 unscored pretest), three options each, 60 minutes; test center, or one online attempt | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/283980.pdf ; https://www.pearsonvue.com/pa/notaries |
| Pass score | 75 on a 0-100 scaled score | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/283980.pdf |
| Required course | At least 3 hours of approved notary basic education within the 6 months before applying (also for reappointment) | https://www.pa.gov/agencies/dos/programs/notaries/mandatory-education-requirement ; 57 Pa.C.S. § 322 |
| Study source | Exam is based on the basic education course: statutes, regulations, procedures and ethics, including electronic notarization. Content outline: Obtaining Commission (4), Performing Notarial Acts (18), Commission Management and Compliance (3) | https://www.pa.gov/agencies/dos/programs/notaries/examination-requirement.html ; Pearson VUE bulletin |

## Sources (all fetched 2026-12-12)

1. PA Department of State, Examination Requirement. https://www.pa.gov/agencies/dos/programs/notaries/examination-requirement.html - fetched 2026-12-12. Who must test (no current unexpired commission, even one day lapsed), Pearson VUE, $65 per test, six-month window, exam based on basic course.
2. PA Department of State, Application Information. https://www.pa.gov/agencies/dos/programs/notaries/application-information.html - fetched 2026-12-12. $42 fee, 3-hour course within 6 months, $25,000 bond, 45-day deadline for bond, signature registration, oath and recording; null and void if missed; 4-year term.
3. Pearson VUE, Pennsylvania Notary page. https://www.pearsonvue.com/pa/notaries - fetched 2026-12-12. Online testing (one attempt), candidate bulletin and content outline links. Used only for exam admin facts.
4. Pearson VUE, PA Notary Candidate Information Bulletin. https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/283980.pdf - fetched 2026-12-12. Item count, time, pass score, domain counts. Sample questions were not read.
5. PA Department of State, RULONA (Act 73 of 2013, as amended 11-2022). https://www.pa.gov/content/dam/copapwp-pagov/en/dos/programs/notary/electronic-notarization/RULONA-Act-73-of-2013-as-amended-11-2022.pdf - fetched 2026-12-12. §§ 304 (interest), 305 (determinations), 306/306.1 (appearance, remote: 2 identity proofing processes, recording 10 years, certificate statement, signer abroad), 307 (ID), 308 (refusal), 315 (certificate), 316 (short forms), 317 (stamp), 318 (device), 319 (journal), 321 (commission), 322 (education/exam), 323 (sanctions, $1,000 penalty), 325 (prohibited acts, advertising), 329.1 (fees).
6. PA Department of State, New Notary Regulations to Take Effect March 28, 2026. https://www.pa.gov/agencies/dos/programs/notaries/notary-regulations-changes - fetched 2026-12-12. Bond $25,000, 7-digit commission number, journal PII limits, 15-day certified copies, fees, acceptable ID list, interpreters and translations, 30-day notifications, certified-copy limits, conduct list.
7. PA Department of State, Notary Public Fees. https://www.pa.gov/agencies/dos/programs/notaries/notary-public-fees - fetched 2026-12-12. Fee schedule ($5 first signer, $2 each additional, $5 oath, $3 per page protest, up to $20 electronic/remote), receipts, posting.
8. PA Department of State, Powers of a Notary Public. https://www.pa.gov/agencies/dos/resources/notaries-resources-and-information/powers-of-a-notary-public - fetched 2026-12-12. Six acts, personal appearance (not video), statewide only, no marriages, ID, refusal, nondiscrimination, interest rule.
9. PA Department of State, Notary Public Equipment. https://www.pa.gov/agencies/dos/resources/notaries-resources-and-information/notary-public-equipment - fetched 2026-12-12. Stamp size, order, no abbreviations, embosser optional; journal format and contents; 15-day certified copies; delivery to recorder of deeds within 30 days; disable stamp; 15-day loss report.
10. PA Department of State, Mandatory Education Requirement. https://www.pa.gov/agencies/dos/programs/notaries/mandatory-education-requirement - fetched 2026-12-12. 3 hours within 6 months, no exemptions.
11. PA Department of State, Notaries vs Notario Publico. https://www.pa.gov/agencies/dos/programs/notaries/notario-fraud - fetched 2026-12-12. Advertising notice, each language, immigration limits.
12. PA Department of State, Electronic or Remote Notarization. https://www.pa.gov/agencies/dos/resources/notaries-resources-and-information/electronic-or-remote-notarization - fetched 2026-12-12. Notify Department before first electronic or remote act; approved technology.
13. PA Department of State, Laws and Regulations. https://www.pa.gov/agencies/dos/resources/notaries-resources-and-information/rulona-regulations - fetched 2026-12-12. Links to statute and 4 Pa. Code ch. 167; fee-schedule rulemaking #16-66 open for comment.

## Source check on 2026-12-14

PANOT-ID-025 follows [57 Pa.C.S. 307(b)(2)](https://www.pa.gov/content/dam/copapwp-pagov/en/dos/programs/notary/electronic-notarization/RULONA-Act-73-of-2013-as-amended-11-2022.pdf). One credible witness personally known to the notary must appear and verify identity under oath or affirmation.

## Not confirmed

- Journal retention period in years: not stated in the sources read (statute sends the journal to the recorder of deeds). No item written.
- Signature by mark or by proxy rules: § 309 is reserved; not covered.
- Whether a remote notary must be physically in Pennsylvania during a remote act: not confirmed from a source read.
- Current number of exam questions after any 2026 change: the bulletin read is the version linked from the vendor page.
- Whether correcting a wrong county after the fact is a permitted "clerical error" correction.

## Left out

- Exam administration (vouchers, $65 test fee, retakes, online attempt): exam admin, not tested.
- Draft fee-schedule rulemaking #16-66 (pending).
- $42 application fee, prothonotary registration details beyond the 30-day move rule.
- Criminal offences under 18 Pa.C.S. § 4913 (impersonation): wording not read in full.
