# NCCCO (CCO) Tower Crane Operator: sources

Every question in this bank is original, written by Tigertest from the facts in `facts.py`. No
official sample, past or commercial practice question was used, in any wording. Not affiliated
with CCO.

Owner: CCO, the National Commission for the Certification of Crane Operators (NCCCO), ccocert.org.

Status check (2026-12-12): CCO's Handbooks and Forms index lists the Tower Crane Operator
candidate handbook as current.

Duplicate check (2026-12-12, by hand, because `scripts/check-duplicates.ts` needs packages that
are not installed): `lib/exams.ts`, `lib/testCatalog.ts`, `lib/testSearch.ts`, `lib/v2/registry.ts`
and `tools/queue/backlog.json` hold no tower crane exam. The existing `nccco` exam is the Mobile
Crane Operator Core paper and `ncccorigger` the Rigger and Signalperson papers, both different CCO
written exams with different outlines.

## Outline and format

- CCO Candidate Handbooks, Applications and Forms index. https://ccocert.org/en/handbooks-forms/
  fetched 2026-12-12.
- CCO Tower Crane Operator candidate handbook.
  https://ccocert.org/wp-content/uploads/2026/06/tower-crane-operator-candidate-handbook_111524-en.pdf
  fetched 2026-12-12 (read in full). Written exam 55 multiple-choice questions in 60 minutes, no
  calculator. Domains: Site about 10%, Erection, Climbing and Dismantling about 25%, Operations
  about 50%, Technical Knowledge about 15%, with the items under each. No percentage pass mark is
  stated, so the 70% line here is a practice target only.

## Standards and law (all on osha.gov, fetched 2026-12-12)

- OSHA 1926.1401 definitions (tower crane, climbing, load).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1401
- OSHA 1926.1402 ground conditions. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1402
- OSHA 1926.1404 assembly and disassembly (A/D director, crew instructions, pins, component
  weights, hazards list). https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1404
- OSHA 1926.1408 power lines (20 ft trigger at (a)(2), measures at (b), voltage in two working
  days at (c), presumed energized at (e), Table A).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1408
- OSHA 1926.1412 inspections (post-assembly, shift, monthly kept 3 months, annual kept 12 months,
  severe service, idle 3 months, record availability).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1412
- OSHA 1926.1413 wire rope inspection (Categories II and III, no splicing).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1413
- OSHA 1926.1417 operation ((e) leaving controls, (f)(2) do-not-operate sign, (h) storm warning,
  (j) adjustments, (k) aids and judgment, (n) wind, ice and snow, (o) rated capacity and load
  weight, (s) brake test, (t) two wraps, (u) travel, (w) tag lines, (y) stop signal).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1417
- OSHA 1926.1419 signals ((a) when required, (f) stop on lost signals, (h) and (j) one signaler
  and stop, (k) operator's perspective, (m) identify the crane) and Appendix A hand signals,
  including trolley travel. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1419
- OSHA 1926.1423 fall protection (6 ft and 15 ft tower crane triggers, restraint anchors).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1423
- OSHA 1926.1424 swing radius hazards. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1424
- OSHA 1926.1425 keeping clear of the load (fall zone exceptions).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1425
- OSHA 1926.1426 free fall and controlled load lowering.
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1426
- OSHA 1926.1431 hoisting personnel ((d)(1) 50 percent, (e)(4) five times, (h) trial lift,
  (j) 125 percent proof test held 5 minutes, (k)(8)(i) wind over 20 mph, (n) power lines).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1431
- OSHA 1926.1432 multiple-crane lifts. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1432
- OSHA 1926.1435 tower cranes (erecting, climbing and dismantling; plumb 1:500; signs; safety
  devices; Category I and II operational aids and their temporary measures; pre-erection, load
  test, monthly and annual inspections).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1435
- OSHA 1910.147 control of hazardous energy (lockout device definition, 50 lb tag attachment,
  removal by the applier, application sequence).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147

## Other official sources

- HSE (UK Health and Safety Executive) Safety Alert CON2-2018, Tower crane slew brakes and release
  mechanism maintenance, December 2018.
  https://www.hse.gov.uk/safetybulletins/tower-crane-slew-brakes-release.htm fetched 2026-12-12.
  Out-of-service free slewing downwind, inspecting all slew brakes together, added wind area from
  signs and floodlights, manufacturer approval for signage. A UK source, named as HSE wherever used.
- NIST, Approximate Conversions from Metric to US Customary Measures.
  https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-metric-us-customary-measures
  fetched 2026-12-12. 1 m about 3.28 ft; 1 kg about 2.2 lb; metric ton 1,000 kg.

## Left out

- Real manufacturers' tower crane load charts: none is published by a free official source, and
  v1 has no chart display, so chart reading is covered only through capacity rules, the load
  definition and unit conversion.
- ASME B30.3 and other paid consensus standards: not free, so no fact rests on them.
- CCO's pass score: not published in the handbook.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

- OSHA, 29 CFR 1926.1402, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1402
  NCTWR-SIT-007, NCTWR-SIT-008

- OSHA, 29 CFR 1926.1435, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1435
  NCTWR-ECD-002, NCTWR-ECD-003, NCTWR-ECD-026, NCTWR-OPA-009, NCTWR-OPA-046

- OSHA, 29 CFR 1926.1404, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1404
  NCTWR-ECD-002, NCTWR-ECD-003

- OSHA, 29 CFR 1926.1401, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1401
  NCTWR-ECD-024, NCTWR-ECD-025, NCTWR-TEC-003

- OSHA, 29 CFR 1926.1412, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1412
  NCTWR-OPA-009

- OSHA, 29 CFR 1926.1417, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1417
  NCTWR-OPA-052

- OSHA, 29 CFR 1910.147, read 2026-12-21. https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147
  NCTWR-TEC-024

Federal regulations checked against the printed CFR on 2026-12-21.

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1402.pdf
  NCTWR-SIT-007, NCTWR-SIT-008

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1435.pdf
  NCTWR-ECD-002, NCTWR-ECD-003, NCTWR-ECD-026, NCTWR-OPA-009, NCTWR-OPA-046

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1404.pdf
  NCTWR-ECD-002, NCTWR-ECD-003

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1401.pdf
  NCTWR-ECD-024, NCTWR-ECD-025, NCTWR-TEC-003

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1412.pdf
  NCTWR-OPA-009

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1417.pdf
  NCTWR-OPA-052

- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-sec1910-147.pdf
  NCTWR-TEC-024

## Further checks, 2026-12-21

- 29 CFR 1926.1408, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1408.pdf
  NCTWR-SIT-010

- 29 CFR 1926.1404, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1404.pdf
  NCTWR-ECD-008

- 29 CFR 1926.1435, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1435.pdf
  NCTWR-ECD-016, NCTWR-ECD-033, NCTWR-OPA-048

- 29 CFR 1926.1419, 2025 edition, GPO. https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol8/pdf/CFR-2025-title29-vol8-sec1926-1419.pdf
  NCTWR-OPB-048
