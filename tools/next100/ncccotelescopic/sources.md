# NCCCO (CCO) Telescopic Boom Crane (TLL and TSS) specialties: sources

Every question in this bank is original, written by Tigertest from the facts in `facts.py`. No
official sample, past or commercial practice question was used, in any wording. Not affiliated
with CCO. The load charts quoted in question stems are invented for illustration and come from
no real crane.

Owner: CCO, the National Commission for the Certification of Crane Operators (NCCCO), ccocert.org.

Status check (2026-12-12): CCO's Handbooks and Forms index lists the Mobile Crane Operator
candidate handbook as current, with the Telescopic Boom Swing Cab (TLL) and Fixed Cab (TSS) specialties among its written exams.

Duplicate check (2026-12-12, by hand, because `scripts/check-duplicates.ts` needs packages that
are not installed): `lib/exams.ts`, `lib/testCatalog.ts`, `lib/testSearch.ts`, `lib/v2/registry.ts`
and `tools/queue/backlog.json` hold no lattice, telescopic, tower or overhead crane exam. The
existing `nccco` exam is the Mobile Crane Operator Core paper and `ncccorigger` the Rigger and
Signalperson papers, both different CCO written exams with different outlines.

## Grouping

CCO's handbook gives Telescopic Boom Swing Cab (TLL) and Telescopic Boom Fixed Cab (TSS) the same
written outline, weights, length and time; they differ only in the crane's cab. One bank serves
both.

## Outline and format

- CCO Candidate Handbooks, Applications and Forms index. https://ccocert.org/en/handbooks-forms/
  fetched 2026-12-12. Lists the current handbooks, including Mobile Crane Operator, Tower Crane
  Operator and Overhead Crane Operator.
- CCO Mobile Crane Operator candidate handbook (dated January 15, 2025).
  https://ccocert.org/wp-content/uploads/2026/06/mobile-crane-operator-candidate-handbook_111424-en.pdf
  fetched 2026-12-12 (read in full). Core exam 95 questions in 90 minutes, no calculator.
  Specialty exams Lattice Boom Crane (LAT), Telescopic Boom Swing Cab (TLL) and Telescopic Boom
  Fixed Cab (TSS): 28 questions each in 60 minutes, calculator permitted, one shared outline:
  Site about 23%, Operations about 23%, Technical Knowledge about 19%, Manufacturers' Load Charts
  about 35%, with the items under each. Service Truck Crane is a separate 80-question exam.
  Reference list: ASME B30.5, B30.30, OSHA 1926 Subpart CC, OSHA 1910.180 and others. No
  percentage pass mark is stated.

## Standards and law (all on osha.gov, fetched 2026-12-12)

- OSHA 29 CFR 1926.1401 definitions. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1401
- OSHA 1926.1402 ground conditions. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1402
- OSHA 1926.1404 assembly and disassembly, including (q) outriggers and stabilizers (fully extended
  or as the chart specifies, weight off the wheels, floats attached, each outrigger visible, blocking
  only under the float). https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1404
- OSHA 1926.1413 wire rope inspection (Categories I, II and III, critical review items, repair).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1413
- OSHA 1926.1414 wire rope selection and installation.
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1414
- OSHA 1926.1415 safety devices. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1415
- OSHA 1926.1416 operational aids (Category I 7 days, Category II 30 days, temporary measures,
  anti-two-block dates). https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1416
- OSHA 1926.1417 operation (paragraph letters checked 2026-12-12: (d) distraction, (e) leaving the
  controls, (f) tag-out, (g) starting, (h) storm warning, (n) wind, (o) rated capacity and the 75
  percent check, (q) side loading, (r) over the front, (s) brake test, (t) two wraps, (u) travel,
  (v) rotation speed, (w) tag lines, (y) stop signal).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1417
- OSHA 1926.1426 free fall and controlled load lowering.
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1426
- OSHA 29 CFR 1910.180 crawler, locomotive and truck cranes (rated load as a percentage of
  tipping load, rating chart, test loads, structural loads weighed within 10 percent, travel and
  boom hoist pawl, outriggers when the load exceeds the without-outrigger rating, holding the drum
  on a long suspension). https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.180

## Load chart reading (government training texts)

- NIOSH Alert 2006-142, Preventing Worker Injuries and Deaths from Mobile Crane Tip-Over, Boom
  Collapse, and Uncontrolled Hoisted Loads. https://stacks.cdc.gov/view/cdc/11419/cdc_11419_DS1.pdf
  fetched 2026-12-12. The hoisted load includes the block and slings; capacity falls as the boom
  is lowered or extended.
