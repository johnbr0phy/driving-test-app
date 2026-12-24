# South Carolina adjuster exam (accessed 2026-12-22)

State version `adjuster-sc` of `adjuster`: the Property, Casualty, Surety and Marine Insurance Adjuster exam, Pearson VUE InsSC-PCSMAdj11. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Carolina Department of Insurance | https://www.pearsonvue.com/us/en/sc/insurance.html |
| Vendor | Pearson VUE | https://www.pearsonvue.com/us/en/sc/insurance.html |
| Exam | InsSC-PCSMAdj11, Property, Casualty, Surety and Marine Adjuster | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Outline | South Carolina Insurance Supplement, effective September 15, 2026 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125010.pdf |
| Questions | 100 scored plus 5 unscored pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125010.pdf |
| Time | 120 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Passing score | A reported score of 70. It is a scaled score, not a percent correct, so 70% here is a practice target | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Fee | $59 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125000.pdf |
| Exam requirement | Section 38-91-70 requires a written exam on adjuster duties and this State's insurance laws | https://www.scstatehouse.gov/code/t38c091.php |
| State law share | 12 of 100 in section I, plus auto and workers' compensation law inside section IV | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/125010.pdf |

## Blueprint

The outline gives section IV one count. The split of its 61 questions into seven categories, and of section I into two, is Tigertest's choice.

| Category | Official section | Official items | Practice items |
|---|---|---:|---:|
| `adjSCLicense` | I. Insurance laws pertinent to all adjusters | 12 in all | 7 |
| `adjSCClaims` | I. Insurance laws pertinent to all adjusters |  | 5 |
| `adjSCAuto` | IV. G, South Carolina auto law | 61 in all | 7 |
| `adjSCComp` | IV. K, South Carolina workers' compensation law |  | 8 |
| `adjConcepts` | II. Insurance terms and related concepts | 11 | 11 |
| `adjContracts` | III. Contract provisions | 8 | 8 |
| `adjHomeowners` | IV. A, B and F, dwelling, homeowners, flood |  | 12 |
| `adjPersonalAuto` | IV. G, personal auto |  | 5 |
| `adjCommProperty` | IV. C, D, E, I and J, commercial property, marine, bonds, crime |  | 16 |
| `adjLiability` | IV. C and F, general liability, umbrella, surplus lines |  | 8 |
| `adjCommAutoWc` | IV. G and K, commercial auto, workers compensation policy |  | 5 |
| `adjPractice` | V. Adjuster duties and responsibilities | 8 | 8 |
| Total | | 100 | 100 |

## Law in force

- 2026 Act No. 209 (S.196), effective May 19, 2026, repealed Title 38, Chapter 47 and enacted Chapter 91, Adjusters. The outline effective September 15, 2026 still cites 38-47-10, 38-47-15, 38-47-20, 38-47-40 and 38-47-70. Every licensing question uses Chapter 91. When the outline is reissued, check its new references.
- Regulation 69-1 on catastrophe adjusting was written under the old law and is still in the Code of Regulations and the outline. One question uses it, on who announces a catastrophe.
- Section 15-38-15 is used as amended by 2025 Act No. 42, effective January 1, 2026.
- The dollar floor of the punitive damages cap in Section 15-32-530 is adjusted for inflation each year. The question uses the three times rule, which gives the larger figure.
- None of the cited sections shows an amendment taking effect on January 1, 2027.

## Question sources

The editable file `tools/adjuster/states/sc.json` maps 20 national questions by `nationalId` to `tools/adjuster/national.json` and holds 80 separate items. National questions that cite NAIC models were not reused, because that site refuses automated reads.

Form questions quote the ISO and NCCI editions named in the source list. Where a figure differs between editions, the stem names the edition.

The [source list](../../tools/adjuster/states/adjuster-sc/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 5 unscored pretest questions.
- The separate Commercial Lines (75), Personal Lines (80), Workers' Compensation (60), Crop Hail (50) and Public Adjuster (60) exams.
- Outline topics with no question: farm forms, ocean marine hull and P&I, aviation, boatowners, difference in conditions, condominium and builders risk forms, fiduciary and judicial bonds, the federal terrorism program and the Wind and Hail Underwriting Association's own rules. No dated open source with the needed wording was found, or the topic gave only common sense questions.

## The bank behind the form

The full-length exam is the 100 questions above. The bank adds 100 general questions, so it holds 200. They
feed the three short tests and the training sets, and never the full-length exam. `bank` in
`lib/stateVariantSpecs.json` holds the count of each section, and `blueprint` stays the exam's own count.

One of them is kept in this state's own file (id `ADJSC-W...`). The other 99 belong to the
other adjuster state banks: `data/universal/adjuster-sc.json` lists them by ID, and they show here as
`ADJSC-X...`. Each keeps the evidence and difficulty record of the bank it comes from. An independent reader
compared every added question with this state's law, forms, outline and own questions. The result is in the
list's `review` field.
