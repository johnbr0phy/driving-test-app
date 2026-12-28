# CRAT (CCI) bank sources

All 200 questions are original, written for Tigertest from CCI's own CRAT task list and the
clinical sources below. None is copied, adapted or reworded from CCI's sample questions (the five
in the Examination Overview) or its self-assessment exams, or from any review book, course, app or
prep site. 77 questions show a rhythm strip (see "Rhythm strips" below) and the rest describe one in words; every rate
and interval calculation is recomputed and asserted in `build.py`.

## Outline and format (Cardiovascular Credentialing International)

- CCI, Certified Rhythm Analysis Technician (CRAT) credential page, fetched 2026-11-23:
  https://cci-online.org/credentials/certified-rhythm-analysis-technician/
  Two-hour computer-based exam at Pearson VUE (Pearson Professional Centers and authorized
  centers abroad), 130 questions, 110 scored and 20 unscored and not identified; 1 hour 50 minutes
  for questions plus 10 minutes for the tutorial and survey. Item types: single best answer of
  four, multiple response (two or three of four to six), hot spot, drag and place. Content "as of
  July 1, 2023" (approximate share of the score): A Initiating Cardiac Monitoring Services 9%,
  B Administering Cardiac Tests 9%, C Analyzing Normal Rhythms 16%, D Analyzing Abnormal Rhythms
  60%, E Processing Cardiac Test Findings 6%. Scaled scores 0 to 900, 650 to pass; scaled scores
  are not percentages. Fee $175 including a $100 nonrefundable processing fee. Eligibility: high
  school diploma or GED plus CRAT1 (student or graduate of a cardiovascular or allied health
  program), CRAT2 (current or past employment in cardiovascular technology or an AMA-recognized
  allied health field) or CRAT3 (science or health degree). Authorization to Test starts a 90-day
  window, one 90-day extension. Renewal: first renewal with fee and signed Code of Ethics, then
  every three years with 16 CEUs. No 2026 change is announced on the page (checked 2026-11-23).
- CCI, CRAT Examination Overview, publication date June 2022 (PDF), fetched 2026-11-23:
  https://cci-online.org/wp-content/uploads/2022/12/2022-CRAT-Overview-Jun2022.pdf
  Matrix and task list for exams after July 1, 2023: A1-A3 (verify patient identification;
  review diagnosis, history or reason for monitoring; educate patients and the care team on the
  service, device, placement, safety and care); B1-B4 (place the device; evaluate ECG quality,
  minimizing interference and troubleshooting; correlate symptoms to events and rhythms; recognize
  standard ECG settings); C1-C4 (normal ECG components; cardiac anatomy and physiology; correlate
  morphology with A&P; sinus rhythms, rates, regularity and wave morphology); D1-D12 (atrial
  fibrillation, atrial flutter, atrial arrhythmias, junctional arrhythmias, ventricular
  arrhythmias, asystole, ventricular tachycardia, ventricular fibrillation, paced rhythms,
  intraventricular conduction delays, AV conduction defects, artifacts); E1-E3 (triage ECG
  results, compile findings, follow-up). Knowledge list: regulatory and compliance (OSHA, HIPAA,
  informed consent, records), ethics, communication, patient safety, emergency response, A&P,
  rhythm interpretation, troubleshooting, documentation, terminology. The PDF prints E as 5% where
  the credential page says 6%; the bank uses the credential page.
  The five sample questions in this PDF were read only to avoid them: no item asks their facts
  with their answer (somatic tremor from a cold room, ventricular fibrillation as the lethal
  rhythm without a shock, the T wave as repolarization, a wide QRS meaning bundle branch block,
  measuring an asystolic pause).

## Clinical sources read for this bank

