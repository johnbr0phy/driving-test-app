- **Life & Health Insurance** (producer exam general portion, `/life-health-insurance/*`, landing `/life-health-insurance-practice-test`): `data/life-health-questions.json`, built with the state banks from `tools/insurance/` by `python3 -I tools/statefamily/build.py insurance` (edit `tools/insurance/national.json` or `tools/insurance/states/<st>.json`, never the built JSON) (200 questions across 9 areas: regulation 16, general 20, life basics 20, life types 24, life provisions 32, annuities/tax 20, health basics 20, health provisions 20, health types 28), test IDs 2001-2004, sets 2001-2005 (by topic), state `LIFEHEALTH`, 70% pass. 4/5/5/6/8/5/5/5/7 per test. General portion only, never state rules.

State versions use three mixed practice tests followed by the original full-length exam. The short tests divide the reviewed state bank and include general and state-law questions in each. See [state practice tests](../claude/v1-engine.md).

## Combined producer papers

- [Nebraska 13-03](../insurance-state-sources/lh-ne.md) has 150 scored items in 150 minutes. The passing score is 105. PSI integrates state law by subject. The practice mix rounds those percentages to whole questions.
- [Maine 12-ME-01](../insurance-state-sources/lh-me.md) has 100 general questions and 36 state questions in 210 minutes. Pearson VUE reports a scaled passing score of 70. The 70% practice target does not convert a raw score to a scaled result.

Both forms omit unscored items. Edit the state source files under `tools/insurance/states/` and rebuild with `python3 -I tools/statefamily/build.py insurance`.

## Separate producer exams

- `insurance-ky` (block 35900) uses the [Kentucky outline](../insurance-state-sources/lh-ky.md). The Kentucky Department of Insurance publishes separate Life and Health outlines. Life has 47 general and 3 Kentucky questions. Health has 46 general and 4 Kentucky questions. Each practice paper uses the published unit counts. The official schedule gives a time limit for consultants only. These agent practice papers have no timer. A combined practice result cannot establish a pass on either exam.
