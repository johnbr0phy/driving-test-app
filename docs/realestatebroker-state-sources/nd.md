# North Dakota Real Estate Broker exam (accessed 2026-12-22)

This is the North Dakota row of `realestatebroker`. The form follows the outlines in the
PSI candidate bulletin for the national and state portions of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | North Dakota Real Estate Commission | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Exam name | Real Estate Broker Examination: national and state portions | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Test company | PSI Services LLC | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Questions | 130 scored: 90 national (100 points) and 40 state (40 points) | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Time | 240 minutes: 150 national and 90 state | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Passing score | 75 of 100 national points and 30 of 40 state points | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Failed portion | Retake only the failed portion | https://test-takers.psiexams.com/api/content/bulletin/4662 |
| Fee | $134 for one or both portions | https://test-takers.psiexams.com/api/content/bulletin/4662 |

Both pass marks work out to 75%. The state outline also names a broker associate
license. This row covers the broker exam.

## Exam outline

Bulletin dated 10/1/2025, still served on 2026-12-22. The three short tests divide up
the full form. Two-point scenario questions are not modelled: every practice question
counts once.

| Outline area | Topic | Official weight | Items |
|---|---|---:|---:|
| National | Property ownership | 10% | 9 |
| National | Land use controls | 5% | 5 |
| National | Valuation | 8% | 7 |
| National | Financing | 9% | 8 |
| National | Contracts | 19% | 17 |
| National | Agency | 13% | 12 |
| National | Property disclosures | 7% | 6 |
| National | Property management | 5% | 5 |
| National | Transfer of title | 6% | 5 |
| National | Practice of real estate | 12% | 11 |
| National | Real estate calculations | 6% | 5 |
| North Dakota | Duties and powers of the Commission | none printed | 6 |
| North Dakota | Licensing requirements | none printed | 8 |
| North Dakota | Requirements governing licensees | none printed | 20 |
| North Dakota | Subdivided land, closing statements and recovery fund | none printed | 6 |

The national outline gives broker percentages of 90 questions, rounded here to whole
questions that add up to 90. The state outline lists topics but no question counts. The
split of its 40 questions (6, 8, 20 and 6) is ours, set by the number of subtopics in
each area. All four state topics marked broker only are covered.

No replacement bulletin for 2027 was found. Recheck the bulletin and the Commission site
(https://www.realestatend.org/) in 2027.

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-nd/sources.md) give the
source of each question. Of 130 practice questions, 26 use national questions with North
Dakota overrides and 104 are new. The [editable
rows](../../tools/realestatebroker/states/nd.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-nd.json` lists 70 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam: the added questions (IDs `REBRND-X...`) are in the training sets and in the three
short tests, which split all 200. Each one keeps the evidence and difficulty record of the bank it
comes from. The independent state-fit review of the list is recorded in its `review` field.

## Pending rule changes

The Commission held a hearing on July 9, 2026 on changes to N.D. Admin. Code Title 70
([notice](https://ndlegis.gov/sites/default/files/rule-changes/notices/rec070926notice.pdf),
[proposed text](https://ndlegis.gov/sites/default/files/rule-changes/changes/rec070926changes.pdf)).
They are in neither the October 2026 nor the January 2027 supplement, so the questions follow the
rules in force on January 2, 2027. If they are adopted, recheck `REBRND-LIC-003` (renewal dates) and
`REBRND-LIC-005` (education hours), whose figures would move to Commission policy, and the citations
of `REBRND-PRC-001`, `008`, `010`, `011`, `013` and `019`, whose answers stay the same.