- 2017 ISHNE-HRS expert consensus statement on ambulatory ECG and external cardiac
  monitoring/telemetry (Steinberg et al.), PMC full text, fetched 2026-11-23:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC6931745/
  Event recorders, Holter 24 to 48 hours with diary and event marker, patch monitors over the left
  pectoral region (water resistant), external loop recorders 1 to 4 weeks, implantable loop
  recorders up to 36 months, mobile cardiac telemetry with reading-center technicians and alarms;
  syncope precludes patient activation; artifact from motion, poor contact, loose connections and
  myopotentials mimicking AF, flutter or VT; intermittent contact producing pseudo-pauses;
  comparing simultaneous channels; skin prep (shave if needed, light abrasion, sealed fresh
  electrodes, check expiry); Mason-Likar placement; EASI; QTc over 500 ms concerning.
- Zègre-Hemsey, Garvey, Carey, Cardiac Monitoring in the Emergency Department, Crit Care Nurs
  Clin North Am 2016, PMC full text, fetched 2026-11-23:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC5630152
  QTc normal under 0.46 s in women and 0.45 s in men; QTc over 0.50 s linked to torsades risk;
  QT measured at baseline and at least every 8 hours on QT-prolonging drugs; a true V lead (V1)
  in a 5-lead system improves arrhythmia detection.
- Safavi-Naeini and Saeed, Pacemaker Troubleshooting: Common Clinical Scenarios, Tex Heart Inst J
  2016, PMC full text, fetched 2026-11-23:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC5067035
  Failure to pace (rate below the lower rate with no spike), failure to capture (spike with no
  P or QRS), undersensing (spikes regardless of intrinsic beats), oversensing (pacing inhibited by
  T waves, myopotentials or interference), fusion and pseudofusion as normal function,
  pacemaker Wenckebach above the upper tracking rate.

## Clinical standards read for the sibling CCT bank (same repo, 2026-11-19)

The AHA/ACC/HRS guideline pages on ahajournals.org and jacc.org returned 403 to automated reads
again on 2026-11-23, and NCBI Bookshelf returned a browser check. Their definitions were read for
the CCT bank on 2026-11-19 (see `tools/next100/cct/sources.md`) and are used here unchanged:
the 2018 bradycardia and conduction delay guideline (sinus pause over 3 s, first-degree block
PR over 200 ms, Mobitz I and II, 2:1 block not classed as either, high-grade block, complete block,
escape rhythms, isorhythmic dissociation), the 2015 SVT guideline (focal AT, MAT with 3 or more P
morphologies, typical flutter near 300 with negative sawtooth waves in II, III, aVF, AVNRT,
accessory pathways), the 2017 ventricular arrhythmia guideline (VT 3 or more beats over 100,
sustained over 30 s, polymorphic, torsades, VF), the 2023 AF guideline, AHA/ACCF/HRS ECG
standardization Parts I, III and IV (lead placement, filters, 25 mm/s and 10 mm/mV, bundle branch
block criteria with QRS 120 ms or more, QTc limits) and the NBG pacemaker code (NICE TA88
appendix B):
https://www.ahajournals.org/doi/10.1161/CIR.0000000000000628
https://www.ahajournals.org/doi/10.1161/CIR.0000000000000311
https://www.ahajournals.org/doi/10.1161/CIR.0000000000000549
https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.106.180200
https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.108.191095
https://www.nice.org.uk/guidance/ta88/chapter/Appendix-B-Pacemaker-nomenclature

Basic ECG paper arithmetic (1 small box 0.04 s at 25 mm/s, 1 large box 0.20 s, 1500 divided by
small boxes, 300 divided by large boxes, a 6-second strip times 10) is the standard method in
every reference above and is computed in `build.py`.

## Reviewer re-check of guideline definitions (2026-11-23)

