# Florida Life Agent review report

## Product and coverage

This is the standalone Florida 2-14 Life Agent exam, including annuities and variable contracts. It does not duplicate the combined 2-15 or health-only 2-40 licensing identity. Pearson's November 2026 document contains the current January 2026 outline and the replacement effective January 1, 2027; the bank models the current edition and records the future switch.

The real assessment has 85 scored plus 10 pretest questions, 120 minutes and a 70% pass mark. This bank provides 200 original questions in four nonoverlapping 50-question representative blocks, with a practice target of 35/50. It does not simulate the full scored length, pretest items or official clock. Four topic sets revisit the bank by subject and combine with four tests to give eight dashboard steps. Premium is the standard US $9.99 one-time purchase. Existing insurance tiger artwork is reused; no logo or artwork is modified.

| Domain | Official weight | Per 50-question block | Bank pool |
| --- | ---: | ---: | ---: |
| Types of policies | 17.5% | 9 | 36 |
| Provisions, riders, options and exclusions | 17.5% | 9 | 36 |
| Applications, underwriting and delivery | 14% | 7 (4 application, 3 underwriting) | 28 |
| Retirement and other insurance concepts | 9% | 4 | 16 |
| Florida law common to lines | 24% | 12 | 48 |
| Florida life-specific law | 18% | 9 | 36 |

## Independent question review

Reviewed bank SHA-256: `e6afc09ba15378d47c5c513e2612da9a1a656985eba7580fd3c781433c63b536`.

Fresh reviewer sessions received shuffled, anonymous stem-and-options packets without keys, explanations or author notes. They derived answers from primary sources and checked ambiguity and contextual cues. Separate fresh sessions received options-only packets. A further reviewer examined each reported surface claim with the full stem and options. Review artifacts are retained in the persistent build folder; they were not fabricated from the author key.

An exact-content audit joins each final question to its blind answer, source reasoning, contextual assessment and options-only pick. The fingerprint includes the stem, option texts, key text, category and explanation. All 200 current questions have matching evidence and blind key agreement. Changed questions received fresh reviews; unchanged questions retain their earlier picks. This is accumulated exact-content coverage across revisions, not a claim that one reviewer independently reviewed every final question in one sitting.

The final original options-only scorer reports **155/200 (77.5%)**, under the unchanged 82% ceiling. K: 76/84; S: 15/17; G: 64/99. All 17 current surface claims have contextual decisions, including wrong picks. The 15 hits were rejected as cues because their competing options require actual legal or product knowledge. No confirmed cue or ambiguity remains. Earlier confirmed cues and an ambiguity in the continuing-education selection question were repaired and independently reverified. The early 14-question pilot scored 12/14 (85.7%) and failed; that result is retained, not rerolled or represented as approval.

## Structural and overlap evidence

The original validator passes all 200 questions against the declared category counts. Answers are balanced at 50 per letter. Median stem length is 15 words; mean option length is 27 characters; 2% of options start with an article. No exact option sets are shared. Stem-echo gain is 0.3 marks per 50, and the strongest length rank is 35%, below the unchanged 40% limit. The answer-pattern, source, generated-source and whitespace checks pass. The validator's nonblocking observation that `annual` occurs in 16 wrong options is retained; no key was changed to manipulate a vocabulary count.

All 200 source rows reproduce the generated bank and fact map exactly. The ledger includes 80 question-source URLs plus four outline, license, handbook and delivery references. No secondary prep source is used. Comparisons against 950 questions from the general, Florida combined, Texas life-only, Florida health and Canadian LLQP banks found no normalized exact stems or near stems at word-Jaccard >=0.35 and sequence similarity >=0.76. Earlier source overlaps were rewritten. Internal comparisons found no pair at word-Jaccard >=0.4 and sequence similarity >=0.68. These are declared overlap screens, not proof that related syllabuses share no concepts.

## Hosted validation

Full checks run on an exact pushed commit and tree through the existing hosted preflight. The original `scripts/automerge-checks.sh` is unmodified (Git blob `beca1971c95d431526f645ba33bf561111f6fb80`). That script includes typecheck, lint, tests, generated training/state/source checks, all bank and pattern gates, and freshness. It does not run a production build.

The first screenshot attempt stopped when the hosted Next development server restarted at its memory threshold; the full script was skipped on that attempt. The runner now restarts between viewport/theme contexts. Complete normal-route, fresh 0/8, four-training/four-test and real light/dark desktop/mobile evidence, plus the successful final exact-candidate run, must be linked in the PR. Vercel skips previews, so no Vercel preview or local production-build validation is claimed.

The second hosted run, [46225600336](https://github.com/johnbr0phy/driving-test-app/actions/runs/46225600336), captured all 12 requested real views and verified all normal routes, fresh 0/8, four training/four test steps, and answer advancement. All images were visually inspected for readable text, controls and responsive layout. Four question screenshots are included as the new exam's landing assets. The capture took nearly 12 minutes; an unnecessary cancellation reached the run after successful capture and interrupted typecheck, so this run is not a full-check pass. Recoverable root hydration and HMR navigation diagnostics were retained for comparison on the final run.
