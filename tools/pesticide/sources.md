# National pesticide applicator practice sources

These original Tigertest questions cover the pesticide applicator core (general
standards) exam. The [exam notes](../../docs/exams/pesticide.md) describe the
outline and the separate state forms. The sources first used to write the
national bank are in `tools/next100/pesticide/sources.md`.

## Sources for the national questions the state versions use

Every quoted passage in `audits/evidence/pesticide-applicator-questions.json` comes
from one of these documents, read 2026-12-24 with the code of
`tools/evidence/verify.py`. The state versions list these questions by ID in
`data/universal/`, so a correction here reaches every state that lists them.
On that day 23 questions were corrected against these sources and one
(PESTICIDE-APP-001) was rewritten for FIFRA section 2(ee), 7 U.S.C. 136(ee).
On the same day blind reads found many of them too easy to guess, so
70 questions were replaced by new ones on less obvious facts from the same sources
(each has a new ID in the same place in the bank) and 27 more were reworded or
corrected.
Passages collected earlier for the other national questions are in `core.json`.

- [National Pesticide Applicator Certification Core Manual, 2nd edition, 2014](https://www.epa.gov/system/files/documents/2022-09/national-pesticide-applicator-cert-core-manual-2014.pdf), fetched 2026-12-24.
  Supports PESTICIDE-MGT-003, PESTICIDE-MGT-004, PESTICIDE-MGT-005,
  PESTICIDE-MGT-006, PESTICIDE-MGT-007, PESTICIDE-MGT-008, PESTICIDE-MGT-025,
  PESTICIDE-MGT-026, PESTICIDE-MGT-027, PESTICIDE-MGT-015, PESTICIDE-MGT-017,
  PESTICIDE-MGT-029, PESTICIDE-MGT-019, PESTICIDE-MGT-032, PESTICIDE-MGT-030,
  PESTICIDE-MGT-031, PESTICIDE-LAW-001, PESTICIDE-LAW-010, PESTICIDE-LAW-011,
  PESTICIDE-LAW-013, PESTICIDE-LAW-014, PESTICIDE-LAW-031, PESTICIDE-LAW-022,
  PESTICIDE-LBL-002, PESTICIDE-LBL-004, PESTICIDE-LBL-010, PESTICIDE-LBL-011,
  PESTICIDE-LBL-029, PESTICIDE-LBL-015, PESTICIDE-LBL-035, PESTICIDE-LBL-017,
  PESTICIDE-LBL-018, PESTICIDE-LBL-030, PESTICIDE-LBL-032, PESTICIDE-LBL-025,
  PESTICIDE-LBL-033, PESTICIDE-LBL-036, PESTICIDE-LBL-034, PESTICIDE-FRM-021,
  PESTICIDE-FRM-022, PESTICIDE-FRM-003, PESTICIDE-FRM-005, PESTICIDE-FRM-023,
  PESTICIDE-FRM-007, PESTICIDE-FRM-024, PESTICIDE-FRM-025, PESTICIDE-FRM-012,
  PESTICIDE-FRM-013, PESTICIDE-FRM-026, PESTICIDE-FRM-027, PESTICIDE-FRM-028,
  PESTICIDE-FRM-017, PESTICIDE-FRM-018, PESTICIDE-FRM-029, PESTICIDE-FRM-020,
  PESTICIDE-HAZ-001, PESTICIDE-HAZ-002, PESTICIDE-HAZ-003, PESTICIDE-HAZ-004,
  PESTICIDE-HAZ-005, PESTICIDE-HAZ-007, PESTICIDE-HAZ-008, PESTICIDE-HAZ-025,
  PESTICIDE-HAZ-012, PESTICIDE-HAZ-026, PESTICIDE-HAZ-014, PESTICIDE-HAZ-015,
  PESTICIDE-HAZ-027, PESTICIDE-HAZ-028, PESTICIDE-HAZ-019, PESTICIDE-HAZ-029,
  PESTICIDE-HAZ-030, PESTICIDE-HAZ-031, PESTICIDE-HAZ-032, PESTICIDE-HAZ-024,
  PESTICIDE-PPE-017, PESTICIDE-PPE-002, PESTICIDE-PPE-003, PESTICIDE-PPE-018,
  PESTICIDE-PPE-008, PESTICIDE-PPE-019, PESTICIDE-PPE-020, PESTICIDE-PPE-021,
  PESTICIDE-PPE-022, PESTICIDE-PPE-023, PESTICIDE-ENV-025, PESTICIDE-ENV-006,
  PESTICIDE-ENV-026, PESTICIDE-ENV-027, PESTICIDE-ENV-009, PESTICIDE-ENV-010,
  PESTICIDE-ENV-028, PESTICIDE-ENV-012, PESTICIDE-ENV-013, PESTICIDE-ENV-029,
  PESTICIDE-ENV-030, PESTICIDE-ENV-031, PESTICIDE-ENV-017, PESTICIDE-ENV-032,
  PESTICIDE-ENV-033, PESTICIDE-ENV-021, PESTICIDE-ENV-034, PESTICIDE-ENV-035,
  PESTICIDE-STO-001, PESTICIDE-STO-017, PESTICIDE-STO-018, PESTICIDE-STO-019,
  PESTICIDE-STO-006, PESTICIDE-STO-020, PESTICIDE-STO-021, PESTICIDE-STO-009,
  PESTICIDE-STO-022, PESTICIDE-STO-023, PESTICIDE-STO-024, PESTICIDE-APP-001,
  PESTICIDE-APP-025, PESTICIDE-APP-003, PESTICIDE-APP-004, PESTICIDE-APP-005,
  PESTICIDE-APP-006, PESTICIDE-APP-007, PESTICIDE-APP-008, PESTICIDE-APP-009,
  PESTICIDE-APP-010, PESTICIDE-APP-011, PESTICIDE-APP-012, PESTICIDE-APP-013,
  PESTICIDE-APP-014, PESTICIDE-APP-015, PESTICIDE-APP-016, PESTICIDE-APP-026,
  PESTICIDE-APP-027, PESTICIDE-APP-022.
- [40 CFR part 156, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol26/pdf/CFR-2025-title40-vol26-part156.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-032, PESTICIDE-LBL-001, PESTICIDE-LBL-003,
  PESTICIDE-LBL-004, PESTICIDE-LBL-006, PESTICIDE-LBL-007, PESTICIDE-LBL-008,
  PESTICIDE-LBL-010, PESTICIDE-LBL-011, PESTICIDE-LBL-018, PESTICIDE-LBL-020,
  PESTICIDE-LBL-021, PESTICIDE-LBL-031, PESTICIDE-LBL-033, PESTICIDE-LBL-034,
  PESTICIDE-APP-017.
- [40 CFR part 171, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol26/pdf/CFR-2025-title40-vol26-part171.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-026, PESTICIDE-LAW-009, PESTICIDE-LAW-022,
  PESTICIDE-LAW-024, PESTICIDE-HAZ-001.
- [40 CFR part 170, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol26/pdf/CFR-2025-title40-vol26-part170.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-030, PESTICIDE-LAW-019, PESTICIDE-LAW-020,
  PESTICIDE-LBL-018, PESTICIDE-HAZ-015, PESTICIDE-HAZ-024, PESTICIDE-PPE-003.
- [7 U.S.C. 136 (FIFRA section 2), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title7/pdf/USCODE-2023-title7-chap6-subchapII-sec136.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-010, PESTICIDE-LBL-002, PESTICIDE-APP-001.
- [21 U.S.C. 346a (FFDCA section 408), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title21/pdf/USCODE-2023-title21-chap9-subchapIV-sec346a.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-027.
- [7 U.S.C. 136v (FIFRA section 24), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title7/pdf/USCODE-2023-title7-chap6-subchapII-sec136v.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-013.
- [40 CFR part 355, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol30/pdf/CFR-2025-title40-vol30-part355.pdf), fetched 2026-12-24.
  Supports PESTICIDE-STO-015.
- [7 U.S.C. 136l (FIFRA section 14), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title7/pdf/USCODE-2023-title7-chap6-subchapII-sec136l.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-025.
- [US EPA, About Pesticide Tolerances, last updated August 31, 2026](https://www.epa.gov/pesticide-tolerances/about-pesticide-tolerances), fetched 2026-12-24.
  Supports PESTICIDE-LAW-011, PESTICIDE-LAW-029.
- [EPA Label Review Manual, chapter 7, Precautionary Statements (EPA Label Review Manual, chapter 7, March 2018)](https://www.epa.gov/sites/default/files/2018-04/documents/chap-07-mar-2018.pdf), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-015.
- [US EPA, Conditions for Minimum Risk Pesticides, last updated August 31, 2026](https://www.epa.gov/minimum-risk-pesticides/conditions-minimum-risk-pesticides), fetched 2026-12-24.
  Supports PESTICIDE-LAW-028.
- [US EPA, What is EPCRA?](https://www.epa.gov/epcra/what-epcra), fetched 2026-12-24.
  Supports PESTICIDE-STO-015.
- [Kansas State University Extension, Pesticide Application Training General Manual (S12), May 2026](https://bookstore.ksre.ksu.edu/pubs/pesticide-application-training-general-manual_S12.pdf), fetched 2026-12-24.
  Supports PESTICIDE-MGT-005, PESTICIDE-MGT-006, PESTICIDE-MGT-028,
  PESTICIDE-MGT-015, PESTICIDE-MGT-016, PESTICIDE-MGT-017, PESTICIDE-LAW-022,
  PESTICIDE-LBL-035.
- [Pesticide Poisoning, Iowa HHS Epi Manual (Iowa HHS Epi Manual)](https://hhs.iowa.gov/health-prevention/providers-professionals/center-acute-disease-epidemiology/epi-manual/environmental-disease/pesticide-poisoning), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-004, PESTICIDE-HAZ-012.
- [University of Hawaii CTAHR, Pesticide Safety Education Newsletter, July 2019](https://cms.ctahr.hawaii.edu/epp/Education/Pesticide-Safety-Newsletter/PSN-2019jul), fetched 2026-12-24.
  Supports PESTICIDE-LBL-017, PESTICIDE-LBL-018.
- [NDSU Extension, Spray Equipment and Calibration (AE73) (AE73, revised October 2025)](https://www.ndsu.edu/agriculture/extension/publications/spray-equipment-and-calibration), fetched 2026-12-24.
  Supports PESTICIDE-APP-006, PESTICIDE-APP-016.
- [Allergic reactions, MedlinePlus Medical Encyclopedia (NIH) (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/000005.htm), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-002, PESTICIDE-HAZ-004.
- [Heat emergencies, MedlinePlus Medical Encyclopedia (NIH) (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/000056.htm), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-014.
- [ENTO-611, Is It Pesticide Exposure or Heat Stress?, Virginia Cooperative Extension (Virginia Cooperative Extension ENTO-611NP, 2025)](https://aaec.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ento-611/ENTO-611.pdf), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-014.
- [Penn State Extension, Pesticide Storage and Security (Updated June 30, 2022)](https://extension.psu.edu/pesticide-storage-and-security), fetched 2026-12-24.
  Supports PESTICIDE-STO-006.
- [University of Kentucky Extension Plant Pathology, PPFS-GEN-27, February 2026](https://plantpathology.mgcafe.uky.edu/sites/plantpathology.ca.uky.edu/files/PPFS-GEN-27.pdf), fetched 2026-12-24.
  Supports PESTICIDE-MGT-016.
- [IPM1017, spray water pH, University of Missouri Extension (MU Extension IPM1017)](https://extension.missouri.edu/publications/ipm1017), fetched 2026-12-24.
  Supports PESTICIDE-FRM-017.
- [Insecticide poisoning, MedlinePlus Medical Encyclopedia (NIH) (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/002832.htm), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-019.
- [National Pesticide Information Center, Pesticide Half-life fact sheet](https://npic.orst.edu/factsheets/half-life.html), fetched 2026-12-24.
  Supports PESTICIDE-ENV-013.
- [Kentucky Geological Survey, Groundwater Contamination in Karst](https://www.uky.edu/KGS/karst/karst_pollution.php), fetched 2026-12-24.
  Supports PESTICIDE-ENV-021.