The reviewer tried the AHA/ACC/HRS pages again: ahajournals.org, jacc.org and the hrsonline.org
PDF of ECG standardization Part III returned 403, PubMed asked for cookies, Europe PMC has no
full text and Claude in Chrome was not connected. The definitions the bank uses were confirmed
from published excerpts of the same documents found by search:
- ECG standardization Part III (Surawicz et al., Circulation 2009;119:e235, J Am Coll Cardiol
  2009;53:976): a QRS over 110 ms in people over 16 is abnormal, and a QRS over 110 ms without
  RBBB or LBBB morphology is a nonspecific intraventricular conduction delay (PAC-016 uses 0.12 s,
  which meets it): https://hrsonline.org/guidance/clinical-resources/ahaaccfhrs-recommendations-standardization-and-interpretation-electrocardiogram-part-iii
- 2018 ACC/AHA/HRS bradycardia guideline, definitions table as reproduced in the Guideline Central
  pocket guide: sinus pause over 3 s, first-degree AV block (AV delay) PR over 200 ms with 1:1
  conduction, 2:1 block not classed as Mobitz I or II:
  https://guidelinecentral.com/guideline/6988/pocket-guide/450313

## Safety and privacy

- CDC, Standard Precautions for All Patient Care, fetched 2026-11-19 for CCT and reused:
  https://www.cdc.gov/infection-control/hcp/basics/standard-precautions.html
- 45 CFR 164.502 (minimum necessary; disclosures for treatment), Cornell LII, fetched 2026-11-19
  for CCT and reused: https://www.law.cornell.edu/cfr/text/45/164.502

## Left out on purpose

- Anything about the CCI exam itself (count, time, score, fees, eligibility) in questions; those
  facts are on the landing and in `lib/examFacts.ts` only.
- Drug doses, defibrillation energies, ACLS algorithms (the acls bank covers them) and treatment
  decisions: the CRAT watches, measures, documents and reports; nurses and physicians treat.
- Facility-specific alarm limits and notification times: questions say "per facility policy".
- Hot spot and drag-and-place items are not modelled; multiple-response items are written as
  single best answer.
- Overlap: checked by script against the cct, cet, cen, ccrn, acls and pals banks and the v2
  nclex, nclexpn, paramedic and emt banks for repeated stems and number-and-answer pairs; matches
  were rewritten (method and result at the end of this file once run).

## Overlap check (run 2026-11-23)

Method: `~/tt-run100/crat-overlap.py` (kept out of the repo) compared every stem with every item
in the cct, cet, cen, ccrn, acls and pals banks and the single-answer items of the v2 nclex,
nclexpn, paramedic and emt banks, flagging stem word overlap (Jaccard) over 0.45, the same key
with overlap over 0.25, or the same stem numbers with the same key. 35 hits on the first pass;
14 items were rewritten with new numbers or a new angle (contact precautions, QT lead choice,
rate from 50 small boxes, flutter rate from 0.24 s, focal AT P-wave shape, accelerated junctional
by rate, first-degree block at 0.32 s, 3:1 block rate, ventricular escape in complete block,
failure to capture, undersensing timing, paced rate from a 6-second count, RBBB lead, LBBB ST-T).
The 13 hits left are rate-calculation stems with different numbers and answers, or rhythm-name
keys (atrial fibrillation, MAT, junctional escape, idioventricular, sinus arrhythmia, first-degree
block) on differently described strips, which a rhythm exam cannot avoid.

## Question review (2026-12-28)

All 200 questions were read again and CCI's credential page was fetched again: format, weights,
passing score and renewal unchanged. Eleven questions changed. A second reader
answered all 200 without the key and matched every key. Sources, fetched 2026-12-28:

- Merck Manual Professional, Atrial Flutter (2:1 block gives a regular ventricular rate of 150;
  vagal maneuvers or adenosine increase AV block and expose flutter waves): CRAT-ATR-034 now uses
  150, not 75. "Raising the paper speed to 50" was removed as a wrong option, since a faster
  paper speed spreads the tracing and could be defended as a way to see hidden waves.
  https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-flutter
