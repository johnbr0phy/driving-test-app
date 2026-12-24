# Minnesota nail technician written exams (accessed 2026-12-22)

State version `nailtech-mn` of `nailtech`. The Minnesota Board of Cosmetology uses PSI. A nail technician passes three written exams: General Theory, State and Written Practical. They can be taken together as a combo exam or one at a time. Practice has one item per scored question of all three, 135 in all, and omits the 20 unscored items. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Minnesota Board of Cosmetology. Its site returns a bot check to scripts, so PSI and the Revisor of Statutes are cited | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Vendor | PSI | https://test-takers.psiexams.com/mncos |
| Bulletin | PSI Minnesota cosmetology bulletin, effective 12/15/2026 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Combo exam | 135 scored and 20 unscored questions, 4 hours, $85 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| General Theory | 60 scored and 10 unscored questions, 1.5 hours, $33 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| State | 30 scored and 5 unscored questions, 1 hour, $24 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Written Practical | 45 scored and 5 unscored questions, 1.5 hours, $28 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Passing | 75% on each | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Languages | English, Spanish and Vietnamese | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Statute | Minnesota Statutes 2026, chapter 155A | https://www.revisor.mn.gov/statutes/cite/155A/full |
| Rules | Minnesota Rules, chapter 2105 | https://www.revisor.mn.gov/rules/2105/full |

## Scored blueprint

### General Theory (90 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnNailSafety` | Safety and Infection Control | 21 |
| `mnNailClient` | Client Consultation | 3 |
| `mnNailStructure` | Nail, Hand and Foot Anatomy | 9 |
| `mnNailCare` | Manicures and Pedicures | 15 |
| `mnNailArtificial` | Artificial Nails | 12 |
| | Total | 60 |

### State Exam (60 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnNailGeneral` | Minnesota Board and Scope | 4 |
| `mnNailLicensing` | Minnesota Licensing | 8 |
| `mnNailPractice` | Minnesota Salon Practice | 14 |
| `mnNailEnforcement` | Minnesota Enforcement | 4 |
| | Total | 30 |

### Written Practical (90 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnpNailSafety` | Practical: Safety | 13 |
| `mnpNailAnalysis` | Practical: Nail Analysis | 7 |
| `mnpNailCare` | Practical: Manicure and Pedicure | 13 |
| `mnpNailEnhance` | Practical: Nail Enhancements | 12 |
| | Total | 45 |

The General Theory outline gives percentages: 35, 5, 15, 25 and 20. The Written Practical outline gives 29, 15, 29 and 27, which on 45 questions round to 13, 7, 13 and 12. The State outline gives 15, 25, 45 and 15. On 30 questions that is 4.5, 7.5, 13.5 and 4.5. We use 4, 8, 14 and 4, giving the extra items to the two largest topics. The bulletin prints percentages only, so these counts are the rounded shares.

## Question sources

The editable file `tools/nailtech/states/mn.json` maps 6 items to `tools/nailtech/national.json` by `nationalId` and holds 129 questions written for this form. The 6 reused items are reworded on the same sourced subject, with harder wrong answers. 40 questions cite chapter 155A or chapter 2105. The commercial textbooks the bulletin lists were not used.

Section 155A.275 was repealed by 2026 c 119 art 4 s 38, so no question asks about special events permits. The rule for them, Minn. R. 2105.0410, subp. 2, is still printed but is not used. The statute and the rules give different retention periods for continuing education records, so no question asks for one.

## Not modelled

The unscored questions, and the separate time limits and separate scores of the three exams.

The [source list](../../tools/nailtech/states/nailtech-mn/sources.md) links every document and the [editable rows](../../tools/nailtech/states/mn.json) hold the questions. Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Questions added from other state banks

`data/universal/nailtech-mn.json` lists 65 general questions of 30 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 135 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILMN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
