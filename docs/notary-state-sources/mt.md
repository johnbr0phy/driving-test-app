# Montana Notary Public exam (notary-mt): sources

State version `notary-mt` of the Notary family (`/notary/mt/*`). The bank mixes 60 questions on Montana law (`tools/notary/states/mt.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Montana law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Secretary of State or an entity it approves | MCA 1-5-620 |
| Pass score | 80% | https://sosmt.gov/notary/applying-for-a-commission-new-and-renewal/ |
| Required course | At least 4 hours of approved notary education within 12 months before applying (renewal: 4 hours in prior 12 months or 2 hours in each of prior 3 years) | MCA 1-5-620 ; https://sosmt.gov/notary/academy |
| Study source | Course of study on notarial laws, rules, procedures and ethics offered by the Secretary of State or approved entity | MCA 1-5-620 |

## Sources

1. Montana Secretary of State, Applying for a Commission (New and Renewal). https://sosmt.gov/notary/applying-for-a-commission-new-and-renewal/ . Fetched 2026-12-12. Gave: eligibility, 4-hour training, exam, 80% pass, three-failure wait, six-month exam window, $25,000 bond, 4-year term, $25 fee, steps.
2. Montana Secretary of State, Notary Academy. https://sosmt.gov/notary/academy . Fetched 2026-12-12. Gave: approved course list, 4-hour fundamentals and 2-hour remote courses, exam required for new and renewing applicants.
3. Montana Secretary of State, About Your Notary Commission. https://sosmt.gov/?p=29859 . Fetched 2026-12-12. Gave: $25,000 bond, $10 fee, 30-day change reporting, journal retention, resignation, reciprocity with Wyoming and North Dakota, remote location rule.
4. Montana Code Annotated 2025, Title 1, Chapter 5, Part 6 (Notarial Acts), section index. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/sections_index.html . Fetched 2026-12-12. Gave: current section list.
5. MCA 1-5-603. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0030/0010-0050-0060-0030.html . Fetched 2026-12-12. Gave: appearance, remote rules, identification, 3-year expired ID limit, credible witness, representative capacity refusal.
6. MCA 1-5-616. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0160/0010-0050-0060-0160.html . Fetched 2026-12-12. Gave: signature and stamp content, blue or black ink, electronic stamp.
7. MCA 1-5-618. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0180/0010-0050-0060-0180.html . Fetched 2026-12-12. Gave: journal format, entries, prohibited entries, 10-year retention, recordings, custody, inspection.
8. MCA 1-5-619. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0190/0010-0050-0060-0190.html . Fetched 2026-12-12. Gave: qualifications, residency alternatives, $25,000 assurance, filing window, 4-year term, one commission.
9. MCA 1-5-620. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0200/0010-0050-0060-0200.html . Fetched 2026-12-12. Gave: exam and education rules.
10. MCA 1-5-621. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0210/0010-0050-0060-0210.html . Fetched 2026-12-12. Gave: grounds for discipline, 30-day felony notice.
11. MCA 1-5-623. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0230/0010-0050-0060-0230.html . Fetched 2026-12-12. Gave: signature by another at the principal's direction.
12. MCA 1-5-625. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0250/0010-0050-0060-0250.html . Fetched 2026-12-12. Gave: prohibited acts, entity conflict, advertising statement, notario ban.
13. MCA 1-5-626. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0260/0010-0050-0060-0260.html . Fetched 2026-12-12. Gave: $10 fee cap, travel and remote fees, copy fees, employer collection.
14. MCA 1-5-632. https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0320/0010-0050-0060-0320.html . Fetched 2026-12-12. Gave: unlawful acts, $2,500 fine and one-year penalty.
15. Montana Secretary of State Notary Public Handbook (HTML, undated). https://sosmt.gov/Portals/142/Notary/misc/Handbook.html . Fetched 2026-12-12 (first 100,000 characters). Gave: practice guidance on certified copies, signature witnessing, foreign-language certificates, specialized acts, stamp changes, relatives, venue.

## Source check on 2026-12-14

MTNOT-ID-026 follows [MCA 1-5-603](https://mca.legmt.gov/bills/mca/title_0010/chapter_0050/part_0060/section_0030/0010-0050-0060-0030.html). One credible witness known to the notary can identify the signer under oath or affirmation in person.

## Not confirmed

- Exam length, time limit and format: not stated on the official pages read.
- The HTML handbook is undated and partly outdated (it shows a $10,000 bond and an older exam rule); only handbook facts that the statute does not contradict were used.
- Stamp shape and size: given only in the old handbook; left out.
- MCA 1-5-617 (stamping device) and 1-5-622 (refusal) could not be read; no questions rely on them.

## Left out

- Exam admin (retake wait, booking, application fee).
- Motor vehicle title rules from the old handbook.
- Solemnization of marriage (1-5-630): not read.
