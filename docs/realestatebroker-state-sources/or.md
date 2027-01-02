# Oregon Principal Broker exam (accessed 2027-01-02)

This is the Oregon row of `realestatebroker`. The form follows the topic weights and
counts of the PSI candidate bulletin for the national and Oregon sections of the
principal broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Oregon Real Estate Agency | https://www.oregon.gov/rea/licensing/get-license/pages/principal-broker.aspx |
| Exam name | Oregon principal broker license exam, national and state sections | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| License level | Principal broker, the license above Oregon's entry license, which is called real estate broker | https://www.oregon.gov/rea/licensing/get-license/pages/principal-broker.aspx |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Questions | 125 scored: 75 national (80 points) and 50 Oregon (50 points) | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Time | 240 minutes: 150 national and 90 Oregon | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Passing score | 75% on each section: 60 of 80 national points and 38 of 50 Oregon | https://test-takers.psiexams.com/api/content/bulletin/3376 |
| Experience and course | Three years of active licensed experience and the 40-hour Brokerage Administration and Sales Supervision course | https://www.oregon.gov/rea/licensing/get-license/pages/principal-broker.aspx |
| Score validity | Exam scores are good for one year | https://www.oregon.gov/rea/licensing/get-license/pages/principal-broker.aspx |

## Exam outline

Bulletin updated 1/1/2026. The three short tests divide up the full form. Two-point
questions are not modelled: every practice question counts once. The bulletin gives
national weights in percent, so the national counts are those weights on 75 questions.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 8 |
| National | Land use controls | 4 |
| National | Valuation | 6 |
| National | Financing | 7 |
| National | Contracts | 14 |
| National | Agency | 10 |
| National | Property disclosures | 5 |
| National | Property management | 4 |
| National | Transfer of title | 4 |
| National | Practice of real estate | 9 |
| National | Real estate calculations | 4 |
| Oregon | License law and disciplinary measures | 7 |
| Oregon | Handling of clients' funds | 5 |
| Oregon | Agency law and rules | 5 |
| Oregon | Regulation of broker activities | 8 |
| Oregon | Document handling and recordkeeping | 4 |
| Oregon | Property management | 6 |
| Oregon | Oregon real estate related statutes | 15 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-or/sources.md) give the
source of each question. Of the 125 questions on the full exam, 16 use national questions
with Oregon overrides and 109 are new. The practice bank adds 30 more Oregon law questions
and 45 general questions of sibling state banks. The [editable
rows](../../tools/realestatebroker/states/or.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

The Oregon Secretary of State's rules database refuses automated readers. Rules are cited
to the signed permanent order on the Real Estate Agency's own site instead. Recheck the
bulletin and Oregon law after the 2027 legislative session.
