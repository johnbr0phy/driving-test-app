# South Carolina title insurance producer exam (accessed 2026-12-22)

This is the South Carolina row, `titleagent-sc`, of `titleagent`. The form has the real exam's 60
questions at the topic counts of the Pearson VUE outline. All questions are original.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Carolina Department of Insurance | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Exam name | South Carolina Title Insurance (InsSC-Title10) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/sc/insurance.html |
| Questions | 60 scored | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125010.pdf |
| Time | 65 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Passing score | Reported score of 70 on a 0 to 100 scale | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |

The handbook says the score is not the percentage or number of correct answers. So 70% is a
practice target (`passIsTarget`). The handbook table lists 60 questions, the same as the scored
count in the outline.

## Scored blueprint

Outline publication 125010, effective September 15, 2026, pages S16 to S18.

| Outline section | Official count | Practice items | Category |
|---|---:|---:|---|
| I. South Carolina laws and regulations pertinent to all lines | 9 | 9 | `taSCLaw` |
| II. Real property | 20 | 20 | `taSCProperty` |
| III. Title and general insurance principles | 13 | 13 | `taSCPolicy` |
| IV. Title exceptions and procedures for clearing title | 18 | 18 | `taSCClearing` |
| Total | 60 | 60 | |

Sections II and IV are not marked as state law in the outline, but most of their questions here
use South Carolina statutes, because deeds, recording, liens and foreclosure turn on state law.

## Question sources

The form adapts 8 national questions and adds 52 new ones. New questions use the South Carolina
Code of Laws as posted by the General Assembly, one South Carolina Supreme Court opinion, federal
statutes on govinfo.gov and the 2021 ALTA forms. The
[source list](../../tools/titleagent/states/titleagent-sc/sources.md) gives the source of each
question, and the [editable rows](../../tools/titleagent/states/sc.json) hold the questions.
Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## References by question

