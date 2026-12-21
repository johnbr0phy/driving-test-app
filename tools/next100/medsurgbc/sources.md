# ANCC Medical-Surgical Nursing (MEDSURG-BC)

Every question is original. No practice test, official example, textbook exercise or answer key supplies an item. Each clinical fact in `facts.py` has a reference to a named section in the sources below.

## Outline

- [ANCC Medical-Surgical Nursing test content outline](https://www.nursingworld.org/globalassets/medsurg-tco_10142026.pdf), fetched 2026-12-13. Effective September 10, 2024, updated October 14, 2026. Pages 1 and 2 give counts and skills.
- [ANCC Medical-Surgical Nursing reference list](https://www.nursingworld.org/globalassets/exam-04-ref-list-2026.pdf), fetched 2026-12-13. Specialty scope, professional communication, assessment, pharmacology and research. ANCC describes this bibliography as nonexhaustive. The clinical rules below come from the linked open nursing texts and current regulatory and professional sources.
- [ANA Enterprise news releases](https://www.nursingworld.org/news/news-releases/), fetched 2026-12-13. No superseding medical-surgical outline found. The live specialty page still links the October update.

| ANCC scored domain | Official count | Per practice test | Practice segments |
|---|---:|---:|---|
| Assessment and Diagnosis | 49 | 20 | DIA 10, EXA 10 |
| Planning, Implementation, and Evaluation | 50 | 20 | SAF 10, CAR 10 |
| Professional Role | 26 | 10 | ROL 10 |

The official counts scale to 19.6, 20 and 10.4 per 50. Largest-remainder rounding assigns the extra item to Assessment and Diagnosis. The five sets of 40 and the topic counts in `topics.json` are practice choices. ANCC publishes counts for the three domains only.

## Format and score

- [ANCC Medical-Surgical Nursing certification](https://www.nursingworld.org/our-certifications/medical-surgical-nurse/), fetched 2026-12-13. Computer-based, three hours, 150 questions including 125 scored and 25 unscored pretest questions. This is ANCC's credential. The MSNCB CMSRN uses a separate bank.
- [ANCC Certification Handbook](https://www.nursingworld.org/globalassets/certification/ancc-certification-handbook.pdf), fetched 2026-12-13. The scoring section gives a passing scaled score of 350 with a maximum of 500. No raw percentage equivalent was verified. Practice reports raw results without a pass threshold. It omits pretest items, scaled conversion and the full-length timed sitting.

## Professional standards and federal rules

- ANA. [2025 Code of Ethics for Nurses, provisions](https://codeofethics.ana.org/provisions), fetched 2026-12-13. Commitment to the recipient of care, advocacy and professional accountability.
- NCSBN and ANA. [National Guidelines for Nursing Delegation](https://www.ncsbn.org/public-files/NGND-PosPaper_06.pdf), fetched 2026-12-13. Definitions, Five Rights and guidelines for licensed nurses. Application depends on the state nurse practice act and facility policy. No state-specific scope is assumed.
- CMS. [42 CFR 482.13, Patient's rights](https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/pdf/CFR-2025-title42-vol5-sec482-13.pdf), fetched 2026-12-13. Hospital participation rules on informed decisions, visitors, restraint orders and evaluation. Checked the [current regulation text](https://www.law.cornell.edu/cfr/text/42/482.13), fetched 2026-12-13. The adult order limit assumes no stricter state rule.
- HHS. [Summary of the HIPAA Privacy Rule](https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html), fetched 2026-12-13. Permitted uses, facility directories, informal permission, minimum necessary and access. Scenarios use the federal rule for covered entities.
- CDC. [Appendix A, Type and Duration of Precautions](https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html), fetched 2026-12-13. Named conditions, immune status, setting and duration of transmission-based precautions alongside Standard Precautions.
- STEADI. [CDC Measuring Orthostatic Blood Pressure](https://www.cdc.gov/steadi/media/pdfs/STEADI-Assessment-MeasuringBP-508.pdf), fetched 2026-12-13. Posture, timing and abnormal findings.
- NIMH. [Adult Inpatient Brief Suicide Safety Assessment Guide](https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials/adult-inpatient/adult-inpatient-brief-suicide-safety-assessment-guide), fetched 2026-12-13. Private assessment, current thoughts, evaluation urgency and collaborative safety planning.
- USPSTF. [A and B recommendations](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics/uspstf-a-and-b-recommendations), fetched 2026-12-13. Screening eligibility for aneurysm, breast, colorectal and lung cancers, hypertension and diabetes. Questions distinguish routine screening from evaluation of symptoms and name the recommending body.

## Clinical nursing references

Open Resources for Nursing (Open RN), edited by Ernstmeyer and Christman, provides supplemental independent instructional text separate from the ANCC bibliography. Section numbers in the fact sheet refer to the digital editions linked here. Only instructional text and clinical reference tables were used.

- Fundamentals. [Nursing Fundamentals, second edition](https://wtcs.pressbooks.pub/nursingfundamentals/), fetched 2026-12-13. Communication, the nursing process, sensory changes, pressure injuries, comfort, fluid balance and acid-base disorders.
- Skills. [Nursing Skills, second edition](https://wtcs.pressbooks.pub/nursingskills/), fetched 2026-12-13. History, focused exams, oxygen equipment, inhaler technique and peripheral IV assessment.
- Advanced. [Nursing Advanced Skills](https://wtcs.pressbooks.pub/nursingadvancedskills/), fetched 2026-12-13. Chapter 3, blood components, acute reactions and transfusion nursing interventions.
- Alterations. [Health Alterations](https://wtcs.pressbooks.pub/healthalts/), fetched 2026-12-13. Postoperative assessment and complications, diagnostic procedures and adult medical-surgical nursing care.
- Pharmacology. [Nursing Pharmacology, second edition](https://wtcs.pressbooks.pub/pharmacology2e/), fetched 2026-12-13. Drug interactions, therapeutic monitoring, patient education and adverse effects.
- Mental. [Nursing Mental Health and Community Concepts, second edition](https://wtcs.pressbooks.pub/nursingmhcc/), fetched 2026-12-13. Withdrawal assessment and screening for possible abuse.
- Team. [Nursing Management and Professional Concepts, second edition](https://wtcs.pressbooks.pub/nursingmpc/), fetched 2026-12-13. Prioritization, ethics, teamwork, structured communication and evidence appraisal.

## Scope limits

Excluded site-specific standing orders, state-specific delegation permissions, individualized prescribing, variable laboratory reference cutoffs and disputed reaction time windows. Full proprietary textbooks on the reference list were unavailable. No clinical fact relies on a book title or an exam outline alone. These exercises address exam preparation and do not replace an individual care plan.

Primary passages for the revised questions were checked on 2026-12-20.
- OpenStax, Fundamentals of Nursing, 30.4 Pain Assessment (accessed 2026-12-20). https://openstax.org/books/fundamentals-nursing/pages/30-4-pain-assessment
- Open RN, Nursing Fundamentals, 11.3 Pain Assessment Methods, Comfort-Function Goals (accessed 2026-12-20). https://med.libretexts.org/Bookshelves/Nursing/Nursing_Fundamentals_%28OpenRN%29/11%3A_Comfort/11.03%3A_Pain_Assessment_Methods
- Open RN, Nursing Skills, second edition, WisTech Open, 2023, 2.6 Current and Past Medical History, medication reconciliation and Table 2.6, Medications (accessed 2026-12-21). https://wtcs.pressbooks.pub/nursingskills/chapter/2-6-current-and-past-medical-history/
- HHS, 45 CFR 164.510, opening paragraph and (b)(1)(i), (b)(2)(i), oral agreement and sharing relevant information with a friend involved in care (accessed 2026-12-20). https://www.govinfo.gov/content/pkg/CFR-2025-title45-vol2/pdf/CFR-2025-title45-vol2-sec164-510.pdf