- US Navy, Equipment Operator Basic (NAVEDTRA 14081), chapter 12, Load Capacity and Load Rating
  Chart pages, a US government training manual reproduced at
  https://enginemechanics.tpub.com/14081/css/Load-Capacity-329.htm and
  https://enginemechanics.tpub.com/14081/css/Load-Rating-Chart-330.htm fetched 2026-12-12.
  Strength and stability, the bold line, parts of line, quadrants, next longer radius, next lower
  boom angle, boom deflection, measuring radius on lifts over 75 percent, cribbing, outriggers set.
- US Army TM 5-3810-306-10, appendix F load chart notes for a 40-ton rough terrain crane, a US
  government manual reproduced at
  https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_133.htm (and pages
  134 and 136) fetched 2026-12-12. Between listed values, structural capacities above the bold
  line, unlisted positions, firm level surface, freely suspended loads, wind, original hook block,
  modifications, on-rubber tire pressure, pick and carry with the boom centered over the front.
- PNNL Hoisting and Rigging Manual, definitions (parts of line, line pull, working load), a US
  DOE laboratory manual reproduced at https://corpora.tika.apache.org/base/docs/govdocs1/407/407906.html
  fetched 2026-12-12.

## Left out

ASME B30.5 and B30.30 are paywalled and were not read; no fact rests on them. Range diagram
reading, power flow and manufacturer-specific procedures were not confirmed in a free source and
have no question, except where a stem states the chart note it needs.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_136.htm

https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_134.htm

https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_135.htm

https://www.hanford.gov/files.cfm/hr_chapter_22.pdf

- OSHA, 29 CFR 1926.1402, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1402
  NCTEL-SIT-003

- OSHA, 29 CFR 1926.1404, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1404
  NCTEL-SIT-008, NCTEL-SIT-010, NCTEL-SIT-018

- US Army TM 5-3810-306-10, Appendix F, read 2026-12-21. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_136.htm
  NCTEL-SIT-022, NCTEL-SIT-023, NCTEL-CHT-014

- OSHA, 29 CFR 1926.1417, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1417
  NCTEL-OPS-003, NCTEL-OPS-026, NCTEL-OPS-027

- OSHA, 29 CFR 1926.1416, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1416
  NCTEL-OPS-016

- OSHA, 29 CFR 1910.180, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.180
  NCTEL-OPS-028

- US Navy, Equipment Operator Basic, NAVEDTRA 14081, read 2026-12-21. https://enginemechanics.tpub.com/14081/css/Load-Capacity-329.htm
  NCTEL-CHT-003

- US Army TM 5-3810-306-10, Appendix F, read 2026-12-21. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_134.htm
  NCTEL-CHT-005, NCTEL-CHT-006

- US Army TM 5-3810-306-10, Appendix F, read 2026-12-21. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_133.htm
  NCTEL-CHT-006

- US Navy, Equipment Operator Basic, NAVEDTRA 14081, read 2026-12-21. https://enginemechanics.tpub.com/14081/css/Load-Rating-Chart-330.htm
  NCTEL-CHT-013, NCTEL-CHT-027

- US Army TM 5-3810-306-10, Appendix F, read 2026-12-21. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_135.htm
  NCTEL-CHT-014

- DOE/RL-92-36, Hanford Site Hoisting and Rigging Manual, Rev 1, read 2026-12-21. https://www.hanford.gov/files.cfm/hr_chapter_22.pdf
  NCTEL-CHT-030

Federal regulations checked against the printed CFR on 2026-12-21.

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1402.pdf
  NCTEL-SIT-003

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1404.pdf
  NCTEL-SIT-008, NCTEL-SIT-010, NCTEL-SIT-018

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1417.pdf
  NCTEL-OPS-003, NCTEL-OPS-026, NCTEL-OPS-027

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1416.pdf
  NCTEL-OPS-016

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-sec1910-180.pdf
  NCTEL-OPS-028

## Further checks, 2026-12-21

- 29 CFR 1926.1402, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1402.pdf
  NCTEL-SIT-002

- 29 CFR 1926.1416, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1416.pdf
  NCTEL-SIT-015

- 29 CFR 1926.1417, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1417.pdf
  NCTEL-OPS-008, NCTEL-OPS-024, NCTEL-CHT-011, NCTEL-CHT-039

- US Army TM 5-3810-306-10, Appendix F. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_134.htm
  NCTEL-CHT-008, NCTEL-CHT-025

- 29 CFR 1926.1401, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1401.pdf
  NCTEL-CHT-034

- US Army TM 5-3810-306-10, Appendix F. https://constructioncranes.tpub.com/TM-5-3810-306-10/css/TM-5-3810-306-10_133.htm
  NCTEL-CHT-036
