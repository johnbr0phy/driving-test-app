# Utah Notary Public exam (notary-ut): sources

State version `notary-ut` of the Notary family (`/notary/ut/*`). The bank mixes 60 questions on Utah law (`tools/notary/states/ut.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Utah law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Online test taken in the Lieutenant Governor's notary application; scored by a testing center the Lieutenant Governor designates | https://notary.utah.gov/qualifications-and-process/ ; Utah Code 46-1-3 |
| Format | The 2022 study guide lists 35 multiple-choice questions worth 65 points (10 at 4 points, 25 at 1 point). | Utah Notary Study Guide and Handbook (2022), https://notary.utah.gov/wp-content/uploads/UtahNotaryPublicStudyGuideandHandbook-5-16-2022.pdf |
| Pass score | The 2022 study guide gives 61 out of 65 points as the minimum. Check the current application for changes. | Utah Notary Study Guide and Handbook (2022), https://notary.utah.gov/wp-content/uploads/UtahNotaryPublicStudyGuideandHandbook-5-16-2022.pdf |
| Study source | Official Study Guide and Handbook (2022) plus 2026 Study Guide Supplement (Notary Journal) | https://notary.utah.gov/resources-forms/ |

## Sources

1. Utah Office of the Lieutenant Governor, Process and Qualifications. https://notary.utah.gov/qualifications-and-process/ . Link verified 2026-12-14. Gave: qualifications, online exam requirement, $95 test fee, $40 retake within 30 days, $5,000 bond, background check, oath, upload steps.
2. Utah Office of the Lieutenant Governor, Costs & Fees. https://notary.utah.gov/?p=69 . Fetched 2026-12-12. Gave: $55 application plus $40 test fee; journal required for commissions after May 6, 2026.
3. Utah Notary Public Study Guide and Handbook (May 16, 2022). https://notary.utah.gov/wp-content/uploads/UtahNotaryPublicStudyGuideandHandbook-5-16-2022.pdf . Link verified 2026-12-14. Gave: exam format and pass score, term, bond, remote bond, seal rules, fees, certificate wording, acts, ID, disqualifications, advertising, name and address changes, resignation, penalties, employer rules.
4. Utah Office of the Lieutenant Governor, Resources & Forms. https://notary.utah.gov/resources-forms/ . Fetched 2026-12-12. Gave: current study guide and the 2026 journal supplement.
5. 2026 Study Guide Supplement, Notary Journal. https://notary.utah.gov/wp-content/uploads/Notary-Journal-5-6.pdf . Fetched 2026-12-12. Gave: who must keep a journal from May 6, 2026, entries, 10-year retention, inspection, attorney and title agency exception.
6. S.B. 139 Notary Amendments, Updates and Guidance. https://notary.utah.gov/?p=3357 . Fetched 2026-12-12. Gave: effective date May 6, 2026; unexpired ID; credible witness change; journal inspection; new crime.
7. Utah S.B. 139 (2026), enrolled. https://le.utah.gov/Session/2026/bills/enrolled/SB0139.pdf . Fetched 2026-12-12. Gave: text of amended 46-1-2 (satisfactory evidence, presence, personally knows), 46-1-6, 46-1-13, new 46-1-14.1, 46-1-15, 46-1-16.
8. Utah Code 46-1-12 (effective 11/1/2019). https://le.utah.gov/xcode/Title46/Chapter1/C46-1-S12_2019051420191101.pdf . Fetched 2026-12-12. Gave: fee caps ($10 per act, $10 per page, $25 remote, mileage, fee schedule, immigration $10).
9. Notarization Fee Change (Nov 6, 2019). https://notary.utah.gov/2019/11/06/notarization-fee-change . Fetched 2026-12-12. Gave: confirmation of the $10 and $25 caps.
10. Utah Code 46-1-7 (effective 8/31/2020). https://le.utah.gov/xcode/Title46/Chapter1/C46-1-S7_2020083120200831.html . Fetched 2026-12-12. Gave: disqualifications and the will, attorney and escrow exceptions.
11. Utah Code 46-1-2 (version effective May 1, 2024). https://le.utah.gov/xcode/Title46/Chapter1/C46-1-S2_2024050120240501.pdf . Fetched 2026-12-12. Gave: definitions of acknowledgment, copy certification, jurat, signature witnessing, oath.
12. Utah Code 46-1-3, 2025 Utah Code (Justia copy of the official code; used only to read statute text). https://law.justia.com/codes/utah/title-46/chapter-1/section-3/ . Fetched 2026-12-12. Gave: qualifications, four-year term, background check, exam, residency duty.

## Source check on 2026-12-14

UTNOT-ID-022 and UTNOT-REC-018 follow [Utah S.B. 139](https://le.utah.gov/Session/2026/bills/enrolled/SB0139.pdf), sections 46-1-2, 46-1-13 and 46-1-15. One credible individual may establish identity. Journal ownership depends on the employer. UTNOT-ID-039 and UTNOT-REC-022, 026 and 039 now specify a commission after May 6, 2026, as described in the [journal supplement](https://notary.utah.gov/wp-content/uploads/Notary-Journal-5-6.pdf) and section 46-1-14.1. The [application page](https://notary.utah.gov/qualifications-and-process/) and [official guide](https://notary.utah.gov/wp-content/uploads/UtahNotaryPublicStudyGuideandHandbook-5-16-2022.pdf) describe the process and 61-point pass score.

## Not confirmed

- Whether the exam still has 35 questions and a 61-of-65 pass mark after 2022; only the 2022 handbook states it.
- Any change to 46-1-12 fees after 2019; none found. A 46-1-2 version took effect November 6, 2025; its changes were not read, but S.B. 139 (2026) restated the definitions used here.
- Seal border size and seal content: read from the 2022 handbook; S.B. 139 changed seal ink and new-seal rules but the summary did not mention size.

## Left out

- Exam admin (booking, retake fees) and application costs.
- Signing by mark and signing for a disabled person: Utah sources read do not address them.
- Relatives as signers: Utah law read does not bar them; no question written.
- Who issues apostilles in Utah: not read in an official source.
