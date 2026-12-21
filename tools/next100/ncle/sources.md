# NCLE Basic (Contact Lens Registry Examination) bank sources

Every question is original, written for Tigertest from the outline and the primary texts below. None is
copied or reworded from ABO-NCLE material (including the sample questions printed in the handbook, which
were not used), a review course, a published study guide or any practice test.

Tags used in `facts.py`: HB (handbook), GPLI-PG (pocket guide), GPLI-MG (management guide), GPLI-LAB,
CLEAR-SUM, CLEAR-ANAT, CLEAR-COMP, EW (EyeWiki page named), FTC, FDA, CDC, CDC-HIPAA.

## Outline (what the exam covers)

- ABO-NCLE, "ABO-NCLE Basic Exam Handbook February 2025" (footer date; copyright ABO-NCLE 2025), 32 pages,
  read in full, fetched 2026-12-07:
  https://www.abo-ncle.org/common/Uploaded%20files/Documents/Exam%20Handbooks%20Feb%2025/ABO-NCLE%20Basic%20Exam%20Handbook%20February%202025.pdf
  "Contact Lens Registry Examination (CLRE) Basic Test Specifications (100 questions)": Domain I Ocular
  Anatomy, Physiology, and Pathology 12; II Refractive Errors 5; III Instrumentation for Measurement and
  Observation 12; IV Prefitting 15; V Diagnostic Fitting 11; VI Dispensing 20; VII Follow-Up 20; VIII
  Regulatory and Administrative 5. Each domain lists its subject matter (for example Domain VII names SEAL,
  CLARE, VLK, SLK, CLPU, dimple veiling, mucin balls, 3 and 9 o'clock staining, corneal molding/warpage),
  and the topic plan in `topics.json` follows those lists. The practice analysis behind the outline was
  conducted in 2019; the handbook says exams are updated about every three years.
- Newer outline check: web searches on 2026-12-07 found the December 2023, August 2024 and February 2025
  handbooks on abo-ncle.org and nothing later; the February 2025 edition is the newest found. The search
  snippet of the ABO-NCLE "Basic Exams" page shows the same CLRE weights (Anatomy 12%, Refractive Errors 5%).
  The page itself returned HTTP 404 to automated fetches, so it was not read.
- Same exam under another name: none. Tigertest has no ABO (NOCE), NCLE or other opticianry exam
  (`scripts/check-duplicates.ts ncle` printed CLEAR). The NOCE is a separate paper for dispensing opticians
  with its own outline and is not built here.

## Format (for the landing and facts, never for questions)

- Same handbook, fetched 2026-12-07. 125 multiple-choice questions, a portion unscored pretest items (the
  CLRE test specifications total 100 questions); 2 hours; secure computer-based exam at Prometric test
  centers or by ProProctor remote proctoring (CLRE Basic can be taken either way; a Spanish form exists);
  offered monthly in four windows (January to March, April to June, July to September, October to
  December). Eligibility: high school diploma, GED or equivalent. Scoring: criterion-referenced, minimum
  passing score set by subject matter experts with the Modified Angoff method; no percentage is published.
  Results show on screen at the end. Retesting: after 14 days; three attempts, then a 90-day wait.
  Certification is renewed every 3 years. Fees are left out.

## Standards and clinical texts (what the facts rest on)

- GP Lens Institute (the education arm of the Contact Lens Manufacturers Association), "Contact Lens
  Clinical Pearls Pocket Guide", 2022 update, read in full, fetched 2026-12-07:
  https://www.gpli.info/wp-content/uploads/2022/07/Pocket-Guide-2022-Update.pdf
  and the earlier edition at https://www.gpli.info/pdf/pearl-fitting-guide.pdf (same content, used to
  cross-check). Gave: vertex conversion chart, diopter to radius chart, SAM/FAP, alignment fit, optical
  zone and peripheral curve effects, lenticular rules, soft toric fitting and LARS, back toric and bitoric
  candidates, multifocal and translating designs, orthokeratology evaluation, keratoconus signs, keratometer
  range extension, piggyback, scleral application, removal, settling, blanching and tear exchange.
