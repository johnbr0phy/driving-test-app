# State versions paused on 2026-12-22

The builder model reached its usage limit. These states are written and reviewed, but not finished, so none is wired. Unpack an archive with `tar -xJf <family>.tar.xz`. Each state folder holds state.json (tools/<family>/states/), exam.txt (docs/<family>-state-sources/<st>.md), sources.txt (its sources.md), row.json (its lib/stateVariantSpecs.json row), evidence.json, the evidence ledger and reader packet, and every reader's answers by round (reads/rN). core.json and national-sources.txt hold the sourced shared questions.

| Family | State | What is left |
|---|---|---|
| cosmetology | va | Replace COSMOVA-SKN-005, re-read, fresh source read, records |
| cosmetology | oh | Settle COSMOOH-HAR-013, replace COSMOOH-TLS-005 and COSMOOH-HAR-008, re-read, fresh source read, records |
| cosmetology | co | Replace COSMOCO-CONAIL-003, re-read, fresh source read, records |
| cosmetology | mi | Replace COSMOMI-MISAFE-008, re-read, fresh source read, records |
| nailtech | md | Fresh source read, records |
| nailtech | va, oh | First source read, records |
| nailtech | co | Settle the 9 questions of the first source read, re-read, records |
| nailtech | mi | Replace NAILMI-MICON-003, re-read, fresh source read, records |
| esthetician | md | Replace ESTHMD-MDSKIN-007 and ESTHMD-MDREMO-002, re-read, fresh source read, records |
| esthetician | va, mi | First source read, records |
| esthetician | oh | Source ledger, first source read, records |
| esthetician | co | Settle the 2 questions of the first source read, re-read, records |

Each state then needs wiring and the checks in `scripts/automerge-checks.sh`. The workflow is `.claude/workflows/state-family-versions.js`. An agent stopped by the limit may have left a half-made edit, so rebuild each bank and compare it with the last round's reads before going on.
