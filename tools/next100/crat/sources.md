# CRAT (CCI) bank sources

All 200 questions are original, written for Tigertest from CCI's own CRAT task list and the
clinical sources below. None is copied, adapted or reworded from CCI's sample questions (the five
in the Examination Overview) or its self-assessment exams, or from any review book, course, app or
prep site. Rhythm strips are described in words (rate, regularity, P waves, PR, QRS, QT); every rate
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
