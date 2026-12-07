# COA (IJCAHPO Certified Ophthalmic Assistant) bank sources

Every question in this bank is original, written for Tigertest from the facts in `facts.py`, which come from the official and primary clinical sources below. None is copied, adapted or reworded from IJCAHPO's examinations, sample questions, practice tests, study guides or any commercial prep. All pages were read on 2026-12-07. The topic plan is in `topics.json`.

## Outline and format (IJCAHPO, the exam owner)

These documents set the blueprint, the format and the limits of the assistant's role. They are not a source of clinical question content, except the scope of practice and standards of ethics used for the ethics category.

- IJCAHPO, "Certified Ophthalmic Assistant (COA)" certification page, fetched 2026-12-07:
  https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/
  200 questions, 180 minutes. Eligibility pathways COA-A1 (accredited clinical program), COA-A2 (accredited non-clinical program plus 500 hours of work under an ophthalmologist within 12 months) and COA-A3 (high school diploma, an approved independent study course and 1,000 hours of work under an ophthalmologist within 12 months).
- IJCAHPO, "COA Examination Content Areas, Effective 8/1/2025", PDF, fetched 2026-12-07:
  https://documents.jcahpo.org/documents/Certification/IJCAHPO_Core_Criteria_Exam_Content.pdf
  The 22 content areas and their weights: History and Documentation 9%, Visual Assessment 7%, Visual Field Testing 6%, Pupil Assessment 7%, Tonometry 7%, Keratometry 2%, Lensometry 3%, Biometry 3%, Diagnostic Ultrasound 2%, Supplemental Testing 3%, Microbiology 2%, Pharmacology 6%, Surgical Assisting 3%, Ophthalmic Patient Services and Education 8%, Optics and Spectacles 2%, Contact Lenses 2%, Equipment Maintenance and Repair 2%, Medical Ethics, Legal and Regulatory Issues 4%, General Medical Knowledge 8%, Refraction 5%, Ophthalmic Imaging 5%, Ocular Motility Testing 4%.
- IJCAHPO, "COA Job Task Analysis Executive Summary 2023", PDF, fetched 2026-12-07:
  https://documents.jcahpo.org/documents/COA_JTA_Executive_Summary_2023.pdf
  How the 2025 outline was made: a 2022 to 2023 job task analysis that reduced 23 domains to 22 (Diagnostic Ultrasound split from Biometry; Photography and Videography merged into Ophthalmic Imaging). Same percentages as the content areas document.
- IJCAHPO, "Core Examination Content Areas" (sub-topics by certification level, copyright 2019 to 2020), PDF, fetched 2026-12-07:
  https://documents.jcahpo.org/documents/Certification/IJCAHPO_Core_Examination_Content_Areas.pdf
  The sub-topics tested at the COA level in each area. Used to set the level: for example automated keratometry only, no retinoscopy, mydriatics and cycloplegics only in pharmacology, A-scan in biometry.
- IJCAHPO, "Core Criteria Handbook", 2019, second edition, PDF, fetched 2026-12-07:
  https://documents.jcahpo.org/documents/Certification/IJCAHPO_Core_Criteria.pdf
  Pearson VUE delivery, unofficial pass or fail at the centre, retest rules, 36-month certification. Its scope of practice and standards of ethics are the source of the ethics facts (tag "IJCAHPO Core Criteria Handbook scope and ethics"): work under an ophthalmologist's supervision, no diagnosis, treatment or prescribing, no injections or invasive procedures, drops and ointments as ordered, report errors at once, confidentiality, competence.
- IJCAHPO, "Criteria for Certification and Recertification", thirty-second edition, PDF, fetched 2026-12-07:
  https://documents.jcahpo.org/documents/certification/criteria_for_certification.pdf
  200 scored questions in 3 hours plus 10 to 25 unscored sample questions; passing score set by a committee with a modified Angoff procedure, not released, not a straight percentage and not a curve; delivered in English.

## Clinical sources, by content area

Facts are written in our own words from these pages. The tag on each fact in `facts.py` names its source.

### History and documentation
- Centers for Medicare and Medicaid Services, "1997 Documentation Guidelines for Evaluation and Management Services", PDF (history section read), fetched 2026-12-07:
  https://www.cms.gov/outreach-and-education/medicare-learning-network-mln/mlnedwebguide/downloads/97docguidelines.pdf
  Chief complaint, history of present illness and its eight elements, brief and extended HPI, review of systems levels, past, family and social history, what to record when a history cannot be obtained.
  Re-read 2026-12-07 (after the fact gate) for F186 to F188: who may record the review of systems and past, family and social history, how an earlier history is updated, and recording pertinent negatives.
