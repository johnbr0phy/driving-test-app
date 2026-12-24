# Washington Real Estate Managing Broker exam (accessed 2026-12-22)

This is the Washington row of `realestatebroker`. In Washington a broker license is the
entry license, so the broker-level exam is the managing broker exam. The form follows
the topic counts of the PSI candidate bulletin for its national and Washington parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Washington State Department of Licensing, with the Real Estate Commission | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Exam name | Washington managing broker exam, national and state parts | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Questions | 134 scored: 90 national (100 points) and 44 Washington (48 points) | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Two-point questions | Some questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Time | 240 minutes: 150 national and 90 Washington | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Passing score | Scaled score of 75 on each part, and on both aspects of the national part; a passed part stays valid for six months | https://app.leg.wa.gov/WAC/default.aspx?cite=308-124A&full=true&pdf=true |
| Fee | $210 | https://test-takers.psiexams.com/api/content/bulletin/4658 |
| Experience | Three years as a full-time broker within the last five, or approved related experience | https://app.leg.wa.gov/RCW/default.aspx?cite=18.85&full=true&pdf=true |
| Education | 90 hours: brokerage management, business management and advanced law | https://app.leg.wa.gov/RCW/default.aspx?cite=18.85&full=true&pdf=true |
| Licensed elsewhere | Qualified licensees of another jurisdiction take only the Washington part | https://app.leg.wa.gov/WAC/default.aspx?cite=308-124A&full=true&pdf=true |

## Exam outline

Bulletin dated 3/28/2024. The three short tests divide up the full form. Two-point
questions are not modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 9 |
| National | Land use controls and regulations | 5 |
| National | Valuation and market analysis | 7 |
| National | Financing | 8 |
| National | Contracts | 17 |
| National | General principles of agency | 12 |
| National | Property disclosures | 6 |
| National | Leasing and property management | 5 |
| National | Transfer of title | 5 |
| National | Practice of real estate | 11 |
| National | Real estate calculations | 5 |
| Washington | General rules | 6 |
| Washington | Licensing | 9 |
| Washington | Regulation of licensee activity | 18 |
| Washington | Agency relationships | 7 |
| Washington | Scenarios: property management, supervision and two topics from the statutes and rules | 4 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-wa/sources.md) give the
source of each question. Of 134 practice questions, 26 use national questions with
Washington overrides and 108 are new. The [editable
rows](../../tools/realestatebroker/states/wa.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-wa.json` lists 66 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 134 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRWA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
