# Sources for `adjuster` (All-Lines Claims Adjuster license exam, multi-state)

All 200 questions are original, written from the state content outlines, NAIC model laws,
federal texts and standard policy forms below. No official sample, past item or commercial prep
question was copied, and no prep provider is named. Every document was downloaded and read as
text, fetched 2026-11-30.

There is no national adjuster exam. Each licensing state sets its own exam through a vendor, and
adjusters whose home state issues no license take another state's exam and name it their
designated home state. This bank is the shared all-lines core of the outlines below. State
statutes, deadlines, fees and license terms are left out; the two state-specific siblings
(`txadjuster`, `fladjuster`) carry Texas and Florida law.

## Content outlines (official)
- Pearson VUE, Indiana Insurance Content Outlines, publication #121501, "Content Outlines:
  Effective November 26, 2025":
  https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121501.pdf
  (fetched 2026-11-30). "INDEPENDENT ADJUSTER CONTENT OUTLINE (100 scored and 5 pretest
  questions)": I Indiana laws and department rules 16, II insurance basics 10 (contract law,
  contract basics, concepts, policy structure, common provisions), III personal lines regulations
  3, IV dwelling policies 2, V homeowners policies 14, VI personal auto 8, VII commercial general
  liability and professional liability 12, VIII workers compensation and employers liability 5,
  IX commercial package policies 18 (commercial property, causes of loss, inland and ocean
  marine, farm, crop), X businessowners 1, XI commercial auto and garage 2, XII adjusting losses 7
  (role of the adjuster, insured's duties, investigation, value and loss, releases, dispute
  resolution, report types), XIII building construction 2.
- Pearson VUE, Georgia Insurance Content Outlines, publication #121102, "Content Outlines:
  Effective October 22, 2024" (rev 09/2026):
  https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121102.pdf
  (fetched 2026-11-30). "GEORGIA ADJUSTER EXAMINATION CONTENT OUTLINE (100 scored questions plus
  5 pretest questions)": I property and casualty terms and concepts 23, II general product
  knowledge pertinent to adjusters 48 (Standard Fire Policy, personal lines, commercial lines,
  inland and ocean marine, flood, farm and crop, additional coverages, surety, crime, professional
  liability, umbrella, workers' compensation), III policy contract provisions 15, IV adjuster
  report and loss valuation 9, V Georgia laws 5.
- Pearson VUE, North Carolina Insurance Content Outlines, publication #123415, "Content Outlines:
  Effective March 2, 2026":
  https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123415.pdf
  (fetched 2026-11-30). Adjuster outline: dwelling, homeowners, personal auto, commercial
  coverages, loss and damage valuation, the loss report and North Carolina statutes.

## Exam format (official, used only on the landing, FAQ and `lib/examFacts.ts`)
- Pearson VUE, Indiana Insurance Examination Candidate Handbook, publication #121500 (August
  2026): https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121500.pdf
  (fetched 2026-11-30). Independent Adjuster: 100 questions scored, 105 on the form, 105 minutes
  seat time, passing score 70 (a scaled score). A 40-hour adjuster prelicensing course is listed
  and testing must be completed within six months of the course certificate.
- Pearson VUE, Georgia Insurance Licensing Candidate Handbook, publication #121100 (November
  2026): https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121100.pdf
  (fetched 2026-11-30). Adjuster exam 12-GA-24: 2 hours; the score is the percent of questions
  answered correctly and 70% passes. Georgia accepts nonresident "Adjuster DHS" applications.
- Pearson VUE, North Carolina Insurance Licensing Candidate Handbook, publication #123400
  (October 2025): https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/123400.pdf
  (fetched 2026-11-30). Adjuster: one-part exam, 2 hours 15 minutes, scaled score 0 to 100 with
  70 passing; residents of states with no adjuster exam may test and name North Carolina their
  designated home state.
- State pages for the three PDFs: https://www.pearsonvue.com/us/en/in/insurance.html,
  https://www.pearsonvue.com/us/en/ga/insurance.html and
  https://www.pearsonvue.com/us/en/nc/insurance.html (fetched 2026-11-30).