- University of Iowa, Vislisel and Syed, "The Bedside Ocular Examination" (EyeRounds tutorial, 2012), fetched 2026-12-07:
  https://webeye.ophth.uiowa.edu/eyeforum/tutorials/bedside-ocular-exam.htm
  Ocular history items, trauma history, history from family, near acuity with a plus lens, hand hygiene between rooms, pressing on the globe during hand-held tonometry.

### Visual assessment
- Marsden, Stevens and Ebri, "How to measure distance visual acuity", Community Eye Health Journal 2014;27(85), fetched 2026-12-07:
  https://archive.cehjournal.org/article/how-to-measure-distance-visual-acuity/
  One eye at a time, the Snellen fraction, plus notation, moving closer, counting fingers, hand movements and light perception, pinhole, tumbling E.
- University of Utah, Trobe, "Visual Acuity Examination" (Fingertips, NOVEL), fetched 2026-12-07:
  https://novel.utah.edu/collection-materials/jonathan-trobe/fingertips/Examination_Techniques/Visual_Acuity_Examination.html
  20 feet, best-corrected acuity, fix and follow, ages 3 to 5, amblyopia.

### Visual field testing
- Broadway and Kyari, "Examining visual fields", Community Eye Health Journal 2019;32(107):58-59, fetched 2026-12-07:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC7041825/
  Confrontation technique, white and red targets, red desaturation, Amsler grid.
- University of Iowa, Carroll and Johnson, "Visual Field Testing: From One Medical Student to Another" (EyeRounds tutorial), fetched 2026-12-07:
  https://webeye.ophth.uiowa.edu/eyeforum/tutorials/VF-testing/
  Normal field extent, blind spot, 24-2, trial lens, patching and lid taping, decibel scale, fixation losses, Goldmann kinetic perimetry.

### Pupil assessment
- Broadway, "How to test for a relative afferent pupillary defect (RAPD)", Community Eye Health Journal 2012, fetched 2026-12-07:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC3588138/
- University of Utah, Trobe, "Pupil Examination" (Fingertips, NOVEL), fetched 2026-12-07:
  https://novel.utah.edu/collection-materials/jonathan-trobe/fingertips/Examination_Techniques/Pupil_Examination.html
- Moran CORE (University of Utah), "Anisocoria", Basic Ophthalmology Review, fetched 2026-12-07:
  https://morancore.utah.edu/basic-ophthalmology-review/anisocoria/
  Physiologic anisocoria, which pupil is abnormal in light and dark, Horner syndrome, third nerve palsy, sympathetic and parasympathetic control.

### Tonometry, microbiology and surgical assisting
- Stevens, Gilbert and Astbury, "How to measure intraocular pressure: applanation tonometry", Community Eye Health Journal 2007;20(64):74-75, fetched 2026-12-07:
  https://archive.cehjournal.org/?p=3014
  Anaesthetic and fluorescein, blue filter, endpoint, dial reading, no pressure on the globe, calibration positions, rinsing the prism.
- CDC, "Summary of Recommendations, Guideline for Disinfection and Sterilization in Healthcare Facilities (2008)", fetched 2026-12-07:
  https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html
  Tonometer tip soak, Spaulding classes, cleaning before disinfection, steam sterilization, biological indicators, compromised packs.
- OSHA, Hospitals eTool, "Surgical Suite: Laser Hazards", fetched 2026-12-07:
  https://www.osha.gov/etools/hospitals/surgical-suite/laser-hazards
  Class 4 lasers, wavelength-specific eyewear, door signs.

### Keratometry, biometry, diagnostic ultrasound and imaging
- University of Iowa, Greenwald, Scruggs, Vislisel and Greiner, "Corneal Imaging: An Introduction" (EyeRounds tutorial, 2016), fetched 2026-12-07:
  https://webeye.ophth.uiowa.edu/eyeforum/tutorials/Corneal-Imaging/Index.htm
  Central 3 mm of keratometry, Placido topography, colour scale, Scheimpflug tomography, anterior segment OCT, specular microscopy.
- Astbury and Ramamurthy, "How to avoid mistakes in biometry", Community Eye Health Journal 2006, fetched 2026-12-07:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC1871684/
  Axial length and keratometry for lens power, corneal compression, immersion, averaging, repeat thresholds, gain, velocity settings, spike pattern.

### Lensometry and equipment
- Cordero, "Understanding and caring for a lensmeter", Community Eye Health Journal 2016, fetched 2026-12-07:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC5100475/
- Cordero, "Caring for refractive error equipment", Community Eye Health Journal 2024;37(122):22-23, fetched 2026-12-07:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC11141116/

