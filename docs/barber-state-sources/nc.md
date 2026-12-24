# North Carolina Apprentice Barber written exam (accessed 2026-12-22)

This is the North Carolina row of `barber`. It follows the board's two-part written exam: 10 questions on North Carolina rules and regulations, and the NIC Barber Styling theory exam. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | North Carolina Board of Barber and Electrolysis Examiners | https://www.bbee.nc.gov/barbers/exams/barber-exam-instructions |
| Exam name | Written exam for the apprentice barber license | https://www.bbee.nc.gov/apprentice-barber-exam-instructions-written/open |
| Questions | 10 multiple-choice on North Carolina rules and regulations, then 110 multiple-choice on barbering and hair styling | https://www.bbee.nc.gov/apprentice-barber-exam-instructions-written/open |
| Scored questions | 110 modeled here: all 10 state questions and the 100 weighted NIC questions. The NIC bulletin lists 110 items, 100 of them weighted | https://nictesting.org/wp-content/uploads/formidable/3/NIC_Barber-Styling_Theory_CIB_Eff.-6.1.2018-v.3.1.20.f.pdf |
| Time | 90 minutes: 15 for the state part and 75 for the barbering part | https://www.bbee.nc.gov/apprentice-barber-exam-instructions-written/open |
| Passing score | At least 70 on each part | https://www.bbee.nc.gov/apprentice-barber-exam-instructions-written/open |

The written exam is for the apprentice license. The board's exam page gives registered barber candidates a practical exam only. The two official sheets differ on time: the NIC bulletin allows 90 minutes for its 110 items, while the board's own sheet gives them 75. The board's sheet is used here because it governs this exam. That sheet has no date and still mentions mask rules, but it is the one the board links today. The board's 2026 [rulemaking notices](https://www.bbee.nc.gov/news/rulemaking) propose changes to fees and penalties and none to the exam, so the bank asks about neither.

## Written exam outline

[NIC Barber Styling Theory bulletin, effective June 1, 2018, revised March 1, 2020](https://nictesting.org/wp-content/uploads/formidable/3/NIC_Barber-Styling_Theory_CIB_Eff.-6.1.2018-v.3.1.20.f.pdf). The board links this bulletin from its [exam page](https://www.bbee.nc.gov/barbers/exams/barber-exam-instructions). The percentages apply to the 100 weighted items.

| Subject | Official weight | Practice items |
|---|---|---|
| North Carolina rules and regulations | Separate 10-question part | 10 |
| Scientific Concepts | 35% of the NIC exam | 35 |
| Implements and Equipment | 10% of the NIC exam | 10 |
| Hair Care Services | 40% of the NIC exam | 40 |
| Facial Hair and Skin Care Services | 15% of the NIC exam | 15 |

The board publishes no topic counts inside its 10 state questions. They come from [G.S. Chapter 86B](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_86B.html) and [21 NCAC Chapter 06](http://reports.oah.state.nc.us/ncac/title%2021%20-%20occupational%20licensing%20boards%20and%20commissions/chapter%2006%20-%20barber%20and%20electrolysis%20examiners/chapter%2006%20rules.pdf). Some rules still cite the old Chapter 86A numbers. The statute is now Chapter 86B.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-nc/sources.md) document the source material. Of 110 practice questions, 7 use national sources with state-specific overrides and 103 are new. The [editable rows](../../tools/barber/states/nc.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-nc.json` lists 90 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERNC-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
