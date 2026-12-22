# Crop insurance adjuster (cropadjuster)

Unfinished. Stopped on 2026-12-22 because builds were halted to save credits. Not a failed review.

## Done
- Blueprint: Oklahoma Crop and Hail Adjuster outline (PSI), effective 8/1/2026: 35 scored questions, 60 minutes, 70 percent. Utah was not used: it moves from Prometric to PSI on January 4, 2027 and the new outline was not out.
- Fact sheet: 184 facts written, 157 kept after the fact gate. The format and quote checks pass.
- Sample: 40 questions in the `q_*.py` files. Three options-only readers and a checker read them; 1 of 40 gives the answer away (CROPADJ-HAP-006, to be rewritten).

## Remains
- 160 questions, then every gate from the options-only gate on: options, blind, novice and subject reads, evidence and difficulty records. No bank exists in `data/`.
- To continue: run `fast-build-tests` with the id in `ids`, `resume` and `factsReady`.

## Watch
- Most crop-hail facts rest on the 1987 standard industry crop-hail form printed in a Casualty Actuarial Society paper. Stems must say "standard industry crop-hail policy". Current insurers' forms differ.
- That PDF is a scan with mixed columns, so some quotes are broken.
- `lib/examSources.json` was not rebuilt for this folder. Run `python3 -I tools/build_exam_sources.py` when merging.