### Optics, refraction and supplemental testing
- University of Iowa, Wilkinson and Shahid, "Optics Review", PDF (text extracted and searched), fetched 2026-12-07:
  https://webeye.ophth.uiowa.edu/eyeforum/video/Refraction/pdfs/Optics-Review.pdf
  Transposition, spherical equivalent, Prentice's rule, with and against the rule astigmatism, duochrome, Jackson cross cylinder, lens effectivity, image jump, A-scan display, push-up test, stereopsis.
  Re-read 2026-12-07 (after the fact gate) for F189: the order of events in accommodation (ciliary muscle, zonular fibres, lens).
- University of Iowa, Allen, "Schirmer test" (EyeRounds atlas video), fetched 2026-12-07:
  https://eyerounds.org/atlas-video/schirmer-test.htm

### Pharmacology and patient services
- DailyMed (National Library of Medicine), cyclopentolate hydrochloride ophthalmic solution label, fetched 2026-12-07:
  https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=84a02489-2753-4543-9712-0345074e5972
  Mydriasis and cycloplegia, onset and recovery, narrow angles, infants, lacrimal sac pressure, driving and light sensitivity.
- Community Eye Health Journal, "Instilling your own eye drops", fetched 2026-12-07:
  https://archive.cehjournal.org/article/instilling-your-own-eye-drops/
- MedlinePlus (National Library of Medicine), "Eye emergencies", fetched 2026-12-07:
  https://medlineplus.gov/ency/article/000054.htm

### Contact lenses
- CDC, "Preventing Eye Infections When Wearing Contacts", fetched 2026-12-07:
  https://www.cdc.gov/contact-lenses/prevention/index.html
- FDA, "Types of Contact Lenses", fetched 2026-12-07:
  https://www.fda.gov/medical-devices/contact-lenses/types-contact-lenses

### General medical knowledge and ocular motility
- National Eye Institute, "How the Eyes Work", fetched 2026-12-07:
  https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work
- University of Iowa, Kirkpatrick and Klauer, "Basic cover tests" (EyeRounds video, 2015), fetched 2026-12-07:
  https://webeye.ophth.uiowa.edu/eyeforum/video/basic-cover-test.htm
- Moran CORE (University of Utah), Tang, Luu and Fang, "Extraocular Motility", Allied Ophthalmic Training Program, 2021, PDF, fetched 2026-12-07:
  https://morancore.utah.edu/wp-content/uploads/2021/06/104233_Luu_Tang_2021.pdf
  Innervation, muscle actions, yoke muscles.
- University of Utah, Trobe, "Eye Movement Examination" (Fingertips, NOVEL), fetched 2026-12-07.
  Nystagmus named by its fast phase. Read on the same NOVEL Fingertips site as the pages above.

## What could not be confirmed

- The passing score. IJCAHPO does not release it and says it is not a straight percentage. The 70% in `spec.json` is a Tigertest practice mark, and the landing page says so.
- The item count in the 2023 job task analysis table adds up to 190, while the certification page, the handbook and the criteria all give 200 scored questions. The bank uses 200 questions and 3 hours.
- Diagnostic Ultrasound was split from Biometry in 2025 and IJCAHPO has not published COA-level sub-topics for it. No B-scan technique source was read (the session's search allowance ran out), so its four facts cover ultrasound basics that the biometry and optics sources state: the A-scan display, gain, velocity settings and the spike pattern. A later upkeep run should add a B-scan source.
- Ophthalmic Imaging: no source was read for fundus photography or posterior segment OCT, so the imaging facts cover corneal topography, tomography, anterior segment OCT and specular microscopy only.
- Supplemental Testing: colour plates, pachymetry, glare testing and the potential acuity meter have no source read; the facts cover the Schirmer test and stereopsis.
- Vital signs and CPR (listed under patient services) have no source read and no facts.
- HIPAA: the HHS pages returned an error, so no fact rests on HIPAA; the ethics facts come from the IJCAHPO handbook.
- Blocked or unreadable: StatPearls (NCBI Bookshelf and statpearls.com), AAO EyeNet, HHS HIPAA pages.

- After the fact gate (2026-12-07) four categories are short of facts and no further source could be read, because the run's web search allowance was used up: History and Documentation has 7 facts and needs 12, Microbiology 2 of 3, Patient Services 9 of 10, Equipment 2 of 3. The next run needs official sources for medication and symptom history, hand hygiene or another infection-control rule, one patient-services rule and one equipment-care rule.

## What was left out

- Fees, application deadlines and recertification credit counts.
- EyeWiki, whose site carries a notice against feeding its content to AI programs.
- Skills IJCAHPO lists only for COT or COMT: retinoscopy, manual keratometry technique, advanced motility measurement.
- Values that the sources read give differently: how long tropicamide and atropine last, the finger-counting distance, which disinfectant a clinic uses for tonometer tips (the one disinfection fact names CDC), and the reliability cut-offs for automated perimetry.
- Maker-specific settings and menus for any instrument.