The pass line in the app is 70 percent of 50. Indiana and North Carolina report a scaled 70, not
a percent correct; Georgia's 70 is a percent correct. Fees are not used.

## Model laws and federal texts (primary)
- NAIC Unfair Claims Settlement Practices Act, Model #900:
  https://content.naic.org/sites/default/files/model-law-900.pdf (fetched 2026-11-30). Section 3
  (flagrant or general business practice), Section 4 A to N (listed practices), Sections 5 and 6
  (statement of charges, cease and desist). Used for REG-001 to REG-004.
- NAIC Unfair Property/Casualty Claims Settlement Practices Model Regulation, Model #902:
  https://content.naic.org/sites/default/files/model-law-902.pdf (fetched 2026-11-30). Section 3
  (days are calendar days), Section 6 (15 days to acknowledge, 21 days to answer the department),
  Section 7 (21 days after proofs of loss, 45-day letters, written denial citing the provision,
  notice of a limitation period to an unrepresented claimant), Section 8 (comparable automobile,
  deductible in subrogation demands, itemized betterment). Used for REG-005 to REG-014. Stems name
  the model, because each state adopts its own periods.
- NAIC Independent Adjuster Licensing Guideline, #1224 (October 2008 text):
  https://content.naic.org/sites/default/files/GL1224.pdf (fetched 2026-11-30). Section 2 (home
  state and designation), Section 4 (who needs no license), Section 5 (emergency adjusters),
  Section 15 (conduct: salvage, represented claimants, no legal advice). Used for REG-015 to
  REG-019 and ADJ-004. An NAIC working group adopted draft edits to this guideline in July 2026
  that are not yet final, so no question uses its numbers (license terms, hours, day counts).
- NAIC State Licensing Handbook, Chapter 18, Insurance Claim Adjusters (working group revision,
  October 2025):
  https://content.naic.org/sites/default/files/inline-files/chapter-18-alwg-final-revisions-2025-10.2.25.pdf
  (fetched 2026-11-30). Public, independent and staff adjusters; home state and designated home
  state. Used for ADJ-001 to ADJ-003.
- 18 U.S.C. 1033, crimes by or affecting persons engaged in the business of insurance:
  https://www.law.cornell.edu/uscode/text/18/1033 (fetched 2026-11-30). Subsection (e), written
  consent. Used for REG-020.
- 24 CFR 3280.2, definition of manufactured home: https://www.law.cornell.edu/cfr/text/24/3280.2
  (fetched 2026-11-30). Used for ADJ-024.
- New York Insurance Law 3404, the 165-line standard fire policy:
  https://www.nysenate.gov/legislation/laws/ISC/3404 (fetched 2026-11-30). Perils, five-day
  cancellation, appraisal award by any two. The suit limitation differs by state and is not used.
- FEMA, National Flood Insurance Program Dwelling Form, Standard Flood Insurance Policy, F-122
  (October 2021): https://www.fema.gov/sites/default/files/documents/fema_F-122-Dwelling-SFIP_2021.pdf
  (fetched 2026-11-30). Flood definition, exclusions, property removed to safety (45 days), proof
  of loss (60 days).

## Standard policy forms (copies filed with or hosted by public bodies and trade groups)
- ISO Homeowners 3 Special Form HO 00 03 04 91, Nevada Division of Insurance copy:
  https://doi.nv.gov/uploadedfiles/doinvgov/_public-documents/Consumers/Home/American_Family/Homesite_HO_00_03_04_91.pdf
  (fetched 2026-11-30). Only provisions unchanged in later editions are used (Coverage B at 10%,
  debris removal 5%, 80% loss settlement, civil authority two weeks, mortgagee 10 days, medical
  payments three years, freezing, pets, business exclusion). Vacancy days, suit limits and dollar
  special limits differ by edition and are not used.
- ISO Personal Auto Policy PP 00 01 01 05:
  https://www.independentagent.com/wp-content/uploads/2024/04/PP00010105.pdf (fetched 2026-11-30).
- ISO Commercial General Liability Coverage Form CG 00 01 07 98:
  https://www.independentagent.com/wp-content/uploads/2024/04/CG00010798.pdf and CG 00 01 12 07
  inside a Pennsylvania PUC filing, https://www.puc.pa.gov/pcdocs/1525108.pdf (fetched 2026-11-30).
