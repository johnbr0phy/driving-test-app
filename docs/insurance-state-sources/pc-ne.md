# Nebraska Property and Casualty producer exam sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Property and Casualty Producer (13-04) | [Nebraska producer outline](https://proctor2.psionline.com/media/programs/NEINS/1304%202025.pdf) |
| Vendor | PSI | [Nebraska Department of Insurance](https://doi.nebraska.gov/insurers/nebraska-insurance-licensing-exams) |
| Questions | 150 scored and 5 unscored | [PSI Series 13-04](https://proctor2.psionline.com/media/programs/NEINS/1304%202025.pdf) |
| Time | 150 minutes | [PSI Series 13-04](https://proctor2.psionline.com/media/programs/NEINS/1304%202025.pdf) |
| Pass mark | 70% (105 of 150 scored questions) | [Candidate Information Bulletin, page 2](https://doi.nebraska.gov/sites/default/files/doc/CandidateInfoBulletin.pdf) |

## Practice form

The Nebraska Department of Insurance links to the [PSI outline index](https://doi.nebraska.gov/sites/default/files/doc/NEInsCO2.pdf). We used the producer outline for Series 13-04. The consultant exam has a different outline.

Each of the 150 practice questions corresponds to one scored place. The three shorter tests split this same bank into groups of 50. Tigertest omits the five experimental items. PSI publishes topic percentages for a single combined exam, with state rules across topics. It does not specify a separate state quota. The counts below are practice allocations. The first three of six half-question ties round up (topics 1, 4 and 5). The other three round down (topics 6, 8 and 9).

| PSI topic | Weight | Questions | Tigertest category |
|---|---:|---:|---|
| 1. Insurance regulation | 15% | 23 | `pcGeneral` |
| 2. General insurance | 10% | 15 | `pcGeneral` |
| 3. Property and casualty basics | 14% | 21 | `pcPolicy` |
| 4. Dwelling policy | 7% | 11 | `pcHomeowners` |
| 5. Homeowners policy | 11% | 17 | `pcHomeowners` |
| 6. Auto insurance | 13% | 19 | `pcAuto` |
| 7. Commercial package policy | 10% | 15 | `pcCommercial` |
| 8. Businessowners policy | 7% | 10 | `pcCommercial` |
| 9. Workers compensation | 7% | 10 | `pcLiability` |
| 10. Other coverages and options | 6% | 9 | `pcOther` |

## Selection and local rules

The bank covers 91 general or federal topics and 59 items grounded in Nebraska statutes. Of 78 items adapted from Tigertest's national bank, 15 apply Nebraska law. The remaining 72 items were written for this form. National IDs in the source table preserve the link to the original task. Each override applies only in Nebraska.

We checked the Nebraska auto requirements against the Motor Vehicle Safety Responsibility Act and the Uninsured and Underinsured Motorist Insurance Coverage Act. Workers' compensation benefits, waiting periods and exceptions come from the Nebraska Workers' Compensation Act. Insurance contracts can differ. Scenarios that turn on optional terms or limits state those assumptions. The practice form does not model every endorsement or insurer filing.

## Rebuild

Edit `tools/pnc/states/ne.json` and run `python3 -I tools/statefamily/build.py pnc`. The item-level references are in [sources.md](../../tools/pnc/states/pnc-ne/sources.md).
