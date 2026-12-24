# New Jersey Cosmetologist-Hair Stylist theory practice (accessed 2026-12-22)

This is the New Jersey row of `cosmetology`. It covers the New Jersey Cosmetologist-Hair Stylist Theory Examination, developed by NIC and delivered by Prometric. Practice has one item per scored question: 100 general theory questions, 5 barbering questions and 5 New Jersey law questions. The 10 unscored questions and the practical exam are omitted. New Jersey's separate beautician theory exam (115 items, 105 of them scored, with no barbering) is not covered.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | New Jersey State Board of Cosmetology and Hairstyling, Division of Consumer Affairs | https://dca.njoag.gov/cos/licensing-requirements/ |
| Vendor | Prometric, since August 3, 2020. The school uploads the candidate's eligibility | https://dca.njoag.gov/cos/Pages/applications.aspx |
| Developer | National-Interstate Council of State Boards of Cosmetology (NIC) | https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf |
| Bulletin | New Jersey Cosmetologist-Hair Stylist Theory Examination CIB, effective December 1, 2026 | https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf |
| Exam name | New Jersey Cosmetologist-Hair Stylist Theory Examination. The law spells the license "cosmetologist-hairstylist" | https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf |
| Questions | 120 with four options, of which 10 are unscored, so 110 scored | https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf |
| Time | 120 minutes | https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf |
| Passing score | At least 75 percent on the theory part, N.J.A.C. 13:28-1.2(b). The bulletin states no mark. Unofficial copy, current through the October 18, 2021 amendment | https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-13-28-1-2 |
| Order | The same rule puts the theory part before the practical part. How the practical is run today is not confirmed | https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-13-28-1-2 |
| Training | 1,200 hours | https://dca.njoag.gov/cos/licensing-requirements/ |

The board's [alerts page](https://dca.njoag.gov/cos/alerts/) announced no replacement of this exam. The board's website refuses automated requests, so a link checker reports its pages as failing; they open in a browser.

## Written exam outline

Counts and percentages are from the [bulletin](https://www.prometric.com/files/njsbch/NJ-Cosmetologist-Hair-Stylist-Theory-CIB-12.1.2026.pdf).

| Subject | Practice items | Share |
|---|---|---|
| Scientific Concepts | 35 | 31.8% |
| Hair Care and Services | 45 | 40.9% |
| Skin Care and Services | 10 | 9.1% |
| Nail Care and Services | 10 | 9.1% |
| Barbering | 5 | 4.5% |
| New Jersey State Law | 5 | 4.5% |
| Unscored items (omitted) | 0 of 10 | |

Barbering and New Jersey State Law are single lines in the outline, with no published subtopics. The topics chosen inside them are ours.

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-nj/sources.md) document the source of each question. Of 110 practice questions, 10 reuse national questions and 100 are new: 5 from the New Jersey Cosmetology and Hairstyling Act, 5 on barbering and 90 general questions from public texts. The law questions quote the Legislature's chapter-law PDFs, such as [P.L. 2025, chapter 171](https://pub.njleg.state.nj.us/Bills/2024/PL25/171_.PDF). The [editable rows](../../tools/cosmetology/states/nj.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-nj.json` lists 90 general questions of 36 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMONJ-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
