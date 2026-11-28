- **Real Estate** (salesperson national exam, `/real-estate/*`, landing `/real-estate-practice-test`): `data/real-estate-questions.json` (200 questions across the 8 Pearson VUE outline areas: property 28, ownership 24, valuation 28, contracts/agency 40, practice 24, disclosures 20, financing 16, math 20), test IDs 1901-1904, sets 1901-1904 (by topic), state `REALESTATE`, 70% pass. 7/6/7/10/6/5/4/5 per test. National portion only, never state law.

State versions use three mixed practice tests followed by the original full-length exam. The short tests divide the reviewed state bank and include general and state-law questions in each. See [state practice tests](../claude/v1-engine.md).

Editable sources for the national bank and all 20 state versions live in `tools/realestate/`.
Run `python3 -I tools/realestate/build.py` after edits; `--check` verifies all generated
banks. State entries inherit national wording with explicit state overrides and option
mapping for existing answer orders. The 2026-11-28 concision pass preserves IDs, categories,
counts and answer positions. Official references and review notes are in
`tools/realestate/sources.md`; original state source maps remain in `docs/re-state-sources/`.
