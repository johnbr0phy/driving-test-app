# Blind difficulty review

A correct key and a working page tell us little about whether a learner needs the
tested skill. Run this alongside the source and blind accuracy reviews. Never
report expert agreement as evidence of difficulty.

## What to reject

- A novice can pick the key by paraphrasing the stem, spotting the sole relevant
  choice, eliminating three unreasonable actions or exploiting the order of values.
- An incorrect choice has no plausible misconception behind it. For instance, if
  the task is choosing a report filter, compare plausible filter configurations.
  Avoid throwing in unrelated settings.
- Another item supplies the answer. Check related rows together before publication.

Test the intended skill. A straightforward recall item, a valid calculation or
applying a supplied rule in a reasoning exam can be legitimate. Ask what error a
learner could make. If a question gives an age and asks for a same-age peer,
repeating that age among unrelated alternatives tests little. Ask which comparison
group addresses a specific assessment goal instead. Never obscure clear wording,
pad options or make a correct choice less precise to lower the score.

## Run before a PR

The [private build review](codex-build-tests.md#independent-review) for new standalone
v1 banks checks beginner shortcuts during the source and blind reads. Its build summary
replaces the separate difficulty file for that first release. The full process follows.

A fast build does all of this inside its workflow: `tools/fastbuild/review.py` makes the packets,
joins the reads and writes the record (`tools/fastbuild/WORKFLOW.md`, steps 6 and 6b). The steps
below are for every other build.

For each new single-answer bank use a new private work directory outside Git.
Use the path from the repo root. Stage new data files before running changed checks.

```bash
bank=data/example-questions.json
work="$(mktemp -d)/round"
python3 -I tools/evidence/difficulty.py prepare "$bank" "$work"
```

1. Give only `novice/packet.json` to a fresh reader. No key, source, guess history
   or author notes. Ask which choice a test-wise beginner could pick without the
   target knowledge. Set `novice` to `giveaway`, `ambiguous` or `knowledge`.
   In `rule`, describe the exact shortcut or the specific concept that is required.
   Rewrite giveaways and ambiguities in the source and regenerate.
2. Give only `choices/packet.json` to a different fresh reader. Fill in `pick`
   with the displayed letter and `why` with K for a known fact, G for a guess
   or S for a surface clue. Leave prompts, tokens and options unchanged. Use
   the same format as the existing options-only pass. When that pass is finished on these
   exact options, do not read them again: add `--options <its folder>` to `prepare` and
   the packet comes filled in. It takes `options_only.py` folders and the `options`
   folder of a Codex review. Avoid sending a second
   packet to a reader who has seen the full questions.
3. A separate subject reviewer reads the final questions and explanations.
   In `review.json`, record the four distinct role IDs and one specific mistaken
   belief or procedural error per wrong answer under `mistakes`. Keys here are
   zero-based option indices in the original bank. Rewrite any indefensible
   distractor. Describe the mistake, not just that the choice is incorrect.
4. Run the record command. It lists items requiring an independent explanation.
   The subject reviewer must either identify the actual giveaway and require a
   rewrite or enter an item-specific `defence` explaining why the choice requires
   subject knowledge despite the signal. Never excuse a confirmed giveaway.

```bash
python3 -I tools/evidence/difficulty.py record "$bank" "$work"
python3 -I tools/evidence/difficulty.py changed --base origin/main
```

On a rewrite, rebuild and repeat the reviews on the new version. After a passing
run, commit the generated file under `audits/difficulty/` with the bank. Do not
commit private packets. Report the choices-only score, guess hits and denominator,
confirmed shortcuts, fixes and unresolved questions separately.

## How the check works

Every correct S prediction gets investigated. At 60% or more correct with choices
alone, investigate every hit. At 40% or more correct among at least ten guesses,
investigate all correct guesses. These are deliberately conservative escalation
rules for four-choice banks, not measured human pass rates or psychometric cutoffs.
The existing options-only ceilings and source checks still apply.

Checks and the local automerge script verify review coverage for new single-answer
banks and additions, including state copies, v1 translations, quizzes, v2 single-choice
items and Basics exercises. Each record covers one bank path. Run a separate
review for a copy, even if its IDs and wording match another bank. The novice
sees the Basics prompt and any applicable table, without the worked lesson.
Once a bank is covered, changes to prompts, options, keys or resolved context
require current evidence. Changing an illustration or sign description by itself
also triggers the check. Legacy corrections without new IDs do not force
an entire backfill. Optional study overlays and other formats still need the
appropriate independent editorial review. CI checks recorded decisions and hashes.
It cannot prove who wrote a review or guarantee a convincing misconception.