| Question IDs | References and topics |
|---|---|
| LAW-001 | South Carolina Code of Laws, Title 38, Chapter 43; South Carolina Code of Laws, Title 38, Chapter 75 (South Carolina Insurance Law) |
| LAW-002 | South Carolina Code of Laws, Title 38, Chapter 2 (South Carolina Insurance Law) |
| LAW-003, LAW-004 | South Carolina Code of Laws, Title 38, Chapter 75 (South Carolina Insurance Law) |
| LAW-005 | South Carolina Code of Laws, Title 38, Chapter 59 (South Carolina Insurance Law) |
| LAW-006, LAW-007, LAW-008, LAW-009 | South Carolina Code of Laws, Title 38, Chapter 43 (South Carolina Insurance Law) |
| PROP-001 | South Carolina Code of Laws, Title 15, Chapter 67 (Real Property) |
| PROP-002, PROP-004 | South Carolina Code of Laws, Title 62, Chapter 2 (Real Property) |
| PROP-003, PROP-006 | South Carolina Code of Laws, Title 27, Chapter 7 (Real Property) |
| PRO-003 | Wex legal encyclopedia, Cornell Legal Information Institute (Real Property) |
| PROP-007, PROP-008, PROP-016 | South Carolina Code of Laws, Title 30, Chapter 5 (Real Property) |
| PROP-009, PROP-010, PROP-013 | South Carolina Code of Laws, Title 30, Chapter 7 (Real Property) |
| PROP-011 | South Carolina Code of Laws, Title 30, Chapter 9 (Real Property) |
| PROP-012 | South Carolina Code of Laws, Title 12, Chapter 24 (Real Property) |
| PROP-014 | South Carolina Code of Laws, Title 62, Chapter 8 (Real Property) |
| PROP-015 | South Carolina Code of Laws, Title 27, Chapter 5 (Real Property) |
| PROP-017, PROP-018 | Glossaries of BLM Surveying and Mapping Terms, PDF version (Real Property) |
| PROP-019 | South Carolina Code of Laws, Title 33, Chapter 44 (Real Property) |
| PROP-020 | South Carolina Code of Laws, Title 62, Chapter 3 (Real Property) |
| POL-002 | ALTA Commitment for Title Insurance 2021 v. 01.00 (07-01-2021), ALTA redline; 7 CFR part 1927, January 1, 2026 edition (Title and General Insurance Principles) |
| POL-007, PRI-014 | ALTA Commitment for Title Insurance 2021 v. 01.00 (07-01-2021), ALTA redline (Title and General Insurance Principles) |
| POL-018, POL-040, POL-021, POL-009, POL-010, POL-011 | ALTA Owner's Policy comparison chart, 2021 v. 01.00 (07-01-2021) column (Title and General Insurance Principles) |
| PRI-008 | Wex legal encyclopedia, Cornell Legal Information Institute (Title and General Insurance Principles) |
| PRI-010 | ALTA Owner's Policy comparison chart, 2021 v. 01.00 (07-01-2021) column; Wex legal encyclopedia, Cornell Legal Information Institute (Title and General Insurance Principles) |
| POL-012, POL-013 | Business Law and the Legal Environment, v. 1.0, open textbook (Title and General Insurance Principles) |
| CLR-001 | South Carolina Code of Laws, Title 29, Chapter 1 (Title Exceptions and Clearing Title) |
| CLR-002, CLR-017 | South Carolina Code of Laws, Title 29, Chapter 3 (Title Exceptions and Clearing Title) |
| CLR-003 | South Carolina Code of Laws, Title 15, Chapter 35 (Title Exceptions and Clearing Title) |
| CLR-004, CLR-005, CLR-006 | South Carolina Code of Laws, Title 29, Chapter 5 (Title Exceptions and Clearing Title) |
| CLR-007 | South Carolina Code of Laws, Title 29, Chapter 5; South Carolina Code of Laws, Title 29, Chapter 3 (Title Exceptions and Clearing Title) |
| CLR-008 | South Carolina Code of Laws, Title 15, Chapter 11 (Title Exceptions and Clearing Title) |
| CLR-009 | South Carolina Code of Laws, Title 15, Chapter 39 (Title Exceptions and Clearing Title) |
| CLR-010 | South Carolina Code of Laws, Title 12, Chapter 51 (Title Exceptions and Clearing Title) |
| CLR-011 | 28 U.S.C. 2410, 2024 edition (Title Exceptions and Clearing Title) |
| CLR-012 | South Carolina Code of Laws, Title 27, Chapter 31 (Title Exceptions and Clearing Title) |
| CLR-013 | South Carolina Code of Laws, Title 56, Chapter 19 (Title Exceptions and Clearing Title) |
| CLR-014 | Boone v. Quicken Loans, Inc., Opinion No. 27727, filed July 19, 2017 (Title Exceptions and Clearing Title) |
| CLR-015 | 11 U.S.C. 541, 2024 edition (Title Exceptions and Clearing Title) |
| CLR-016 | South Carolina Code of Laws, Title 62, Chapter 3 (Title Exceptions and Clearing Title) |
| CLR-018 | South Carolina Code of Laws, Title 27, Chapter 1 (Title Exceptions and Clearing Title) |

## Not modelled

- Outline topics with no question here: privacy regulation 69-58, rebating and other inducements,
  defamation, condemnation, water and mineral rights, surveys and fictitious names.
- Producer continuing education. The law read (section 38-43-106) names property, casualty, life,
  accident and health producers, not title producers.
- The effect of a false statement in a title application. No South Carolina rule for title insurance
  was read, so no question rests on the general textbook rule.
- Exam fees.

## Recheck

The General Assembly now serves each chapter at an address without `.php`; the older address
redirects. Recheck these chapters after each session, and the outline when Pearson VUE posts a new
edition of publication 125010.

## The bank behind the form

The full-length exam is the 60 questions above. The bank adds 72 general questions (ids `TIASC-X...`), and
68 more are listed by ID in `data/universal/titleagent-sc.json` (21 from other title agent states, 47 from the real estate broker
states), so it holds 200. The copied ones come from the national bank, or are general questions first written for another state's title agent
bank. All of them feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.
