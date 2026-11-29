# FDNY S-95 sources

Every question is original and written from the substantive primary text listed below. No official sample questions, past papers, commercial questions or question pools were used. This directory currently contains a 20-question pilot, five questions per editorial category, not a released bank.

## Outline and subject matter

- FDNY, Study Material for the Certificate of Fitness: Supervision of Fire Alarm Systems S-95, revised October 2026. https://www.nyc.gov/assets/fdny/downloads/pdf/business/cof-s95-noe-study-materials.pdf (fetched 2026-11-29). Substantive chapters on physical pages 10-51 supplied scope of supervision, system signals, devices, alarm response, inspection records, extinguisher checks and lithium-ion safety. Each editable question row records its physical-page locator and the fact used. The author read cached text extracted from the official document with physical page 9 removed.
- No official domain weights were identified. Proposed coverage and the 6/8/7/4 per-practice allocation are editorial, not an FDNY blueprint. The revised plan is 100 distinct objectives in four representative 25-question practice blocks. The real FDNY exam has 35 questions; these shorter practice blocks do not reproduce its length.

## Format

The same FDNY document, physical page 5 (fetched 2026-11-29), states 35 multiple-choice questions, 53 minutes and a minimum 70% passing score. These are product-format facts and do not appear as question subject matter.

## Primary rules and standards

- NYC Fire Code 2022, Chapter 9, Fire Protection Systems. https://www.nyc.gov/assets/fdny/pdfviewer/viewer.html?file=chapter-9-2022.pdf&section=firecode_2022 (fetched 2026-11-29). Read the cached primary text of FC 901.7.1 through 901.7.5.3. The code qualifies notification requirements and allows a limited initial fire-watch exception. Those qualifications justify excluding the handbook's broader statements from the pilot.
- FDNY Rules, July 1, 2026 edition. https://www.nyc.gov/assets/fdny/downloads/pdf/about/fdny-rules.pdf (fetched 2026-11-29). Read R907-01(d) and (e), printed pages 429-432, for log-book retention, off-line records and intelligent-detector cleaning. These support the pilot's three-year retention, restoration-time recording and one-week cleaning facts. The internally inconsistent section count is not tested.

The study material also identifies NFPA 72 (2016). The pilot does not claim independent access to the complete NFPA standard. Further current-code comparison is required before drafting any full-bank objective outside the material checked above.

## Owner currentness check

- FDNY S-95 Certificate of Fitness program page. https://www.nyc.gov/site/fdny/business/all-certifications/cof-s95.page (checked 2026-11-29). Root source review confirmed the current owner program and linked study material.
- FDNY Fire Department Rules update index. https://www.nyc.gov/site/fdny/codes/fire-department-rules/fire-dept-rules.page (checked 2026-11-29). Root source review confirmed the July 2026 consolidated rules and checked for newer relevant updates.

## Deliberate exclusions and unresolved points

- Official example questions on physical page 9 were removed before the author read the source and were not used. Appendix A's illustrative Letter of Approval was not used as question material; the pilot document-identification fact comes from substantive page 11.
- No exam administration, fees, phone numbers, PFE tag colors or application/renewal questions.
- No questions about the handbook's blanket FDNY outage-notification or universal certificated fire-watch language, which require current-code qualification.
- No questions about the definition of signal receipt, the inconsistent inspection-cadence wording on page 35, or the number of log-book sections.
- No deleted specialized detectors. No numerical lithium-ion charging-room capacity/separation rules or categorical battery-extinguishing claims without separate current-code verification.
- The owner program page and rules-update index were checked on 2026-11-29. The check identified the October 2026 S-95 booklet and July 2026 consolidated rules; no newer S-95 change was identified in those checked pages. This is a bounded currentness check, not a claim that every announcement channel was exhaustively searched.

## Rebuild

Run `python3 tools/serial20261128/fdnys95/build.py --pilot --out <private-audit-directory>/pilot-v2.json` for this 20-question pilot. Editable category JSON stores the key first and an individual source for every row. Do not run the full-bank build until the remaining question counts are justified, authored and reviewed.
