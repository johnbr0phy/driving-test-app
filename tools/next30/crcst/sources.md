# CRCST bank sources

The bank in `data/crcst-questions.json` is built from the `q_<segment>.py` files in this folder:

    python3 -I tools/next30/crcst/build.py

`build.py` keeps every question ID, category, test and training-set position and answer letter. The
first build from these files reproduced the earlier bank byte for byte; every later change is made in
the `q_*.py` files and rebuilt.

All 200 items are original, written for Tigertest from the outline and the public sources below. No item
is copied from any published question bank or textbook.

## Giveaway rewrite (2026-12-12)

Joke distractors replaced, word tells ("IFU", "remove", "out of service", "report") spread across keys
and distractors, and key-length bias removed (key longest in about a quarter of items). Duplicate and
over-represented topics were moved onto other outline topics in the same category: nine HVAC items
(DEP-001, DEP-004, DEP-006, PRP-005, PRP-007, PRP-008, STO-001, STO-003, STO-004; PRP-005 and
PRP-008 asked the same pressure fact) and two of the four traceability items (STR-044, PRP-036).
STR-039 now asks the non-steam positive BI rule. Outdated or weak items rewritten: DEP-016, DEP-017,
DEP-028, PRO-001, PRO-016, STR-021, STR-038, DEC-022, DEC-041, DEC-043, DEC-044. Answer letters were not
changed. Sources read on 2026-12-12:

- HSPA, CRCST Exam Content Outline, November 2023 revision, fetched 2026-12-12,
  https://myhspa.org/wp-content/uploads/2024/01/HSPA_CRCST_Content_Outline_2023.Revision.pdf :
  seven content areas and their task lists (disinfectant types quats, halogens and aldehydes; HLD
  records of technician, patient, exposure time and temperature; quality tools; inventory; customer
  service; medical terminology).
- HSPA, 2026 Certification Handbook (revised January 2026), fetched 2026-12-12,
  https://myhspa.org/wp-content/uploads/2026/08/2026-Certification-Handbook.pdf : 150 questions,
  125 scored, three hours; 400 hands-on hours; 12 CE credits a year for CRCST, 6 for CHL, CIS and
  CER on top; accepted CE activities (HSPA lessons, webinars, conference, local chapter events with a
  valid certificate, college courses passed with a C or better). Used for PRO-014 to PRO-016.
- CDC, Guideline for Disinfection and Sterilization in Healthcare Facilities (2008, updated 2019),
  summary of recommendations, fetched 2026-12-12,
  https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html :
  flash (immediate-use) sterilization not for convenience or instead of buying sets, implants only when
  unavoidable (DEP-001, STR-044); FDA-cleared HLDs and sterilants (DEP-016); peracetic acid immersion
  items used immediately (STR-021); external indicators show processing only (PRP-007); non-steam
  positive BI recall since last negative BI (STR-039); HLD rinse with sterile, filtered or tap water
  then alcohol (DEC-043); clean before sterilizing (PRP-005).
- CDC, Sterilizing Practices (same guideline), fetched 2026-12-12,
  https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/sterilizing-practices.html :
  storage 8 to 10 inches above the floor, 18 inches below sprinklers; three empty-chamber BI cycles
  and three Bowie-Dick tests after a failure, repair or relocation (STR-012, STR-041); BI at least
  weekly; wrap to avoid tenting and gapping (PRP-008); contamination risk rises with handling (STO-004).
- CDC, A Rational Approach to Disinfection and Sterilization (Spaulding), fetched 2026-12-12,
  https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/rational-approach.html .
- ASHRAE/ASHE Standard 170-2021, Addendum o (June 2024), fetched 2026-12-12,
  https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20errata/standards/170_2021_o_20240628.pdf :
  sterile processing rooms; decontamination negative pressure, 60 to 73 F (DEP-002, DEP-003, DEP-014);
  sterile storage positive pressure, 60 percent RH maximum (DEP-005).
- The Joint Commission, Standards FAQ on sterile storage ventilation, fetched 2026-12-12,
  https://jointcommission.org/standards/standard-faqs/ambulatory/environment-of-care-ec/000001275 :
  quotes the older ASHRAE 170-2008 storage values. The storage temperature differs between editions,
  so no item asks a storage temperature.
- OSHA, 29 CFR 1910.1030 Bloodborne Pathogens, fetched 2026-12-12,
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030 : (d)(2)(ix) no eating or
  drinking in work areas with likely exposure (DEP-004); hepatitis B vaccine within 10 working days;
  annual exposure control plan review.
- CMS, Hospitals Conditions of Participation, fetched 2026-12-12,
  https://www.cms.gov/medicare/health-safety-standards/conditions-coverage-participation/hospitals :
  CoPs in 42 CFR 482 (DEP-017).
- IHI, PDSA Worksheet, fetched 2026-12-12,
  https://www.ihi.org/sites/default/files/QIToolkit_PDSAWorksheet.pdf : Study compares results with
  the prediction (DEP-006).
- IHI, Failure Modes and Effects Analysis (FMEA) Tool, fetched 2026-12-12,
  https://www.ihi.org/library/tools/failure-modes-and-effects-analysis-fmea-tool : proactive review of
  each step, its failure modes, causes and effects, before a new process goes live (DEP-028).
- FDA, UDI Basics, fetched 2026-12-12,
  https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics :
  device identifier and production identifier (STO-001).
- STERIS, VeriFeye video borescope product page, fetched 2026-12-12,
  https://www.steris.com/healthcare/products/sterile-processing-department-accessories/verifeye-video-borescope :
  borescopes inspect the inside of lumens and channels (PRP-036).
- MedlinePlus, Understanding medical words, fetched 2026-12-12,
  https://medlineplus.gov/appendixa.html : word parts arthr-, -scopy, -ectomy, -plasty (PRO-001).

Left out on purpose: the older ST79 decontamination figure of 10 air changes an hour (ASHRAE now sets
the rate), sterile storage temperature (differs between ASHRAE editions) and the steam single-positive
BI recall rule (CDC and AAMI wording differ), so no item turns on them. Facts in items not listed
above are unchanged from the earlier bank.
