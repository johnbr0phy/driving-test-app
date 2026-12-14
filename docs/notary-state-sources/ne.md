# Nebraska Notary Public exam (notary-ne): sources

State version `notary-ne` of the Notary family (`/notary/ne/*`). The bank mixes 60 questions on Nebraska law (`tools/notary/states/ne.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Nebraska law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Nebraska Secretary of State writes and administers the exam | Neb. Rev. Stat. 64-101.01; Steps to Obtain an Initial Notary Commission, https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/StepstoObtainanInitialNotaryCommission.pdf |
| Format | Online test, 20 questions, completed without help from others (rule calls it an open-resource test) | Steps to Obtain an Initial Notary Commission; 433 NAC 6-006.02, https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/StepstoObtainanInitialNotaryCommission.pdf |
| Pass score | 85% or better | Steps to Obtain an Initial Notary Commission; 433 NAC 6-006.01, https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/StepstoObtainanInitialNotaryCommission.pdf |
| Required course | None stated for a general commission (approved course and exam required only for electronic and online notary registration) | Neb. Rev. Stat. 64-305, 64-404, https://nebraskalegislature.gov/laws/laws-index/chap64-full.html |
| Study source | Exam covers Neb. Rev. Stat. 64-101 to 64-118, the Uniform Recognition of Acknowledgments Act (64-209 to 64-215), other relevant statutes and the Secretary of State's rules | 433 NAC 6-006.01(A); 64-101.01, https://sos.nebraska.gov/sites/default/files/doc/Chapter-6_effective_7.1.21.pdf |

## Sources

1. Nebraska SOS, Steps to Obtain an Initial Notary Commission (PDF). https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/StepstoObtainanInitialNotaryCommission.pdf, fetched 2026-12-12. Gave: eligibility (19, citizen or qualified alien, bordering-state rule, conviction bars); online exam of 20 questions, 85%, three attempts; $15,000 bond; $30 fee; seal contents.
2. Nebraska SOS, Steps to Obtain a New Notary Commission (web page). https://sos.nebraska.gov/business-services/newnotarysteps, fetched 2026-12-12 (stored copy). Gave: older description of a take-home test, 30-day wait between attempts, third failure ends eligibility; bond, fee, seal.
3. Nebraska SOS, Initial Application for Notary Commission (PDF). https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/GeneralNotaryRegistration.pdf, fetched 2026-12-12. Gave: application questions, oath, test link sent by email.
4. Nebraska SOS, Notary Frequently Asked Questions. https://sos.nebraska.gov/notary-frequently-asked-questions, fetched 2026-12-12. Gave: relatives rule, seal contents, seal placement, separate certificate page, capacity proof not required, name change options, identification methods, venue corrections, journal optional, blanks, pre-signed documents, conviction rules.
5. Nebraska SOS, Steps to Update Your Notary Public Record (PDF). https://sos.nebraska.gov/sites/default/files/doc/business-services/Notary/StepstoUpdateyourNotaryPublicRecord.pdf, fetched 2026-12-12. Gave: name or signature change needs new bond; 30-day renewal timing; resignation process.
6. Title 433 NAC Chapter 6, Notaries Public (rules effective 7/1/21). https://sos.nebraska.gov/sites/default/files/doc/Chapter-6_effective_7.1.21.pdf, fetched 2026-12-12. Gave: certificate completeness, no pre/post-dating, seal placement, new seal at renewal, commission belongs to individual, non-discrimination, residency and bordering states, conviction rules, 45-day address and conviction reports, exam rules, discipline categories, fees.
7. Nebraska Revised Statutes chapter 64 (full chapter). https://nebraskalegislature.gov/laws/laws-index/chap64-full.html, fetched 2026-12-12. Gave: overview of 64-101 to 64-420 (commission, seal, recognition of acknowledgments, Electronic Notary Public Act, Online Notary Public Act).
8. Individual statute pages on nebraskalegislature.gov (statutes.php?statute=...), fetched 2026-12-12: 64-101 (age 19, exam, residency, 4-year term), 64-102 ($15,000 bond, incorporated surety, oath), 64-104 (30-day renewal, late renewal), 64-105 (satisfactory evidence, credible witnesses, personal knowledge), 64-105.01 (relatives and interest), 64-105.02 (signature by mark, notary signing for disabled), 64-105.03 (unauthorized practice, disclaimer, notario publico), 64-112 (moving out of state), 64-113 (removal, 15 days, $1,000), 64-203 (acknowledgment certificate), 64-210 (ink stamp seal), 64-409 (online record, 10 years), 64-411 (online identity, signer location, certificate notation), 64-418 (online presence exceptions), 33-133 (notary fees). Each URL has the form https://nebraskalegislature.gov/laws/statutes.php?statute=64-101.

## Source check on 2026-12-14

NENOT-ID-024 follows [Neb. Rev. Stat. 64-105](https://nebraskalegislature.gov/laws/statutes.php?statute=64-105). The two witnesses each know the signer, have no interest in the transaction, present qualifying ID and swear to identity.

## Not confirmed

- How long a passing exam score stays valid: 90 days (current Steps PDF) vs 2 years (2021 rule). Not used.
- Felony eligibility: rule and FAQ say full pardon needed; statute wording as read is less clear. Not used.
- Fee for a replacement or duplicate commission certificate: $10 (FAQ) vs $15 (rule). Not used.
- Whether Nebraska notaries may certify copies: no statute or SOS page read authorizes it. National copy-certification items excluded.
- Whether a separate travel fee is allowed: only mileage for serving notice is in 33-133. Travel-fee national items excluded.

## Left out

- Exam administration details (attempts, waiting periods, score validity) as question topics.
- Electronic and online certificate of authority fees ($20) and registration fee caps: SOS fees, not notary practice.
- UCC exception detail beyond Article 2 and 2A.
- Discipline categories in 433 NAC 6-007 (total revocation, temporary revocation, admonishment): reported as "likely causes", so not used as fixed keys.