- GP Lens Institute, "GP Lens Management Guide", pages 2 (spherical fitting and problem-solving), 8
  (keratoconus) and 9 (flexure, decentration, 3 and 9 o'clock staining), fetched 2026-12-07:
  https://gpli.info/gp-management-02/ , https://gpli.info/gp-management-08/ , https://gpli.info/gp-management-09/
- GP Lens Institute, "Lens Materials and Treatments" (laboratory consultant notes), fetched 2026-12-07:
  https://gpli.info/lab-consultant-materials-treatments/ . Gave: specific gravity and lens position, stiffer
  materials and flexure, plasma treatment, Hydra-PEG storage, abrasive cleaners.
- British Contact Lens Association, "BCLA CLEAR summary" (Contact Lens Evidence-based Academic Reports,
  published March 2021), read in full, fetched 2026-12-07:
  https://bcla.org.uk/common/Uploaded%20files/CLEAR/BCLA%20CLEAR%20summary.pdf
  Gave: test order, fluorescein viewing times, soft lens fit measures (settling, post-blink movement,
  push-up), adaptation times, rub step, case care, daily disposables and infiltrates, aftercare intervals,
  scleral reservoir and oxygen, topography before orthokeratology.
- Stapleton F et al., "CLEAR - Contact lens complications", Contact Lens and Anterior Eye 2021;44:330-367,
  accepted manuscript in the Aston University repository, read for the sections named in the tags,
  fetched 2026-12-07:
  https://publications.aston.ac.uk/id/eprint/42515/1/CLEAR_Complications_Report_PURE.pdf
  Gave: microbial keratitis organisms, risk factors and signs, CLPU, CLARE, infiltrative keratitis,
  microcysts, striae and folds, new vessels, blebs, polymegethism, warpage, SEAL, mucin balls, 3 and 9
  o'clock staining, dellen, vascularized limbal keratitis, ptosis, papillary conjunctivitis,
  solution-induced corneal staining, tight lens syndrome, abrasion, lens binding.
- Downie LE et al., "CLEAR - Anatomy and physiology of the anterior eye", Contact Lens and Anterior Eye
  2021;44:132-156, accepted manuscript in the Aston University repository, fetched 2026-12-07:
  https://publications.aston.ac.uk/id/eprint/42506/2/CLEAR_Anatomy_Report_2021.pdf
  Gave: corneal layers and thickness, radius, oxygen sources, glucose, hypoxia and edema, endothelial pump,
  overnight swelling, limbal stem cells, nerves of the cornea and lids, meibomian, goblet and accessory
  lacrimal glands.
- American Academy of Ophthalmology, EyeWiki, fetched 2026-12-07:
  https://eyewiki.org/Keratoconus (signs, hydrops);
  https://eyewiki.org/Eye_in_Numbers (break-up time, phenol red thread);
  https://eyewiki.org/Diagnostic_Testing_for_Dry_Eye (Schirmer and break-up time procedure, dyes);
  https://eyewiki.org/Slit_Lamp_Examination (illumination, filters, magnification, set-up);
  https://eyewiki.aao.org/Contact_Lenses (Dk, Dk/t, wetting angle, materials, toric stabilization,
  presbyopic designs, hybrid and scleral lenses, tints, bandage lenses, contraindications, decorative lenses);
  https://eyewiki.org/Contact_Lens_Complications and https://eyewiki.org/Allergic_Conjunctivitis (cross-checks).
- FDA, "Hydrogen Peroxide Solution" (content current as of 2023-07-27), fetched 2026-12-07:
  https://www.fda.gov/medical-devices/contact-lenses/hydrogen-peroxide-solution
- FDA, "Types of Contact Lenses" (content current as of 2018-01-16), fetched 2026-12-07:
  https://www.fda.gov/medical-devices/contact-lenses/types-contact-lenses
- CDC, "About Cleaning, Disinfecting, and Storing Contact Lenses", "About Contact Lens Types" and
  "Preventing Eye Infections When Wearing Contacts" (each dated May 27, 2025), fetched 2026-12-07:
  https://www.cdc.gov/contact-lenses/about/about-cleaning-disinfecting-and-storing-contact-lenses.html
  https://www.cdc.gov/contact-lenses/about/about-contact-lens-types.html
  https://www.cdc.gov/contact-lenses/prevention/index.html

## Law

- Federal Trade Commission, "The Contact Lens Rule: A Guide for Prescribers and Sellers" (June 2020,
  edited December 2021 and February 2023), the FTC's guide to 16 CFR Part 315 and the Fairness to Contact
  Lens Consumers Act, fetched 2026-12-07:
  https://www.ftc.gov/business-guidance/resources/contact-lens-rule-guide-prescribers-sellers
  Gave: automatic release at the end of the fitting, no purchase, fee or waiver, one-year minimum expiry,
  40 business hours to a designated agent, eight business hours for verification and passive verification,
  the business hour definition, three-year records, brand substitution and private label lenses.
- CDC and HHS, "HIPAA Privacy Rule and Public Health", Appendix A "Selected Privacy Rule Concepts and
  Definitions" (MMWR 2003), fetched 2026-12-07:
  https://www.cdc.gov/mmwr/preview/mmwrhtml/m2e411a2.htm
  Gave: protected health information, covered entity, accounting of disclosures (six years).

## What could not be confirmed