- ISO Building and Personal Property Coverage Form CP 00 10 10 00:
  https://www.independentagent.com/wp-content/uploads/2024/04/CP00101000.pdf (fetched 2026-11-30).
- ISO Causes of Loss Special Form CP 10 30 09 17, New York Office of General Services sample:
  https://ogs.ny.gov/system/files/documents/2021/09/cp10300917-sample.pdf (fetched 2026-11-30).
- ISO Business Auto Coverage Form CA 00 01 10 13:
  https://nationalgeneral.com/forms_catalog/CA0001_10012013.pdf (fetched 2026-11-30). Covered auto
  symbols 1, 2, 7, 8 and 9.
- NCCI Workers Compensation and Employers Liability Insurance Policy WC 00 00 00 C, North Carolina
  Rate Bureau copy:
  https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf
  (fetched 2026-11-30). Parts One, Two, Three and Five.

## What could not be loaded or confirmed
- Dwelling (DP), basic and broad causes of loss, business income, businessowners, crime, farm and
  garage forms were not read as full texts. Questions on them stay at the level the three outlines
  state (form names, coverage letters, which form adds which peril) and use no form numbers,
  days or limits.
- The ISO forms above are older editions than some insurers now file. Facts that changed between
  editions (homeowners vacancy days and suit limit, business income waiting hours, special
  limits) are left out.

## Deliberately left out
- Any single state's statutes, claim deadlines, licence terms, continuing education hours, fees
  and penalties. Where a time limit is asked, the stem names the NAIC model or the federal form.
- Dollar limits, fees and fines; no-fault and uninsured motorist rules that states set.
- Exam format facts (question counts, time, pass mark, booking). They are on the landing only.

## Overlap check
Compared every stem and key with `data/texas-adjuster-questions.json`,
`data/florida-adjuster-questions.json` and `data/property-casualty-questions.json` on 2026-11-30.
Sixteen items that matched a sibling's stem and answer were rewritten with another fact or
scenario. The subject is shared, so some concepts (subrogation, declarations, reinsurance) appear
in each bank with different wording.

## Added source
- 7 U.S.C. 1508, Federal Crop Insurance Act, crop insurance:
  https://www.law.cornell.edu/uscode/text/7/1508 (fetched 2026-11-30). The Corporation "may
  insure, or provide reinsurance for insurers of, producers" for losses from natural causes.
  Used for CPR-024.

## Second review, 2026-11-30
A blind keyless review agreed with all 200 keys and an options-only read confirmed twelve surface
cues. Fifteen items were reworded; no key fact changed. Texts re-read on 2026-11-30 for the
rewording, all from the sources listed above:
- Model #902 Section 3 D ("Days" means calendar days) and Section 6 A (acknowledge within fifteen
  days): REG-005 now says the model counts calendar days, since state rules differ and some count
  working days. Section 7 A (written denial refers to the provision): REG-009. Section 8 F
  (deductions itemized and specified as to dollar amount): REG-014.
- Model #900 Section 4 E (compelling insureds to institute suits): REG-003.
- Guideline #1224 Section 15 C (no legal advice) and F (salvage only with written authority from
  the principal): ADJ-004, REG-018.
- HO 00 03 04 91, Coverage A and B exclusion for animals owned or kept by an insured: HOM-014 now
  has the dog damage the dwelling, because Coverage C is named perils and the exclusion sits in the
  dwelling coverage. Section II business exclusion applies to Coverages E and F: HOM-021.
- CP 00 10 10 00 Coinsurance condition (value at the time of loss): CPR-006. CP 10 30 09 17
  exclusions for explosion of steam boilers and artificially generated electrical energy, with fire
  and furnace gas explosion paid: CPR-022.
- CG 00 01 exclusion a., reasonable force exception: LIA-011.
- New York Insurance Law 3404 perils (fire, lightning, removal): HOM-026 now asks which peril is
  outside the form.
- CON-012 no longer says the occupant "moves out", which read as vacancy; ADJ-012 and LIA-017 are
  option rewrites only.

## Official recheck for 2027

- 
