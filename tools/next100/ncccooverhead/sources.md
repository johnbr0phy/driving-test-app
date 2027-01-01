# NCCCO (CCO) Overhead Crane Operator: sources

Every question in this bank is original, written by Tigertest from the facts in `facts.py`. No
official sample, past or commercial practice question was used, in any wording. Not affiliated
with CCO.

Owner: CCO, the National Commission for the Certification of Crane Operators (NCCCO), ccocert.org.

Status check (2026-12-12): CCO's Handbooks and Forms index lists the Overhead Crane Operator
candidate handbook as current.

Duplicate check (2026-12-12, by hand, because `scripts/check-duplicates.ts` needs packages that
are not installed): `lib/exams.ts`, `lib/testCatalog.ts`, `lib/testSearch.ts`, `lib/v2/registry.ts`
and `tools/queue/backlog.json` hold no overhead crane exam. The existing `nccco` exam is the Mobile
Crane Operator Core paper and `ncccorigger` the Rigger and Signalperson papers, both different CCO
written exams with different outlines.

## Outline and format

- CCO Candidate Handbooks, Applications and Forms index. https://ccocert.org/en/handbooks-forms/
  fetched 2026-12-12.
- CCO Overhead Crane Operator candidate handbook.
  https://ccocert.org/wp-content/uploads/2026/07/overhead-crane-candidate-handbook_012725-en.pdf
  fetched 2026-12-12 (read in full). Written exam 65 multiple-choice questions in 60 minutes,
  calculator permitted. Domains: Pre-Operation and Inspection Activities about 30%, Work
  Requirements about 30%, Load Handling about 33%, Shutdown and Secure about 7%, with the items
  under each. A practical exam is also required. No percentage pass mark is stated, so the 70%
  line here is a practice target only.

## Standards and law (all on osha.gov, fetched 2026-12-12)

- OSHA 1910.179 overhead and gantry cranes (definitions at (a); rated load marking (b)(5);
  clearances (b)(6); cab and access (c); stops, bumpers and guards (e); brakes (f); controls and
  disconnects (g); hoisting equipment (h); inspection (j); testing (k); maintenance and lockout
  (l)(2); adjustments and repairs (l)(3); rope inspection (m); handling the load (n)).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.179
- OSHA 1910.184 slings (safe operating practices at (c), inspections at (d), alloy steel chain
  (e), wire rope (f), synthetic web (i)).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.184
- OSHA 1910.155 fire protection definitions (extinguisher classes).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.155
- OSHA 1910.147 control of hazardous energy (removal of lockout devices by the applier).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147

## Other official sources

- Crane, Hoist and Monorail Alliance with OSHA tip sheets (March 2008), published by MHI:
  Tip Sheet 1, https://og.mhi.org/downloads/industrygroups/osha/TipSheet_01.pdf ;
  Tip Sheet 2 (pre-shift checks), https://og.mhi.org/downloads/industrygroups/osha/TipSheet_02.pdf ;
  Tip Sheet 4 (hoist operation), https://og.mhi.org/downloads/industrygroups/osha/TipSheet_04.pdf ;
  all fetched 2026-12-12. Cited as CHMA TS1, TS2 and TS4 in `facts.py`.
- US Department of Energy, Hoisting and Rigging Fundamentals.
  https://www.energy.gov/sites/prod/files/2014/01/f6/HoistingRigging_Fundamentals.pdf
  fetched 2026-12-12. Overhead crane parts and motions, sling angles, hand signals.
- Pacific Northwest National Laboratory, Hoisting and Rigging Manual (US government document,
  public copy). https://corpora.tika.apache.org/base/docs/govdocs1/407/407906.html
  fetched 2026-12-12. Definitions only (bridge travel, acceleration and deceleration stress).

## Left out

- ASME B30.2, B30.20 and CMAA 79: listed in CCO's reference list but not free, so no fact rests
  on them.
- Manufacturer-specific hoist manuals and wireless remote procedures: no single free official
  source, so they are covered only through OSHA's remote-operated crane definition.
- CCO's pass score: not published in the handbook.
- Practice tests have 40 questions, not the real 65, so each test keeps the domain balance in a
  shorter set.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://www.harringtonhoists.com/download/2021/03/12/9g91f8alsa_SMR_Owners_Manual.pdf

- US DOE, Hoisting and Rigging Fundamentals, TR244C Rev 5, read 2026-12-21. https://www.energy.gov/sites/prod/files/2014/01/f6/HoistingRigging_Fundamentals.pdf
  NCOVH-WRK-003, NCOVH-WRK-035, NCOVH-PRE-040, NCOVH-PRE-044

- OSHA, 29 CFR 1910.179, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.179
  NCOVH-WRK-026, NCOVH-WRK-036, NCOVH-PRE-034, NCOVH-PRE-038, NCOVH-LDH-008, NCOVH-LDH-014, NCOVH-LDH-041

- Harrington SMR Series Motorized Trolley manual, December 2024, read 2026-12-21. https://www.harringtonhoists.com/download/2021/03/12/9g91f8alsa_SMR_Owners_Manual.pdf
  NCOVH-LDH-013, NCOVH-LDH-052

Federal regulations checked against the printed CFR on 2026-12-21.

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-sec1910-179.pdf
  NCOVH-WRK-026, NCOVH-WRK-036, NCOVH-PRE-034, NCOVH-PRE-038, NCOVH-LDH-008, NCOVH-LDH-014, NCOVH-LDH-041

## Further checks, 2026-12-21

- 29 CFR 1910.179, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-sec1910-179.pdf
  NCOVH-PRE-042, NCOVH-LDH-019, NCOVH-LDH-021, NCOVH-LDH-029, NCOVH-LDH-049, NCOVH-SHD-001, NCOVH-SHD-008, NCOVH-SHD-010, NCOVH-SHD-011

- 29 CFR 1910.184, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-sec1910-184.pdf
  NCOVH-WRK-008, NCOVH-WRK-010, NCOVH-LDH-026

- Harrington SMR Series Motorized Trolley manual, December 2024. https://www.harringtonhoists.com/download/2021/03/12/9g91f8alsa_SMR_Owners_Manual.pdf
  NCOVH-LDH-024, NCOVH-LDH-027, NCOVH-LDH-034, NCOVH-SHD-003

## Official recheck for 2027

- CCO, handbook index (https://ccocert.org/en/handbooks-forms/) and Overhead Crane Operator candidate handbook REV 01/25, read 2027-01-01: 65 questions, 60 minutes, calculator permitted, domains 30/30/33/7%, age 18. No change.
