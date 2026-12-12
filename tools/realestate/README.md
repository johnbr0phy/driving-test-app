# US real-estate question sources

Build all 21 banks with `python3 -I tools/realestate/build.py`. Check reproducibility with
`python3 -I tools/realestate/build.py --check`.

`national.json` is the editable national bank. Each `states/<code>.json` entry is either
an independent `item`, or a `nationalId` plus jurisdiction-specific `overrides`.
An optional `optionMap` maps a state option field to a national option field when the
existing state answer order differs. Overrides apply after that mapping. Never change
answer letters or question IDs during a wording pass: saved answers refer to them.

Edit these source files, then rebuild the JSON in `data/`. The older CA/NJ handoff importer
and `tools/re_state_patches.json` describe the original import, not the current sources.
The importer now redirects to this builder so it cannot restore superseded wording.

The sources were migrated from the shipped banks on 2026-11-28. Before any wording edits,
the builder reproduced all 21 generated files byte for byte. The subsequent pass retained
bank sizes, row order, categories, question IDs, source IDs and answer positions. Shared
national wording propagates to state variants unless an explicit state override is needed.

See [sources](sources.md) for official references and dated wording-review notes. Existing
state topic/outline maps remain in `docs/re-state-sources/`. The `*-state-items.json` copies that
used to sit there were removed in Dec 2026: the items live only in `states/<code>.json`. A new
state takes its ID block from `lib/stateIdBands.ts`.
