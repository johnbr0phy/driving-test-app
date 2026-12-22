# US Coast Guard Rules of the Road: where this build stands

Unfinished, stopped on 2026-12-22 because builds were paused, not because of a fault. Not wired, no evidence record, no difficulty record. Do not integrate.

The built bank is not committed. `python3 -I tools/fastbuild/build_bank.py tools/next100/uscgrules` makes it again from the question files.

## Done

- Research and fact sheet: 172 facts drafted, fact gate passed after cuts.
- 200 questions written (general 36, situations 40, lights 44, special 36, signals 44). `check_bank.py --require-facts` prints ALL PASS.
- Options-only gate passed at 106 of 200 (53%).
- Blind read of all 200: 100% agreement with the keys.
- Novice read of all 200, two fix rounds (23 questions, then 3), last re-read clean.

## Remains

1. The subject read of all 200 questions against their sources, and any fixes it needs.
2. The evidence and difficulty records, then strict verification. The readers' answer files were private scratch files and are not kept, so the difficulty record needs fresh options-only and novice reads (run the workflow with this id in `prebuilt`).
3. Wiring.

## Watch

- The 50 questions and 90 percent pass mark come from an archived June 2011 National Maritime Center guide. The current page refused fetches, so the question count is not confirmed for today.
- Category weights are Tigertest's estimate: 46 CFR 11.910 lists topics without weights.

## Backlog entry

Not committed to `tools/queue/backlog.json`. Add this first; the duplicate check and the builder read it.

```json
{
  "id": "uscgrules",
  "name": "US Coast Guard Rules of the Road exam",
  "owner": "US Coast Guard National Maritime Center",
  "region": "US",
  "engine": "v1",
  "siblings": [
    "uscgoupv",
    "uscgab"
  ],
  "sells": 1.0,
  "search": [
    "coast guard rules of the road test",
    "colregs practice test"
  ],
  "notDuplicate": "OUPV and Able Seaman mix a few navigation rules questions into a whole licence exam. This is the separate Rules of the Road module every deck officer sits (90 percent to pass), on International and Inland rules in depth.",
  "note": "Sources: 33 CFR part 83 (Inland Rules) and its annexes in parts 84 to 88, the International Regulations (COLREGS 72) from a public official text, and 46 CFR 11.910 and part 10/11 for the exam subject list and pass mark, on www.govinfo.gov where possible (dco.uscg.mil refused fetches in earlier builds). Use text-only situations: no images. State in every stem which rules apply (International, Inland or both). Do not repeat or paraphrase questions of data/uscg-oupv-questions.json or data/uscg-able-seaman-questions.json. Never open or copy an NMC sample exam or released question."
}
```
