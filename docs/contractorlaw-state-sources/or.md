# Oregon Construction Contractors exam (accessed 2027-01-02)

This is the Oregon row of `contractorlaw`. The form follows the scored topic counts of the PSI
bulletin.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Oregon Construction Contractors Board (CCB) | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Exam name | Oregon Construction Contractors examination | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Questions | 80 scored, plus 5 to 8 unscored | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Time | 180 minutes, plus 20 minutes for the unscored questions | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Passing score | 70% (56 of 80) | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Open book | Yes. Candidates bring their own approved reference | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Fee | $60 for first-time and repeat takers | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Retakes | Unlimited | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Score validity | Apply for the license within two years of passing | https://test-takers.psiexams.com/api/content/bulletin/4132 |
| Training first | 16 hours of pre-license training | https://www.oregon.gov/ccb/Pages/CCB%20License.aspx |

Candidates who passed the NASCLA commercial general building exam skip the training but still take
this exam.

## Exam outline

Bulletin effective 8/5/2025. No notice of a replacement exam was seen on 2027-01-02. The three
short tests divide up the full form.

| Topic | Questions |
|---|---:|
| Oregon: Contractor Laws & Regulations | 18 |
| Choosing Your Business Structure | 4 |
| Hiring & Managing Employees | 7 |
| Working with Subcontractors | 2 |
| Contracts | 9 |
| Oregon: Lien Law | 5 |
| Bidding & Estimating | 6 |
| Scheduling & Project Management | 5 |
| Oregon: Building Codes | 4 |
| Jobsite Safety | 4 |
| Environmental Factors | 4 |
| Building Exterior Shell | 4 |
| Financial Management | 4 |
| Tax Basics | 4 |
| Total | 80 |

The bulletin publishes no split between state law and general topics. The subjects named for Oregon
(laws and regulations, lien law, building codes) hold 27 of the 80 questions and make up set 1.

## Sources and state mapping

The practice bank holds 200 questions. The first 80 are the full-length exam: 10 adapted national questions and 70 written for Oregon ([first source list](../../tools/contractorlaw/states/contractorlaw-or/sources.md)). Another 65 on Oregon rules were added on January 2, 2027 ([second source list](../../tools/contractorlaw/states/contractorlaw-or/round2/sources.md)). The other 55 are general questions of other contractor banks, listed by ID in [`data/universal/contractorlaw-or.json`](../../data/universal/contractorlaw-or.json). The [editable rows](../../tools/contractorlaw/states/or.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Oregon sources: ORS chapters [701](https://www.oregonlegislature.gov/bills_laws/ors/ors701.html), [87](https://www.oregonlegislature.gov/bills_laws/ors/ors087.html), [279C](https://www.oregonlegislature.gov/bills_laws/ors/ors279C.html) and [656](https://www.oregonlegislature.gov/bills_laws/ors/ors656.html), the [2026 residential code, Chapter 1](https://www.oregon.gov/bcd/codes-stand/Documents/26orsc-ch01.pdf) and [DEQ permit 1200-C](https://www.oregon.gov/deq/wq/Documents/1200CPermit.pdf). Citations quote the Legislature's PDF of the 2023 edition, or the later session law, because the evidence tool cannot read the encoding of the current code pages. Each passage was compared with the 2025 edition.

## Recheck

- July 1, 2027: changes to ORS 701.005, 701.010, 701.035, 701.098 and 701.470 (chapter 78 of the 2025 laws) and the start of 701.460 (chapter 300). LAW-012 and LAW-016 have the same answer under both texts.
- April 1, 2027: the 2026 residential code chapters after Chapter 1 become mandatory.
- Acts of the 2027 legislative session, above all on chapters 87, 279C, 652, 656 and 701.
- Yearly figures: the statewide transit tax rate and the corporate activity tax thresholds.
- Any new PSI bulletin.
