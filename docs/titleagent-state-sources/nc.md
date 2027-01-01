# North Carolina Title Agent exam (accessed 2026-12-22)

This is the North Carolina row of `titleagent`. The form has the 50 questions of the state exam and
covers all seven sections of the state's title outline. North Carolina gives one exam with one passing
score, not separate general and state parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | North Carolina Department of Insurance | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Exam name | North Carolina Title Agent (exam 46) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Questions | 50 four-option multiple choice | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Time | 1 hour | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Fee | $45 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |
| Passing score | Scaled score of 70 on a 0 to 100 scale | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf |

The scaled score is not a percentage of questions correct, and the handbook gives no raw percentage.
The practice form therefore treats 70% as a practice target. The outline gives no pretest count for this exam.

## Exam outline

Candidate handbook, March 2026, #123400; content outline effective March 2, 2026 (the next one applies from February 19, 2027). The state publishes no
weight for any section, so the practice counts are Tigertest's own split.

| Section | Topic | Practice items |
|---|---|---:|
| I | Title insurance terms and concepts | 8 |
| II | Title insurance policies approved by ALTA | 9 |
| III | Types of real estate ownership | 6 |
| IV | Rights and interests | 7 |
| V | Legal descriptions | 5 |
| VI | Methods of transfer and conveyances | 7 |
| VII | North Carolina statutes and regulations pertinent to title insurance | 8 |

Section VII is the only section devoted to state insurance law. It cites
[Article 26](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_58/Article_26.html) and
[Article 33](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_58/Article_33.html) of
G.S. Chapter 58. The three short tests divide up the whole bank.

## Sources and state mapping

The [item references](../../tools/titleagent/states/titleagent-nc/sources.md) give the source of each
question. Of 50 practice questions, 6 use national questions with North Carolina overrides and 44 are new.
The [editable rows](../../tools/titleagent/states/nc.json) identify the source of each inherited item.
Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## The bank behind the form

The full-length exam is the 50 questions above. The bank adds 71 general questions (ids `TIANC-X...`), and
79 more are listed by ID in `data/universal/titleagent-nc.json` (27 from other title agent states, 52 from the real estate broker
states), so it holds 200. The copied ones come from the national bank, or are general questions first written for another state's title agent
bank. All of them feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.

## Official recheck for 2027

- - Pearson VUE, North Carolina Insurance Content Outlines #123415 (12/2026) and handbook #123400 (rev 03/2026), https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123415.pdf, fetched 2027-01-01: title agent 50 questions, 1 hour, scaled 70. Current outline effective March 2, 2026; from February 19, 2027 foundation surveys are removed, nothing else changes. Repair 2027-01-01: Updated the exam outline dates, with the next outline applying from February 19 2027.
