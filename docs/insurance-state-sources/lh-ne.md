# Nebraska Life and Health producer exam sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Life, Accident and Health or Sickness Producer (13-03) | [Nebraska producer outline](https://proctor2.psionline.com/media/programs/NEINS/1303%202025.pdf) |
| Vendor | PSI | [Nebraska Department of Insurance](https://doi.nebraska.gov/insurers/nebraska-insurance-licensing-exams) |
| Questions | 150 scored and 5 unscored | [PSI Series 13-03](https://proctor2.psionline.com/media/programs/NEINS/1303%202025.pdf) |
| Time | 150 minutes | [PSI Series 13-03](https://proctor2.psionline.com/media/programs/NEINS/1303%202025.pdf) |
| Pass mark | 70% (105 of 150 scored questions) | [Candidate Information Bulletin, page 2](https://doi.nebraska.gov/sites/default/files/doc/CandidateInfoBulletin.pdf) |

## Practice form

The Nebraska Department of Insurance links to the [PSI outline index](https://doi.nebraska.gov/sites/default/files/doc/NEInsCO2.pdf). We used the producer outline for Series 13-03. The consultant exam has a different outline.

Each of the 150 practice questions corresponds to one scored place. The three shorter tests split this same bank into groups of 50. Tigertest omits the five experimental items. PSI publishes topic percentages for a single combined exam, with state rules across topics. It does not specify a separate state quota. The counts below are practice allocations. The first three of six half-question ties round up (topics 1, 4 and 5). The other three round down (topics 8, 11 and 15).

| PSI topic | Weight | Questions | Tigertest category |
|---|---:|---:|---|
| 1. Insurance regulation | 15% | 23 | `insuranceRegulation` |
| 2. General insurance | 10% | 15 | `generalInsurance` |
| 3. Life insurance basics | 8% | 12 | `lifeBasics` |
| 4. Life insurance policies | 9% | 14 | `lifePolicyTypes` |
| 5. Life provisions, options and riders | 9% | 14 | `lifeProvisions` |
| 6. Annuities | 6% | 9 | `annuitiesRetirement` |
| 7. Federal taxation of life and annuities | 4% | 6 | `annuitiesRetirement` |
| 8. Customer relations and privacy | 1% | 1 | `insuranceRegulation` |
| 9. Sickness and accident risk and underwriting | 8% | 12 | `healthBasics` |
| 10. Individual accident and sickness provisions | 6% | 9 | `healthProvisions` |
| 11. Disability | 3% | 4 | `healthPolicyTypes` |
| 12. Medical plans | 6% | 9 | `healthPolicyTypes` |
| 13. Group plans | 6% | 9 | `healthProvisions` |
| 14. Dental | 2% | 3 | `healthPolicyTypes` |
| 15. Senior citizens and special needs | 5% | 7 | `healthPolicyTypes` |
| 16. Federal tax on health coverage | 2% | 3 | `healthBasics` |

## Selection and local rules

The bank covers 85 general or federal topics and 65 items grounded in Nebraska statutes. Of 78 items adapted from Tigertest's national bank, 28 apply Nebraska law. The remaining 72 items were written for this form. National IDs below preserve the link to the original task. Each override applies only in Nebraska.

Nebraska's 2026 lapse notice applies to covered policies issued or delivered on or after January 1, 2026. The standard individual health reinstatement clause uses more than ten days for new sickness. Health claims actions use distinct dates for filing proof and the date proof is due. The group life conversion election can be extended for late notice. The form distinguishes Nebraska continuation from federal COBRA and avoids generalizing Marketplace rules to long-term care. It omits annual tax limits, insurer-specific rates and product illustrations that assume a guaranteed return.

## Rebuild

Edit `tools/insurance/states/ne.json` and run `python3 -I tools/statefamily/build.py insurance`. The item-level references are in [sources.md](../../tools/insurance/states/insurance-ne/sources.md).
