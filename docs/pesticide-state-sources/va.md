# Virginia pesticide applicator commercial core exam (accessed 2026-12-22)

This is the Virginia row of `pesticide`. It covers the Commercial Core examination that
comes before one or more category exams. The Registered Technician exam is separate and is
not modelled.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Department of Agriculture and Consumer Services (VDACS), Office of Pesticide Services | https://www.vdacs.virginia.gov/pesticide-commercial-applicator.shtml |
| Exam name | Commercial Core Examination | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Content | "general principles of pesticide safety, and knowledge of appropriate federal and state laws and regulations" | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Order | Pass the core first, then one or more category exams; category 5B candidates take only the category exam | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Where | Touch-screen computer at a DMV customer service center, written exam by appointment with VDACS, or remote through Everblue | https://www.vdacs.virginia.gov/pesticide-commercial-applicator.shtml |
| Fee | $25, plus Everblue's own fee for remote testing | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Questions | Not stated on the VDACS page or packet | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Time | Not stated on the VDACS page or packet | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |
| Passing score | Not stated on the VDACS page or packet | https://www.vdacs.virginia.gov/pdf/commercialpacket.pdf |

The practice form has 100 questions and a 70% practice target. Both are Tigertest's choice,
not VDACS figures.

## Exam outline

2VAC5-685-90 B (https://law.lis.virginia.gov/admincode/title2/agency5/chapter685/section90/)
lists seven areas with no weights. The counts are Tigertest's spread. State law shares area
1 with federal law, and no percentage is published.

| Area | Topic | Practice items |
|---|---|---:|
| 1 | Federal and Virginia pesticide laws and regulations | 29 |
| 2 | Understanding and interpreting labels | 11 |
| 3 | Handling accidents and incidents | 9 |
| 4 | Storing, mixing, loading, transporting, handling, applying and disposing | 17 |
| 5 | Safety and health, including protective equipment | 13 |
| 6 | Adverse effects under climatic or environmental conditions | 11 |
| 7 | Recognizing common pests and general pest biology | 10 |

## Rules in force

The questions use the text in force on 2026-12-22: 2VAC5-670 (products, containers and
equipment), 2VAC5-675 (fees and expiry dates), 2VAC5-680 (pesticide businesses), 2VAC5-685
(applicator certification) and Code of Virginia Title 3.2, chapter 39. No question rests on
a proposed rule, and none depends on a change due on January 1, 2027.

## Sources and state mapping

The [item references](../../tools/pesticide/states/pesticide-va/sources.md) give the source
of each question. Of 100 practice questions, 18 use national questions with Virginia
overrides and 82 are new. The [editable rows](../../tools/pesticide/states/va.json) identify
the source of each inherited item. Rebuild with `python3 -I tools/statefamily/build.py
pesticide`.

## Questions added from the national bank

`data/universal/pesticide-va.json` lists 100 questions of `data/pesticide-applicator-questions.json` by ID, which brings the practice bank to 200. The full-length practice exam keeps its 100 questions: the added ones (ids `PESTVA-X...`) are in the training sets and in the three short tests, which split all 200. They cover all nine shared topics. The file also names the 100 national questions left out and why (11 already adapted here, 4 that repeat a Virginia question or miss its rules, 3 of the easiest, 19 not read for this state, 7 read for this state and judged not to fit, 6 too close to another question in the list, 9 dropped to reach exactly 200, 41 older ones passed over for newer ones). The independent state-fit review of the list is recorded in its `review` field; while that is null the list is unreviewed.
