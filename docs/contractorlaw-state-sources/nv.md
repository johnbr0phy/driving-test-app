# Nevada Contractor Business and Law (accessed 2027-01-02)

This is the Nevada row of `contractorlaw`. Nevada uses its own outline, delivered by PSI. Practice has one item per scored question. The three non-scored questions and the separate trade exams are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Nevada State Contractors Board | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Bulletin | Candidate information bulletin, updated 3/25/2026 | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Exam name | Contractor Management Survey (CMS) Examination, the business and law exam | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Questions | 60 scored, plus 3 non-scored | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Time | 120 minutes, plus 6 minutes for the non-scored items | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Passing score | 75% (45 correct) | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Materials | Open book | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Retakes | Two weeks between attempts. After a third failure the application is void | https://test-takers.psiexams.com/api/content/bulletin/297 |
| Who takes it | Applicants take the business and law (CMS) exam and a trade exam | https://www.nvcontractorsboard.com/licensing/license-examinations/ |

The bulletin and the board page show no notice of a replacement exam. No figure is published for the share of Nevada law.

## Exam outline

| Subject | Practice items |
|---|---|
| Licensing | 10 |
| Estimating and Bidding | 7 |
| Lien Law | 3 |
| Financial Management | 12 |
| Tax Laws | 5 |
| Labor Laws | 5 |
| Project Management | 3 |
| Contracts | 6 |
| Risk Management | 4 |
| Environmental and Safety | 5 |
| Non-scored items (omitted) | 0 of 3 |

Licensing and Lien Law are Nevada law. Practice also uses Nevada law for public bids, bidder preference, prevailing wage, retainage, payment, change orders, warranties, wages, state taxes, injury reports, bonds, safety cards and excavation notices. The outline does not say which of its other questions are state law.

## Sources and state mapping

The practice bank holds 200 questions. The first 60 are the full-length exam: 15 adapted national questions and 45 written for Nevada ([first source list](../../tools/contractorlaw/states/contractorlaw-nv/sources.md)). Another 62 on Nevada law were added on January 2, 2027 ([second source list](../../tools/contractorlaw/states/contractorlaw-nv/round2/sources.md)). The other 78 are general questions of other contractor banks, listed by ID in [`data/universal/contractorlaw-nv.json`](../../data/universal/contractorlaw-nv.json). The [editable rows](../../tools/contractorlaw/states/nv.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Nevada sources: NRS chapters [624](https://www.leg.state.nv.us/NRS/NRS-624.html), [108](https://www.leg.state.nv.us/NRS/NRS-108.html), [338](https://www.leg.state.nv.us/NRS/NRS-338.html) and [608](https://www.leg.state.nv.us/NRS/NRS-608.html), and [NAC 624](https://www.leg.state.nv.us/NAC/NAC-624.html). Citations quote the enrolled bills that printed the same text, because the evidence tool cannot read the encoding of the code pages.

## Recheck

- Acts of the 2027 legislative session, above all on chapters 108, 338, 608 and 624.
- The 2030 versions of the sections Assembly Bill 540 (2025) split, such as NRS 624.240, 624.250 and 624.283.
- New Board rules. R030-25 (restricted remodeling license) and R046-25 (licenses by endorsement) were approved in 2026 and are not tested. The Board raised its active renewal fee on January 1, 2027; no question asks a license fee.
- The business license fee, the commerce tax and modified business tax thresholds, and the Recovery Fund cap.
- Any new PSI bulletin.
