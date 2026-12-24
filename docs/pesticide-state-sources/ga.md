# Georgia pesticide applicator General Standards exam (accessed 2026-12-22)

This is the Georgia row of `pesticide`. It covers the General Standards exam that every commercial applicator takes. A commercial license also needs at least one category exam, which is outside this bank. The structural pest control exams on the same site are a different program and are not used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Georgia Department of Agriculture | https://rules.sos.ga.gov/GAC/40-21-3 |
| Exam name | General Standards examination, commercial applicators | https://www.gapestexam.com/examInfo.cfm |
| Delivery | By computer at participating technical colleges, booked at gapestexam.com | https://www.gapestexam.com/examInfo.cfm |
| Questions | Not published | https://www.gapestexam.com/examInfo.cfm |
| Time | 2.5 hours ("All exams have a 2.5 hour time limit") | https://www.gapestexam.com/examInfo.cfm |
| Passing score | 70 percent on General Standards and on at least one category exam | https://www.gapestexam.com/examInfo.cfm and https://rules.sos.ga.gov/GAC/40-21-3 |
| Fee | $45 testing center fee | https://www.gapestexam.com/examInfo.cfm |
| Minimum age | 18 for commercial certification | https://rules.sos.ga.gov/GAC/40-21-3 |

The exam page carries no date. The question count and the weight of each area are not published, so the 100-question form and its split are practice choices, and the row says so in `testsHeading` and `note`.

## Outline and practice split

[Rule 40-21-3-.01(a)](https://rules.sos.ga.gov/GAC/40-21-3), version effective December 21, 2026, lists ten areas without weights.

| Category | Outline area | Practice items |
|---|---|---:|
| Georgia: Licensing & Contractors | 8 Laws and regulations (state) | 9 |
| Georgia: Supervising Uncertified Applicators | 9 Supervisors of noncertified applicators, and 8 (state) | 6 |
| Georgia: Records, Posting & Vehicle Marking | 8 Laws and regulations (state) | 8 |
| Federal Pesticide Laws | 8 Laws and regulations (federal) | 4 |
| Pest Management & IPM | 4 Pests | 8 |
| Pesticide Labeling | 1 Label and labeling comprehension | 10 |
| Formulations & Adjuvants | 5 Pesticides | 10 |
| Pesticide Hazards & First Aid | 2 Safety | 10 |
| Personal Protective Equipment | 2 Safety | 6 |
| Pesticides in the Environment | 3 Environment | 10 |
| Transport, Storage & Emergencies | 2 Safety (storage, transport), and 10 Professionalism (product stewardship) | 7 |
| Mixing, Calibration & Application | 6 Equipment, and 7 Application techniques | 12 |
| Total | | 100 |

## Rules in force

The Secretary of State's rule pages print two versions of several rules: "Effective until 12/21/2026" and "Effective 12/21/2026". Only the second is used. Changes that older study material misses:

- Aquatic recertification rose from 6 to 10 hours (40-21-4-.01).
- Private recertification by training rose from 3 to 5 hours (40-21-4-.03).
- Private applicators now keep records, and commercial records need the EPA registration number (40-21-5).
- Uncertified applicators must be trained and at least 18, or 16 in one family case (40-21-6-.02 and .04).
- Supervision does not cover aerial work, and drones count as aerial (40-21-6-.01, 40-21-2-.01).
- Contractor vehicles must be marked (40-21-9-.03).

The agency's copy of the Pesticide Use and Application Act (O.C.G.A. 2-7-90 onward) is current through the 2022 session. It is used only where the rules are silent: contractor staffing and license term, and the bar on local ordinances. No fee is tested.

## Sources and state mapping

The [item references](../../tools/pesticide/states/pesticide-ga/sources.md) list the source of each question. Of 100 practice questions, 13 use national sources with state-specific overrides and 87 are new. The [editable rows](../../tools/pesticide/states/ga.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py pesticide`.

## Questions added from the national bank

`data/universal/pesticide-ga.json` lists 100 questions of `data/pesticide-applicator-questions.json` by ID, which brings the practice bank to 200. The full-length practice exam keeps its 100 questions: the added ones (ids `PESTGA-X...`) are in the training sets and in the three short tests, which split all 200. They cover all nine shared topics. The file also names the 100 national questions left out and why (9 already adapted here, 3 that repeat a Georgia question or miss its rules, 1 close to a state question, 2 of the easiest, 22 not read for this state, 5 read for this state and judged not to fit, 6 too close to another question in the list, 10 dropped to reach exactly 200, 42 older ones passed over for newer ones). The independent state-fit review of the list is recorded in its `review` field; while that is null the list is unreviewed.
