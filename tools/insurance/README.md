# US life & health insurance question sources

Build the national bank and every state bank with
`python3 -I tools/statefamily/build.py insurance`. Check reproducibility with
`python3 -I tools/statefamily/build.py insurance --check` (the test suite runs it).

`national.json` is the editable national bank (`data/life-health-questions.json`). Each
`states/<st>.json` builds `data/life-health-<st>-questions.json`, one row per question in
bank order: either an independent `item` (a state-law question), or a `nationalId`
plus jurisdiction-specific `overrides`. An optional `optionMap` maps a state option
field to a national option field when the state answer order differs. Overrides apply
after that mapping. Never change answer letters or question IDs during a wording pass:
saved answers refer to them.

Edit these source files, then rebuild the JSON in `data/`. A national edit reaches
every state that reuses the question, unless the state overrides that field.

The state sources were recovered from the shipped banks on 2026-12-12, as real estate
did on 2026-11-28. Before the PR, the builder reproduced the national bank and all 13
state banks byte for byte. Rows whose wording differs from the national question
(state-law rewording, and a few rows where a later national edit did not reach the
state) are stored as explicit overrides, so no question changed.

Official sources and the first national picks and exclusions for each state stay in
`docs/insurance-state-sources/lh-<st>.md` and `lh-<st>-national.json`. The
`.md` files feed the landing facts (`tools/build_state_exam_facts.py`). The
`-national.json` files record the first build only: the current picks are the
`nationalId` rows in `states/<st>.json`. A new state takes its ID block from
`lib/stateIdBands.ts`.
