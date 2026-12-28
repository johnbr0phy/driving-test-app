# Georgia adjuster exam (accessed 2026-12-22)

State version `adjuster-ga` of `adjuster`: the individual Adjuster license, property and casualty, Pearson VUE exam 12-GA-24. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Georgia Office of the Commissioner of Insurance and Safety Fire | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121100.pdf |
| Vendor | Pearson VUE | https://www.pearsonvue.com/us/en/ga/insurance.html |
| Exam | 12-GA-24, Adjuster | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121100.pdf |
| Outline | Georgia Insurance Content Outlines #121102, revision September 2026, outline effective October 22, 2024 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121102.pdf |
| Questions | 100 scored plus 5 unscored pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121102.pdf |
| Time | 2 hours | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121100.pdf |
| Passing score | 70% of the questions correct. Rule 120-2-3-.09(2) also sets 70% | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121100.pdf and https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-120-2-3-.09 |
| Exam requirement | Rule 120-2-3-.25(1)(d) requires resident adjuster applicants to pass the adjuster exam | https://oci.georgia.gov/document/document/120-2-3-25pdf/download |
| State law share | 5 of 100 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121102.pdf |

## Blueprint

The outline gives section II one count. The split of its 48 questions into four categories is Tigertest's choice.

| Category | Official section | Official items | Practice items |
|---|---|---:|---:|
| `gaAdjLaw` | V. Georgia laws, rules and regulations | 5 | 5 |
| `gaAdjReport` | IV. Responsibilities and duties of an adjuster, report | 9 | 9 |
| `gaAdjProvisions` | III. Policy contract provisions | 15 | 15 |
| `gaAdjTerms` | I. Insurance terms and related concepts | 23 | 23 |
| `gaAdjDwelling` | II. A and B, fire policy and personal lines | 48 in all | 14 |
| `gaAdjAuto` | II. G, personal and business auto | | 9 |
| `gaAdjCommercial` | II. C to F and H, commercial property, marine, flood, crop, additional coverages | | 14 |
| `gaAdjLiability` | II. C, I, J, L and M, general liability, bonds, crime, umbrella, workers compensation | | 11 |
| Total | | 100 | 100 |

## Law in force

- Adjuster conduct is cited from House Bill 254 of 2021 as passed (Act 185, effective July 1, 2021), on the Governor's site: https://gov.georgia.gov/document/2021-signed-legislation/hb-254/download . It added O.C.G.A. 33-23-43.3 to 33-23-43.8.
- The valued policy law is cited from Senate Bill 137 of 2016 as passed, which rewrote O.C.G.A. 33-32-5: https://www.legis.ga.gov/api/legislation/document/20152016/160382 . A search on 2026-12-22 found no later amendment.
- Rules are cited from the Cornell copy of the Georgia rules, and Rule 120-2-3-.25 from the department's own PDF. The Secretary of State's rules site refuses automated reads. Rule 120-2-52-.03 is used as amended effective July 1, 2022.
- The crop loss notice period is cited from section 14(b)(1) of the Risk Management Agency's Common Crop Insurance Policy, Basic Provisions, 27-BR, released April 2026: https://www.rma.usda.gov/sites/default/files/2026-06/Basic-Provisions-27-BR.pdf . It replaces 7 CFR 457.8, which was removed from the CFR effective May 1, 2026 (91 FR 16151).
- House Bill 1344 of 2026 changes O.C.G.A. 33-24-44(c) and 33-6-9 and adds sections from January 1, 2027 (see [the property and casualty notes](../insurance-state-sources/pc-ga.md)). No question rests on them.
- No open official page prints the current Code text. No question rests on a section that could be read only in the 2020 print volumes, so insurer definitions, binders, the Commissioner's penalties and unfair claims acts in O.C.G.A. 33-6-34 have no question of their own.
- Comparative negligence is asked as the general partial rule from an open textbook, with a driver 60% at fault, and not as a Georgia statute.

## Question sources

The editable file `tools/adjuster/states/ga.json` maps 48 national questions by `nationalId` to `tools/adjuster/national.json` and holds 52 separate items. 12 questions rest on Georgia law or rules: the 5 of section V, and 7 in sections I and IV where Georgia sets the rule (valued policy, salvage, betterment, repair estimates, total loss market area, payment and notice to an agent). National questions that cite NAIC models were not reused, because that site refuses automated reads.

Form questions quote the standard ISO and NCCI editions named in the source list. Where a figure differs between editions, the stem names the edition.

The [source list](../../tools/adjuster/states/adjuster-ga/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 5 unscored pretest questions.
- The Public Adjuster exam (12-GA-20), and the workers' compensation and crop hail adjuster licenses.
- Outline topics with no question: ocean marine hull, freight and P&I, aviation, title insurance, errors and omissions, robbery and burglary definitions, third party administrators, the Automobile Insurance Plan, the FAIR Plan, the guaranty association and financial responsibility.

## The bank behind the form

The full-length exam is the 100 questions above. The bank adds 100 general questions, so it holds 200. They
feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.

7 of them are kept in this state's own file (ids `ADJGA-W...`). The other 93 belong to the
other adjuster state banks: `data/universal/adjuster-ga.json` lists them by ID, and they show here as
`ADJGA-X...`. Each keeps the evidence and difficulty record of the bank it comes from. An independent reader
compared every added question with this state's law, forms, outline and own questions. The result is in the
list's `review` field.
