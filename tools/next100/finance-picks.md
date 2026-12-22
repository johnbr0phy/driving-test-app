# Finance, HR and compliance picks (2026-12-22)

Research notes only. Nothing was built: builds were stopped before the first exam started.
Demand is judged from general knowledge of each market. No sales data was read and no candidate
counts were confirmed. Formats marked "reported" come from search results, not from the owner's page.

## Six picks, in build order

| Exam | Duplicate check by name | Why | Check first |
|---|---|---|---|
| IMA CMA Part 2, Strategic Financial Management | CLEAR | Worldwide professional exam, next step for `imacma1` users, calculation questions are hard to guess, OpenStax and similar open texts served Part 1 | Reported: case-based questions are replacing essays in 2026, outline unchanged since Sept 2024. Confirm on imaglobal.org |
| CIA Part 2, Internal Audit Engagement | REVIEW (search finds `cia1`), needs a `notDuplicate` note: separate paper and syllabus | Worldwide career exam, 100 questions in 120 minutes (reported), official syllabus PDF on theiia.org | Section weights differ between prep sites, take them from the IIA PDF |
| CRCM, Certified Regulatory Compliance Manager (ABA) | CLEAR | High-fee US bank compliance exam (200 questions reported), content is public federal regulation | A new three-domain outline is reported from June 2026; the PDF found on aba.com has six domains and may be the old one |
| NISM Series V-A, Mutual Fund Distributors (India) | CLEAR | Needed to sell mutual funds in India, so probably the largest volume here, but at India prices | A Sept 2026 workbook is reported to apply from 20 Nov 2026. Confirm it opens on nism.ac.in |
| SHRM-SCP | CLEAR | Senior sibling of `shrmcp`, high fee, 2026 BASK PDF is on shrm.org | BASK changed in 2026 (reported from May 1). Situational items need keyed, sourced answers |
| CHC, Certified in Healthcare Compliance (CCB) | CLEAR | Paid career credential, official outline and handbook on hcca-info.org, rules are public law | Cite govinfo.gov, never www.hhs.gov. Confirm it does not overlap the healthcare builds |

Reserves: CIA Part 3 and CCEP (both CLEAR by name). Same buyers as CIA Part 2 and CHC.

## Not picked

- CPP payroll: already live as `cpp`.
- ACCA BT: the backlog says do not build, reported as dropped in the 2027 redesign.
- CSCP and CPIM: believed to rest on ASCM's paid books (not checked).
- CFCM: rests on the FAR, which is being rewritten, so upkeep risk (not checked).
- Series 10, 27, 50, 53, 82, PHRca, CDFM, CGFM, CGMS, NIGP-CPP: CLEAR by name, judged smaller markets.

## For the next run

- Add the picks to `tools/queue/backlog.json` first: the workflow's duplicate check works on ids.
- The saved workflow always wires and pushes exams that pass, and has no option to skip it. A run
  that leaves wiring to a coordinator needs that option, with every review gate unchanged.