- Merck Manual Professional, Atrioventricular Block (Mobitz II: constant PR, intermittently
  nonconducted beats), and LITFL, Mobitz II (P waves march through at a constant rate):
  CRAT-JAV-010 now says the P wave is on time, which rules out the nonconducted PAC option.
  https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block
  https://litfl.com/av-block-2nd-degree-mobitz-ii-hay-block/
- Safavi-Naeini and Saeed (above), sensed R waves inhibit pacing: CRAT-PAC-026 now names a VVI
  device and the ventricular rate, since a dual-chamber device could still pace the ventricle.
- CRAT-TST-009, CRAT-TST-010, CRAT-JAV-026 and CRAT-FND-009 test the same facts with wrong options
  that are plausible mistakes; the old ones gave the answer away.
- EP Lab Digest, compensatory versus non-compensatory pauses (measure the P-P interval around the
  PAC, not R-R): CRAT-ATR-012 now measures sinus P to sinus P across the PAC. The old stem
  measured only from the PAC, which a compensatory pause would also meet. Read as a search excerpt.
  https://www.hmpgloballearningnetwork.com/site/eplab/compensatory-versus-non-compensatory-pauses-its-all-about-p-waves
- High-Bandpass Filters in Electrocardiography (2012), PMC3388307 (a 0.5 Hz high-pass filter causes
  ST artifacts whatever the low-pass setting; 0.05 Hz for ST reading): CRAT-TST-014 now names the
  monitoring filter instead of a muscle-noise filter. Read as a search excerpt.
  https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3388307/
- CRAT-ATR-004 now says no P waves have returned; CRAT-TST-012 now says the mark is 1 mV.

## Rhythm strips (2026-12-28)

`strips.py` cuts 28 strips from these open databases and draws the other 49 from exact timings.
`strips.json` lists the record, start second and database label for each one. Nothing from a
commercial strip library or another test was used. Licences read on each project page 2026-12-28.

- MIT-BIH Arrhythmia Database 1.0.0 (mitdb), Open Data Commons Attribution License v1.0. Two
  cardiologists labelled each record independently. https://physionet.org/content/mitdb/1.0.0/
- MIT-BIH Malignant Ventricular Ectopy Database 1.0.0 (vfdb), Open Data Commons Attribution
  License v1.0. https://physionet.org/content/vfdb/1.0.0/
- PTB-XL 1.0.3 (ptb-xl), CC BY 4.0. Only records marked validated by a human were used.
  https://physionet.org/content/ptb-xl/1.0.3/
- Label codes (N, A, V, F, AFIB, IVR and so on): https://archive.physionet.org/physiobank/annotations.shtml

Changes to the recordings: cropped to 6 seconds, resampled to 250 Hz, centered and redrawn on
25 mm/s, 10 mm/mV paper. No wave was moved, added or removed.

## Evidence read for the strip questions (2026-12-28)

Each page below was opened and quoted for the changed questions; the quotes are in
`audits/evidence/crat-questions.json`. No commercial exam prep page is used as evidence.