- ANSI Z80.20 tolerances (base curve, diameter, power): the standard is paywalled and the secondary sources
  found disagree on the power tolerance, so no tolerance figure is on the fact sheet.
- FDA soft lens material groups (I to IV by water content and ionic charge): no FDA document listing them
  could be opened, so the groups are not asked directly.
- Keratometer, radiuscope and lensometer operating detail: AAO BCSC excerpts, StatPearls and Contact Lens
  Spectrum returned HTTP 403, NCBI Bookshelf a browser check. Instrument facts are limited to what the GPLI
  guides, EyeWiki and CLEAR state (range extension, flexure check, slit lamp, tear tests and dyes).
- HHS's own HIPAA pages and eCFR Part 164 refused automated fetches; the CDC and HHS MMWR guidance was used.
- Systemic drugs and diseases that affect lens wear (thyroid, diabetes, Sjogren's, arthritis): no primary
  text with settled, candidate-level rules was read, so the bank has no items on them.
- When solution-induced corneal staining peaks: a blind reader on 2026-12-07 recalled 2 to 4 hours, not the
  one hour on the fact sheet (F195), and the CLEAR complications report could not be re-read in that pass.
  NCLE-FOL-032 now asks how the staining presents (F193, same report section); F195 is not asked.
- The inside-out ("taco") check for soft lenses: the FDA patient booklets found are scanned images.

## What was left out

- Fees, exam statistics, pass rates and anything about the test itself in questions.
- State licensing rules for contact lens fitters and who may fit lenses: they vary by state.
- Claimed shares and single-study results (how many wearers get a complication, odds ratios).
- Product-specific fitting rules that vary by manufacturer (orthokeratology candidate limits, scleral
  clearance targets, brand fitting guides).
- Inventory, ordering and record-retention periods under state law (Domain VIII administrative items):
  no federal primary source sets them.
- Lens modification (in-office polishing, edge work): no primary text read.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://pmc-oa-opendata.s3.amazonaws.com/PMC9673940.1/PMC9673940.1.pdf

https://www.accessdata.fda.gov/cdrh_docs/pdf19/K191872.pdf

https://www.accessdata.fda.gov/cdrh_docs/pdf24/P240045C.pdf

https://www.accessdata.fda.gov/cdrh_docs/pdf22/P220007D.pdf

https://pmc-oa-opendata.s3.amazonaws.com/PMC10276711.1/PMC10276711.1.pdf

https://americanboardofoptometry.org/wp-content/uploads/2023/09/CLEAR-Medical-Use-of-Contact-Lenses.pdf

- Gustafson et al., Short-Term Fit Assessment of a Novel Daily Disposable, Toric, Silicone Hydrogel Contact Lens, read 2026-12-21. https://pmc-oa-opendata.s3.amazonaws.com/PMC9673940.1/PMC9673940.1.pdf
  NCLE-PRE-018

- FDA 510(k) K191872, Menicon 3% Hydrogen Peroxide Cleaning and Disinfecting Solution, read 2026-12-21. https://www.accessdata.fda.gov/cdrh_docs/pdf19/K191872.pdf
  NCLE-DSP-018

- FDA Optimum Infinite Orthokeratology Lenses II labeling, P240045, read 2026-12-21. https://www.accessdata.fda.gov/cdrh_docs/pdf24/P240045C.pdf
  NCLE-DSP-030

- BCLA CLEAR Complications Report, read 2026-12-21. https://publications.aston.ac.uk/id/eprint/42515/1/CLEAR_Complications_Report_PURE.pdf
  NCLE-FOL-025, NCLE-FOL-018

- BCLA CLEAR Summary, read 2026-12-21. https://bcla.org.uk/common/Uploaded%20files/CLEAR/BCLA%20CLEAR%20summary.pdf
  NCLE-DIA-002

- FDA Precision7 serafilcon A soft lens package insert, P220007, read 2026-12-21. https://www.accessdata.fda.gov/cdrh_docs/pdf22/P220007D.pdf
  NCLE-DSP-006, NCLE-DSP-026

- Chaudhary et al., Contact lenses in dry eye disease and associated ocular surface disorders, read 2026-12-21. https://pmc-oa-opendata.s3.amazonaws.com/PMC10276711.1/PMC10276711.1.pdf
  NCLE-DSP-040

- AAO EyeWiki Slit Lamp Examination, read 2026-12-21. https://eyewiki.org/Slit_Lamp_Examination
  NCLE-INS-007

- Jacobs et al., BCLA CLEAR Medical use of contact lenses, 2021, read 2026-12-21. https://americanboardofoptometry.org/wp-content/uploads/2023/09/CLEAR-Medical-Use-of-Contact-Lenses.pdf
  NCLE-PRE-031
