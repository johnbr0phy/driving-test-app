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
After a second set of blind reads the same day, 24 more questions were replaced in
the same way and 3 were reworded.
After a further round of blind and state-fit reads the same day, 100 questions were
replaced in the same way and 16 were reworded, with new passages for each.
After the final source review the same day, 29 questions were corrected or reworded.
Passages collected earlier for the other national questions are in `core.json`.

- [National Pesticide Applicator Certification Core Manual, 2nd edition, 2014](https://www.epa.gov/system/files/documents/2022-09/national-pesticide-applicator-cert-core-manual-2014.pdf), fetched 2026-12-24.
  Supports PESTICIDE-MGT-003, PESTICIDE-MGT-039, PESTICIDE-MGT-042,
  PESTICIDE-MGT-025, PESTICIDE-MGT-026, PESTICIDE-MGT-036, PESTICIDE-MGT-030,
  PESTICIDE-LAW-001, PESTICIDE-LAW-036, PESTICIDE-LAW-013, PESTICIDE-LBL-042,
  PESTICIDE-LBL-044, PESTICIDE-LBL-009, PESTICIDE-LBL-063, PESTICIDE-LBL-060,
  PESTICIDE-LBL-052, PESTICIDE-LBL-017, PESTICIDE-LBL-062, PESTICIDE-LBL-032,
  PESTICIDE-LBL-061, PESTICIDE-LBL-040, PESTICIDE-LBL-034, PESTICIDE-FRM-021,
  PESTICIDE-FRM-022, PESTICIDE-FRM-003, PESTICIDE-FRM-031, PESTICIDE-FRM-039,
  PESTICIDE-FRM-032, PESTICIDE-FRM-033, PESTICIDE-FRM-025, PESTICIDE-FRM-040,
  PESTICIDE-FRM-037, PESTICIDE-FRM-013, PESTICIDE-FRM-026, PESTICIDE-FRM-036,
  PESTICIDE-FRM-028, PESTICIDE-FRM-034, PESTICIDE-FRM-030, PESTICIDE-FRM-041,
  PESTICIDE-HAZ-038, PESTICIDE-HAZ-049, PESTICIDE-HAZ-003, PESTICIDE-HAZ-008,
  PESTICIDE-HAZ-025, PESTICIDE-HAZ-034, PESTICIDE-HAZ-026, PESTICIDE-HAZ-033,
  PESTICIDE-HAZ-028, PESTICIDE-HAZ-051, PESTICIDE-HAZ-019, PESTICIDE-HAZ-029,
  PESTICIDE-HAZ-030, PESTICIDE-HAZ-054, PESTICIDE-HAZ-046, PESTICIDE-PPE-036,
  PESTICIDE-PPE-018, PESTICIDE-PPE-039, PESTICIDE-PPE-035, PESTICIDE-PPE-024,
  PESTICIDE-PPE-028, PESTICIDE-PPE-034, PESTICIDE-PPE-025, PESTICIDE-PPE-044,
  PESTICIDE-ENV-046, PESTICIDE-ENV-037, PESTICIDE-ENV-005, PESTICIDE-ENV-006,
  PESTICIDE-ENV-044, PESTICIDE-ENV-028, PESTICIDE-ENV-047, PESTICIDE-ENV-036,
  PESTICIDE-ENV-031, PESTICIDE-ENV-049, PESTICIDE-ENV-039, PESTICIDE-ENV-033,
  PESTICIDE-ENV-045, PESTICIDE-ENV-034, PESTICIDE-ENV-035, PESTICIDE-STO-049,
  PESTICIDE-STO-017, PESTICIDE-STO-026, PESTICIDE-STO-042, PESTICIDE-STO-055,
  PESTICIDE-STO-027, PESTICIDE-STO-058, PESTICIDE-STO-032, PESTICIDE-STO-031,
  PESTICIDE-STO-038, PESTICIDE-STO-030, PESTICIDE-STO-023, PESTICIDE-STO-024,
  PESTICIDE-APP-001, PESTICIDE-APP-028, PESTICIDE-APP-004, PESTICIDE-APP-035,
  PESTICIDE-APP-006, PESTICIDE-APP-007, PESTICIDE-APP-008, PESTICIDE-APP-009,
  PESTICIDE-APP-010, PESTICIDE-APP-011, PESTICIDE-APP-012, PESTICIDE-APP-014,
  PESTICIDE-APP-016, PESTICIDE-APP-029, PESTICIDE-APP-027, PESTICIDE-APP-034,
  PESTICIDE-APP-036, PESTICIDE-APP-033, PESTICIDE-APP-032.
- [40 CFR part 156, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol26/pdf/CFR-2025-title40-vol26-part156.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LBL-041, PESTICIDE-LBL-038, PESTICIDE-LBL-007,
  PESTICIDE-LBL-063, PESTICIDE-LBL-046, PESTICIDE-LBL-050, PESTICIDE-LBL-039,
  PESTICIDE-LBL-019, PESTICIDE-LBL-020, PESTICIDE-LBL-021, PESTICIDE-LBL-031,
  PESTICIDE-LBL-034, PESTICIDE-STO-042, PESTICIDE-STO-045, PESTICIDE-APP-017,
  PESTICIDE-APP-032.
- [40 CFR part 170, revised as of July 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol26/pdf/CFR-2025-title40-vol26-part170.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-044, PESTICIDE-LAW-033, PESTICIDE-LAW-038,
  PESTICIDE-LAW-030, PESTICIDE-LAW-019, PESTICIDE-LAW-045, PESTICIDE-LAW-035,
  PESTICIDE-LAW-043, PESTICIDE-LAW-046, PESTICIDE-LBL-058, PESTICIDE-LBL-061,
  PESTICIDE-HAZ-044, PESTICIDE-HAZ-043, PESTICIDE-HAZ-040, PESTICIDE-PPE-029,
  PESTICIDE-PPE-050, PESTICIDE-PPE-042, PESTICIDE-PPE-035, PESTICIDE-PPE-045,
  PESTICIDE-PPE-046, PESTICIDE-PPE-032.
- [7 U.S.C. 136 (FIFRA section 2), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title7/pdf/USCODE-2023-title7-chap6-subchapII-sec136.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-036, PESTICIDE-LAW-037, PESTICIDE-APP-001.
- [21 U.S.C. 346a (FFDCA section 408), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title21/pdf/USCODE-2023-title21-chap9-subchapIV-sec346a.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-027.
- [7 U.S.C. 136v (FIFRA section 24), United States Code, 2023 edition](https://www.govinfo.gov/content/pkg/USCODE-2023-title7/pdf/USCODE-2023-title7-chap6-subchapII-sec136v.pdf), fetched 2026-12-24.
  Supports PESTICIDE-LAW-013, PESTICIDE-LAW-040.
- [US EPA, About Pesticide Tolerances, last updated August 31, 2026](https://www.epa.gov/pesticide-tolerances/about-pesticide-tolerances), fetched 2026-12-24.
  Supports PESTICIDE-LAW-029.
- [EPA Label Review Manual, chapter 7, Precautionary Statements (EPA Label Review Manual, chapter 7, March 2018)](https://www.epa.gov/sites/default/files/2018-04/documents/chap-07-mar-2018.pdf), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-035.
- [US EPA, Conditions for Minimum Risk Pesticides, last updated August 31, 2026](https://www.epa.gov/minimum-risk-pesticides/conditions-minimum-risk-pesticides), fetched 2026-12-24.
  Supports PESTICIDE-LAW-028.
- [Kansas State University Extension, Pesticide Application Training General Manual (S12), May 2026](https://bookstore.ksre.ksu.edu/pubs/pesticide-application-training-general-manual_S12.pdf), fetched 2026-12-24.
  Supports PESTICIDE-MGT-037, PESTICIDE-MGT-038, PESTICIDE-MGT-040,
  PESTICIDE-MGT-041, PESTICIDE-MGT-043, PESTICIDE-MGT-044, PESTICIDE-MGT-048,
  PESTICIDE-MGT-028, PESTICIDE-MGT-045, PESTICIDE-MGT-034, PESTICIDE-MGT-035,
  PESTICIDE-MGT-051, PESTICIDE-MGT-049, PESTICIDE-MGT-033, PESTICIDE-MGT-050,
  PESTICIDE-LBL-065, PESTICIDE-HAZ-048, PESTICIDE-PPE-040, PESTICIDE-PPE-039,
  PESTICIDE-PPE-034, PESTICIDE-ENV-051, PESTICIDE-ENV-050, PESTICIDE-ENV-038,
  PESTICIDE-ENV-048, PESTICIDE-ENV-041, PESTICIDE-STO-053.
- [Pesticide Poisoning, Iowa HHS Epi Manual (Iowa HHS Epi Manual)](https://hhs.iowa.gov/health-prevention/providers-professionals/center-acute-disease-epidemiology/epi-manual/environmental-disease/pesticide-poisoning), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-037, PESTICIDE-HAZ-048.
- [University of Hawaii CTAHR, Pesticide Safety Education Newsletter, July 2019](https://cms.ctahr.hawaii.edu/epp/Education/Pesticide-Safety-Newsletter/PSN-2019jul), fetched 2026-12-24.
  Supports PESTICIDE-LBL-017.
- [NDSU Extension, Spray Equipment and Calibration (AE73) (AE73, revised October 2025)](https://www.ndsu.edu/agriculture/extension/publications/spray-equipment-and-calibration), fetched 2026-12-24.
  Supports PESTICIDE-LBL-068, PESTICIDE-ENV-051, PESTICIDE-ENV-052,
  PESTICIDE-STO-058, PESTICIDE-APP-006, PESTICIDE-APP-016, PESTICIDE-APP-031,
  PESTICIDE-APP-034.
- [Penn State Extension, Pesticide Storage and Security (Updated June 30, 2022)](https://extension.psu.edu/pesticide-storage-and-security), fetched 2026-12-24.
  Supports PESTICIDE-STO-053.
- [Insecticide poisoning, MedlinePlus Medical Encyclopedia (NIH) (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/002832.htm), fetched 2026-12-24.
  Supports PESTICIDE-HAZ-019.
- [US EPA, Pesticide Labeling Questions and Answers, last updated April 13, 2026](https://www.epa.gov/pesticide-labels/pesticide-labeling-questions-answers), fetched 2026-12-24.
  Supports PESTICIDE-LBL-066.
- [49 CFR 173.120, revised as of October 1, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol2/pdf/CFR-2025-title49-vol2-sec173-120.pdf), fetched 2026-12-24.
  Supports PESTICIDE-STO-060.
- [Rutgers Cooperative Extension fact sheet FS603, Pesticide Storage Facilities](https://pesticidestewardship.org/wp-content/uploads/sites/4/2016/06/Rutgers-Storage-Fact-seet.pdf), fetched 2026-12-24.
  Supports PESTICIDE-STO-053.
- [EPA Label Review Manual, complete, March 2018](https://www.epa.gov/sites/default/files/2018-04/documents/lrm-complete-mar-2018.pdf), fetched 2026-12-24.
  Supports PESTICIDE-ENV-045.
- [New York State DEC, Other Pesticide Product Registrations](https://dec.ny.gov/environmental-protection/pesticides/product-registration/other), fetched 2026-12-24.
  Supports PESTICIDE-APP-001.
