# Florida pesticide applicator core exam (accessed 2027-01-02)

State version `pesticide-fl` of `pesticide`. Every applicant for a Florida pesticide applicator
license under chapter 487 takes the General Standards (core) exam. Category exams are not
covered. Structural pest control under chapter 482 is a separate license. All questions are original
Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Florida Department of Agriculture and Consumer Services (FDACS) | https://www.flsenate.gov/Laws/Statutes/2026/Chapter487/All |
| Exam | Standard core examination for all applicants, s. 487.044(1) | https://www.flsenate.gov/Laws/Statutes/2026/Chapter487/All |
| Test delivery | In person and remote through a third-party vendor, s. 487.044(2) | https://www.flsenate.gov/Laws/Statutes/2026/Chapter487/All |
| Format | Written, closed book | https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-5E-9-026 |
| Score validity | 12 months after the exam date | https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-5E-9-026 |
| Question count | 50, multiple choice | https://ask.ifas.ufl.edu/publication/PI292/pdf |
| Time | 2 hours | https://ask.ifas.ufl.edu/publication/PI292/pdf |
| Passing score | 70 percent. Rule 5E-9.026 says the department sets it and gives no number | https://ask.ifas.ufl.edu/publication/PI292/pdf |

The count, time and passing score come from UF/IFAS Extension guide PI292, revised November 2025. No FDACS page
with these figures was found. The vendor's name was not confirmed, so the site does not name one.

## Exam outline

[FDACS Competency Standards for Pesticide Applicators](https://ccmedia.fdacs.gov/content/download/2974/file/competencystandards%255B1%255D.pdf), quoting Rule 5E-9.023, F.A.C.
(effective June 9, 1994). Its eight areas are labels (1), safety (2), environmental consequences (3),
pests (4), pesticides (5), equipment (6), application methods (7) and laws (8). It gives no weights, so the
split below is Tigertest's choice.

| Category | Label | Outline area | Practice items |
|---|---|---|---:|
| `pestFLLicense` | Florida: Licenses | 8 | 3 |
| `pestFLUse` | Florida: Use and Supervision | 8 | 3 |
| `pestFLRecords` | Florida: Records and Information | 8 | 3 |
| `pestFLDrift` | Florida: Organo-Auxin Drift Rule | 7 and 8 | 3 |
| `pestLaws` | Federal Pesticide Laws | 8 | 2 |
| `pestLabel` | Labels & Labeling | 1 | 6 |
| `pestMgmt` | Pest Identification & Management | 4 | 4 |
| `pestForm` | Formulations & Mixing Chemistry | 5 | 5 |
| `pestHazard` | Hazards & First Aid | 2 | 4 |
| `pestPpe` | Protective Equipment | 2 | 3 |
| `pestStore` | Storage, Disposal & Spills | 2 | 4 |
| `pestEnv` | Environment & Drift | 3 and 7 | 5 |
| `pestApply` | Equipment, Calibration & Application | 6 and 7 | 5 |

The counts are for the full practice exam. The practice bank has 200 questions: 134 in the state file,
58 of them on Florida rules, and 66 chosen from the national bank by ID
(`data/universal/pesticide-fl.json`). Training set 1, the free set, holds the Florida and federal law
questions in two named parts. The dashboard has nine steps: five training steps, three short tests and
the full exam.

## Law in force

- [Chapter 487, Florida Statutes](https://www.flsenate.gov/Laws/Statutes/2026/Chapter487/All), 2026 text, read January 2, 2027.
- Florida Administrative Code rules 5E-9.019, 5E-9.026, 5E-9.029, 5E-9.032, 5E-9.034 and 5E-2.033. The state's
  rule site, flrules.org, posts the text only as Word files, which the source checker cannot read. The
  questions cite the copies at law.cornell.edu. On January 2, 2027 each copy was compared with the
  official Word file and the wording matched.
- No question uses a proposed rule or a fee.

## Question sources

The editable file `tools/pesticide/states/fl.json` takes some questions from
`tools/pesticide/national.json` by `nationalId` and holds the rest itself. The
[first source list](../../tools/pesticide/states/pesticide-fl/sources.md) backs the questions kept from the
first draft. The [second list](../../tools/pesticide/states/pesticide-fl/round2/sources.md) backs the ones
added or replaced on 2027-01-02. Rebuild with `python3 -I tools/statefamily/build.py pesticide`.

## Not modelled

- Category exams and structural pest control licenses under chapter 482.
- Fees.
