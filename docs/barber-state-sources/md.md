# Maryland Barber theory practice (accessed 2026-12-22)

This is the Maryland row of `barber`. It covers the written Barber Theory Examination that PSI gives for the Maryland Board of Barbers. The practical exam and the separate Master Barber and Barber Stylist exams are not modelled.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Maryland Board of Barbers, Maryland Department of Labor | https://labor.maryland.gov/license/barbers/barbersexam.shtml |
| Vendor | PSI | https://labor.maryland.gov/license/barbers/barbersexam.shtml |
| Bulletin | Barber, Master Barber and Barber Stylist Candidate Information Bulletin, updated 7/29/26, page 6 | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Exam name | Barber Theory Examination | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Scored questions | Not published. The Barber heading reads "Scored items; 10 Non-scored items" with the number left out | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Unscored questions | 10 | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Passing score | 70 percent correct | https://test-takers.psiexams.com/api/content/bulletin/4175 |
| Practical exam | Separate and also required, 70 percent to pass | https://test-takers.psiexams.com/api/content/bulletin/4175 |

The copy of the bulletin on the Board's own site (https://labor.maryland.gov/license/barbers/bar-ttg.pdf, dated 10/29/2024) is older and leaves out the same number. The Master Barber heading in the current bulletin gives 100 scored items for that exam only. No replacement exam is announced in the bulletin.

## Written exam outline

The outline is published as percentages that add up to 100. The practice form has 100 questions, so each percentage is also the number of practice items. The 100 is Tigertest's choice, not an official count.

| Subject | Weight | Practice items |
|---|---:|---:|
| Safety, Sanitation and Disinfection | 25% | 25 |
| Client Consultation and Professional Conduct | 3% | 3 |
| Hair, Scalp and Skin Anatomy | 10% | 10 |
| Shampooing, Conditioning and Scalp Care | 7% | 7 |
| Hairstyling | 5% | 5 |
| Haircutting | 15% | 15 |
| Chemical Services | 15% | 15 |
| Shaving | 10% | 10 |
| Maryland Laws and Regulations | 10% | 10 |

The bulletin splits the Maryland subject into licensing and sanitation requirements and names COMAR 09.16.01, .02 and .03 and Title 4 of the Business Occupations and Professions Article as references.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-md/sources.md) document the source of each question. Of 100 practice questions, 10 adapt national questions and 90 are new. 12 rest on Maryland's own statute or rules: the ten law questions and two on disinfectant and blood waste. The [editable rows](../../tools/barber/states/md.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

Maryland's rule sets an EPA-registered, hospital-grade tuberculocidal disinfectant, so no question says that another type is enough in a Maryland shop. Left out: fees and penalty amounts, the exam process, school rules, and the number of apprentices a master barber may have, because the statute and the regulation state it differently (section 4-507 and COMAR 09.16.01.02).

## Questions added from other state banks

`data/universal/barber-md.json` lists 100 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERMD-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