- The Cardiovascular (ECG Waves), Premature ventricular contractions, updated December 27, 2026, fetched 2026-12-28 (1 question): https://ecgwaves.com/topic/premature-ventricular-contractions-complex-beats-ecg/
- Medscape, Accelerated Idioventricular Rhythm, updated Jul 20, 2026, fetched 2026-12-28 (3 questions): https://emedicine.medscape.com/article/150074-overview
- ECGpedia, Ectopic Complexes, last edited 26 September 2011, fetched 2026-12-28 (1 question): https://en.ecgpedia.org/wiki/Ectopic_Beats
- ECGpedia, Pacemaker, last edited 12 November 2026, fetched 2026-12-28 (11 questions): https://en.ecgpedia.org/wiki/Pacemaker
- ECGpedia, Rate, last edited 12 November 2026, fetched 2026-12-28 (7 questions): https://en.ecgpedia.org/wiki/Rate
- ECGpedia, Technical Problems, last edited 25 November 2026, fetched 2026-12-28 (2 questions): https://en.ecgpedia.org/wiki/Technical_Problems
- ECGpedia, Ventricular Flutter, last edited 2 February 2008, fetched 2026-12-28 (2 questions): https://en.ecgpedia.org/wiki/Ventricular_Flutter
- ECGpedia, Ventricular Premature Beats, fetched 2026-12-28 (4 questions): https://en.ecgpedia.org/wiki/Ventricular_Premature_Beats
- Duke University Health System job description, Monitor Technician, revised 11/24/2017, fetched 2026-12-28 (1 question): https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=4015
- UMedic Essential Electrocardiography, Standardization, fetched 2026-12-28 (1 question): https://ilearn.courses.med.fiu.edu/published/Essential_ECG/ECG_intro/std.html
- LITFL ECG Library, Accelerated Idioventricular Rhythm (AIVR), fetched 2026-12-28 (3 questions): https://litfl.com/accelerated-idioventricular-rhythm-aivr/
- LITFL ECG Library, Accelerated Junctional Rhythm, fetched 2026-12-28 (3 questions): https://litfl.com/accelerated-junctional-rhythm-ajr/
- LITFL ECG Library, Atrial Fibrillation, fetched 2026-12-28 (4 questions): https://litfl.com/atrial-fibrillation-ecg-library/
- LITFL ECG Library, Atrial Flutter, fetched 2026-12-28 (4 questions): https://litfl.com/atrial-flutter-ecg-library/
- LITFL ECG Library, AV Block 2nd degree, Fixed Ratio Blocks, fetched 2026-12-28 (3 questions): https://litfl.com/av-block-2nd-degree-fixed-ratio-blocks/
- LITFL ECG Library, AV Block 2nd degree, Mobitz I, fetched 2026-12-28 (1 question): https://litfl.com/av-block-2nd-degree-mobitz-i-wenckebach-phenomenon/
- LITFL ECG Library, AV Block: 2nd degree, Mobitz II (Hay block), fetched 2026-12-28 (3 questions): https://litfl.com/av-block-2nd-degree-mobitz-ii-hay-block/
- LITFL ECG Library, Junctional Escape Rhythm, fetched 2026-12-28 (11 questions): https://litfl.com/junctional-escape-rhythm-ecg-library/
- LITFL ECG Library, Multifocal Atrial Tachycardia (MAT), fetched 2026-12-28 (1 question): https://litfl.com/multifocal-atrial-tachycardia-mat-ecg-library/
- LITFL ECG Library, Normal Sinus Rhythm, fetched 2026-12-28 (9 questions): https://litfl.com/normal-sinus-rhythm-ecg-library/
- LITFL ECG Library, Osborn Wave (J Wave), fetched 2026-12-28 (1 question): https://litfl.com/osborn-wave-j-wave-ecg-library/
- LITFL ECG Library, Pacemaker Malfunction, fetched 2026-12-28 (4 questions): https://litfl.com/pacemaker-malfunction-ecg-library/
- LITFL ECG Library, PR Interval, fetched 2026-12-28 (1 question): https://litfl.com/pr-interval-ecg-library/
- LITFL ECG Library, Pre-excitation Syndromes, fetched 2026-12-28 (1 question): https://litfl.com/pre-excitation-syndromes-ecg-library/
- LITFL ECG Library, Premature Atrial Complex (PAC), fetched 2026-12-28 (12 questions): https://litfl.com/premature-atrial-complex-pac/
- LITFL ECG Library, Premature Junctional Complex (PJC), fetched 2026-12-28 (5 questions): https://litfl.com/premature-junctional-complex-pjc/
- LITFL ECG Library, Premature Ventricular Complex, Aug 1, 2020, fetched 2026-12-28 (3 questions): https://litfl.com/premature-ventricular-complex-pvc-ecg-library/
- LITFL ECG Library, Sinus Arrhythmia, fetched 2026-12-28 (3 questions): https://litfl.com/sinus-arrhythmia-ecg-library/
- LITFL ECG Library, U Wave, fetched 2026-12-28 (1 question): https://litfl.com/u-wave-ecg-library/
- LITFL ECG Library, Ventricular Escape Rhythm, Aug 1, 2018, fetched 2026-12-28 (1 question): https://litfl.com/ventricular-escape-rhythm-ecg-library/
- LITFL ECG Library, Ventricular Fibrillation, fetched 2026-12-28 (3 questions): https://litfl.com/ventricular-fibrillation-vf-ecg-library/
- LITFL ECG Library, Ventricular Flutter, fetched 2026-12-28 (2 questions): https://litfl.com/ventricular-flutter-ecg-library/
- LITFL ECG Library, Monomorphic Ventricular Tachycardia, fetched 2026-12-28 (6 questions): https://litfl.com/ventricular-tachycardia-monomorphic-ecg-library/
- Resuscitation Council UK, monitoring and rhythm recognition module, fetched 2026-12-28 (3 questions): https://lms.resus.org.uk/modules/m20-v2-monitoring-rhythm/10346/m20/t15/content/m20_t15_005.htm
- Resuscitation Council UK e-learning, Escape and agonal rhythms, fetched 2026-12-28 (1 question): https://lms.resus.org.uk/modules/m55-v2-bradycardia/10346/m55/t05/content/m55_t05_015.htm
- MedlinePlus Medical Encyclopedia, Cardiac event monitors, fetched 2026-12-28 (1 question): https://medlineplus.gov/ency/article/007700.htm
- Cleveland Clinic, Agonal Rhythm, last updated 04/30/2022, fetched 2026-12-28 (1 question): https://my.clevelandclinic.org/health/articles/22937-agonal-rhythm
- OpenStax Medical-Surgical Nursing, 12.2 Dysrhythmia, fetched 2026-12-28 (2 questions): https://openstax.org/books/medical-surgical-nursing/pages/12-2-dysrhythmia
- PMC5642031, diagnostic approach to pauses on the ECG, fetched 2026-12-28 (3 questions): https://pmc-oa-opendata.s3.amazonaws.com/PMC5642031.1/PMC5642031.1.txt
- EKG Essentials: A Student Handbook (University of Arkansas Pressbooks), chapter 5 Atrial Arrhythmias, fetched 2026-12-28 (9 questions): https://uark.pressbooks.pub/ekgmanual/chapter/atrial-arrhythmias/
- EKG Essentials: A Student Handbook, University of Arkansas, 2024, fetched 2026-12-28 (1 question): https://uark.pressbooks.pub/ekgmanual/chapter/basic-cardiac-concepts/
- University of Arkansas, EKG Essentials: A Student Handbook, 2024, chapter 6, fetched 2026-12-28 (1 question): https://uark.pressbooks.pub/ekgmanual/chapter/junctional-arrhythmias/
- University of Arkansas, EKG Essentials: A Student Handbook, 2024, chapter 7, fetched 2026-12-28 (9 questions): https://uark.pressbooks.pub/ekgmanual/chapter/ventricular-arrhythmias/
- Open RN Nursing Advanced Skills, 2023, 7.4 ECG Patterns and Dysrhythmias, fetched 2026-12-28 (3 questions): https://wtcs.pressbooks.pub/nursingadvancedskills/chapter/7-4-ecg-patterns-and-dysrhythmias/
- ECGbook.com, Voltage Calibration of the ECG, fetched 2026-12-28 (1 question): https://www.ecgbook.com/ecg-calibration/
- GE HealthCare Insights, A Guide to ECG Signal Filtering, fetched 2026-12-28 (1 question): https://www.gehealthcare.com/en-gb/insights/article/a-guide-to-ecg-signal-filtering
- GE HealthCare, ECG Signal Quality: A Practical Guide for ECG Readings, Payal Kohli MD FACC, August 2023, fetched 2026-12-28 (3 questions): https://www.gehealthcare.com/en-gb/insights/article/ecg-signal-quality-a-practical-guide-for-ecg-readings
- Merck Manual Professional, Electrocardiography, last updated Jun 2026, fetched 2026-12-28 (3 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/cardiovascular-tests-and-procedures/electrocardiography
- Merck Manual Professional, Cardiac Pacemakers, last updated Feb 2025, fetched 2026-12-28 (1 question): https://www.merckmanuals.com/professional/cardiovascular-disorders/overview-of-arrhythmias-and-conduction-disorders/cardiac-pacemakers
- Merck Manual Professional, Overview of Arrhythmias, fetched 2026-12-28 (7 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/overview-of-arrhythmias-and-conduction-disorders/overview-of-arrhythmias
- Merck Manual Professional, Atrial Fibrillation, last updated Nov 2026, fetched 2026-12-28 (6 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-fibrillation
- Merck Manual Professional, Atrial Flutter, last updated Nov 2026, fetched 2026-12-28 (4 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-flutter
- Merck Manual Professional, Atrioventricular Block, full review Nov 2026, fetched 2026-12-28 (11 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block
- Merck Manual Professional, Bundle Branch Block and Fascicular Block, full review Nov 2026, fetched 2026-12-28 (1 question): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/bundle-branch-block-and-fascicular-block
- Merck Manual Professional, Ectopic Supraventricular Arrhythmias, last updated Nov 2026, fetched 2026-12-28 (13 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ectopic-supraventricular-arrhythmias
- Merck Manual Professional, Reentrant (Paroxysmal) Supraventricular Tachycardias, fetched 2026-12-28 (2 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/reentrant-paroxysmal-supraventricular-tachycardias-svt
- Merck Manual Professional, Sinus Node Dysfunction, last updated Nov 2026, fetched 2026-12-28 (3 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/sinus-node-dysfunction
- Merck Manual Professional, Torsades de Pointes Ventricular Tachycardia, last updated Nov 2026, fetched 2026-12-28 (5 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/torsades-de-pointes-ventricular-tachycardia
- Merck Manual Professional, Ventricular Premature Beats, last updated Nov 2026, fetched 2026-12-28 (5 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ventricular-premature-beats-vpb
- Merck Manual Professional, Ventricular Tachycardia, last updated Nov 2026, fetched 2026-12-28 (8 questions): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ventricular-tachycardia-vt
- Merck Manual Professional, Wolff-Parkinson-White (WPW) Syndrome, full review Nov 2026, fetched 2026-12-28 (1 question): https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/wolff-parkinson-white-wpw-syndrome
- Merck Manual Professional, Palpitations, last updated May 2026, fetched 2026-12-28 (1 question): https://www.merckmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/palpitations
- Merck Manual Professional, Cardiopulmonary Resuscitation (CPR) in Adults, fetched 2026-12-28 (2 questions): https://www.merckmanuals.com/professional/critical-care-medicine/cardiac-arrest-and-cpr/cardiopulmonary-resuscitation-cpr-in-adults
- University of Toledo Medical Center cardiac monitoring guideline RCMS 4, fetched 2026-12-28 (1 question): https://www.utoledo.edu/policies/utmc/nursing/guidelines/cardiac/pdfs/GL%204.pdf
- University of Toledo Medical Center, Guideline RCMS 5, reviewed 2/2025, fetched 2026-12-28 (2 questions): https://www.utoledo.edu/policies/utmc/nursing/guidelines/cardiac/pdfs/GL%205.pdf

Where sources differ, the questions stay clear of the gap: wandering atrial pacemaker is 100 or
less (Merck); VT is three or more beats at 100 or more (Merck; others say over 100, and the strips
show about 165 to 175); sinus bradycardia is under 60 by the usual limit (ECGpedia cites 50);
junctional rate bands follow LITFL and the Arkansas handbook (Merck puts nonparoxysmal junctional
tachycardia at 60 to 120).
