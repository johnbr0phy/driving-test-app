# Louisiana title insurance producer exam (accessed 2027-01-02)

State version `titleagent-la` of `titleagent`. The form follows the PSI Series 111 outline, which gives one exam with one passing score. Louisiana is a civil law state, so most questions rest on its own statutes and codes and use its terms (servitude, usufruct, privilege, prescription). Three shorter tests divide the 200 questions of the bank among them. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Louisiana Department of Insurance | https://test-takers.psiexams.com/api/content/bulletin/4088 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/4088 |
| Exam | Louisiana Examination for Title Insurance, Series 111 | https://proctor2.psionline.com/media/programs/lains/Title%20111.pdf |
| Bulletin | Candidate Information Bulletin, updated January 1, 2025 | https://test-takers.psiexams.com/api/content/bulletin/4088 |
| Questions | 50, plus 5 to 10 unscored items | https://test-takers.psiexams.com/api/content/bulletin/4088 |
| Time | 60 minutes | https://proctor2.psionline.com/media/programs/lains/Title%20111.pdf |
| Passing score | 70% | https://proctor2.psionline.com/media/programs/lains/Title%20111.pdf |
| Prelicensing study | None required | https://test-takers.psiexams.com/api/content/bulletin/4088 |
| Remote testing | Ended July 8, 2024 | https://test-takers.psiexams.com/api/content/bulletin/4088 |

No notice of a new vendor or outline was seen on January 2, 2027.

## Scored blueprint

PSI content outline, Series 111, effective March 1, 2015. Real property (12.5) and clearing title (13.5) are rounded to 12 and 14. Tigertest splits the title insurance area in two for study.

| Category | Outline area | Official share | Full-length exam | Whole bank |
|---|---|---:|---:|---:|
| `laTitleReg` | Insurance Regulation | 12% | 6 | 24 |
| `laTitleGeneral` | General Insurance Concepts | 12% | 6 | 24 |
| `laTitleProperty` | Real Property, with escrow and recording | 25% | 12 | 48 |
| `laTitleLaw` | Title Insurance: Louisiana laws | 24% with the next row | 5 | 20 |
| `laTitlePolicy` | Title Insurance: principles, forms and searching | 24% with the row above | 7 | 28 |
| `laTitleClear` | Title Exceptions and Procedures for Clearing Title | 27% | 14 | 56 |

## Law in force

- Louisiana Revised Statutes, Civil Code, Code of Civil Procedure and Constitution, read on the Legislature's site. Each section or article has its own page, which is cited.
- The outline dates from 2015, so every section it names was read in its current text. Tax sales were replaced by tax lien auctions on January 1, 2026 (Acts 2024, No. 774 and Acts 2025, No. 411), and only the new law is tested.
- All cited sections were looked up in the Legislature's indexes of sections changed in 2025 and 2026. Changed in 2026 and used in their new wording: R.S. 22:1554, 22:1924, 22:1964 and 47:2266.1, and Code of Civil Procedure article 3421.
- None of the acts that took effect on January 1, 2027 amends a cited section.
- A title insurer reports a new agency contract within five days (R.S. 22:527). The fifteen days of R.S. 22:1558 is the rule for other insurers.
- Recheck the tax lien sections each year: they were amended in 2024, 2025 and 2026.

## Question sources

The editable file `tools/titleagent/states/la.json` holds the 200 questions. The first 50 (ids below 100) are the full-length exam, and the other 150 (ids from 101) were written in January 2027 in the same proportions. 9 of the 200 adapt national questions and 165 rest on Louisiana law. A national question is reused only when it is true in Louisiana.

The [source list](../../tools/titleagent/states/titleagent-la/sources.md) names the source and place of every question, checked 2027-01-02. Rebuild with `python3 -I tools/statefamily/build.py titleagent`.

## Not modelled

- The unscored items.
- Outline topics with no question: partnerships and trusts, privacy of consumer financial information, water rights and bankruptcy.
- Leasehold policies and the individual ALTA endorsements.
