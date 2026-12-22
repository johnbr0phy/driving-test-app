# North Carolina home inspector practice (accessed 2026-12-22)

This is the North Carolina row of `nhie`. The state's Home Inspector Licensure Board writes its own exam. The National Home Inspector Examination is not part of it.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | North Carolina Home Inspector Licensure Board, Office of State Fire Marshal | https://www.ncosfm.gov/home-inspector-study-guide/open |
| Delivery | Online with a remote proctor through OSFM QUEST (Questionmark and Meazure Learning) | https://www.ncosfm.gov/nc-home-inspector-licensure-board-osfm-quest-exam-candidate-information-bulletinrules-conduct/open |
| Bulletin | Candidate Information Bulletin, 05/26/2026, Rev. 7.0 | https://www.ncosfm.gov/nc-home-inspector-licensure-board-osfm-quest-exam-candidate-information-bulletinrules-conduct/open |
| Study guide | HILB Study Guide, 3/17/2026 | https://www.ncosfm.gov/home-inspector-study-guide/open |
| Questions | 200 multiple choice, one correct answer each, 1 point each. No split between scored and unscored questions is published | https://www.ncosfm.gov/home-inspector-study-guide/open |
| Time | 4 hours (240 minutes), closed book | https://www.ncosfm.gov/home-inspector-study-guide/open |
| Passing score | 70% or greater. A candidate who passes is not told the score | https://www.ncosfm.gov/home-inspector-study-guide/open |
| Pass mark in law | 70% of the questions, 11 NCAC 08 .1007 | https://www.ncosfm.gov/home-inspector-licensure-act-and-board-rules-effective-june-1-2026/open |

No notice of a replacement exam was seen. Sample emails in the bulletin call the exam "HILB 905 (2018 ed.)", but the bulletin does not say which code edition the questions use, so no copy or question states one.

## Exam outline

The bulletin gives five blocks and publishes no count or weight for any of them. The practice counts are Tigertest's own choice, not official figures.

| Block | Official count | Practice items |
|---|---|---:|
| 1. Standards of Practice | not published | 50 |
| 2. Building | not published | 55 |
| 3. Electrical | not published | 30 |
| 4. Mechanical | not published | 40 |
| 5. Plumbing | not published | 25 |

The rule numbers printed beside Mechanical and Plumbing do not match the current rules (.1111 is Heating, .1112 Air Conditioning, .1114 Insulation and Ventilation), so items are placed by subject. The study guide's ten topic heads (structure, roofing, exterior, electrical, plumbing, heating and cooling, insulation and ventilation, interior, fireplaces, contracts and reports) guided the choice of topics.

## Sources and state mapping

The [item references](../../tools/nhie/states/nhie-nc/sources.md) give the source of each question. Of 200 practice questions, 27 adapt national questions and 173 are new. 78 rest on the state's statute or Board rules, and 28 more on the state's residential code text. The [editable rows](../../tools/nhie/states/nc.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py nhie`.

The law source is the Board's compilation, [Home Inspector Licensure Act and Board Rules](https://www.ncosfm.gov/home-inspector-licensure-act-and-board-rules-effective-june-1-2026/open), effective June 1, 2026. It carries the June 1, 2026 amendments to rules .1006, .1101 and .1106 and the new pre-drywall rule .1117. No change taking effect January 1, 2027 appears in it; no other source was searched for one.

Building figures come from Office of State Fire Marshal documents that quote the 2018 NC Residential Code, and each such question names that edition. Set 1 holds the statute, Board rules and code of ethics.

Left out: exam booking, fees, retake waits, course sponsor rules, and systems the state standards exclude.
