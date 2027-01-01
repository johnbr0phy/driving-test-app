# AGENTS.md

Instructions for coding agents other than Claude Code (Codex, ChatGPT and others) working in this
repository. They are the same rules Claude Code follows.

1. **Read `CLAUDE.md` first.** It is the project guide: architecture, routing, the exam registry,
   the house style and the checks every PR must pass. Everything in it applies to you. It points to
   `docs/claude/<topic>.md` for each part of the system and `docs/exams/<examId>.md` for each exam;
   read the ones your task touches.
2. **Building or changing a practice test or question bank:** follow
   `.claude/skills/exam-bank/SKILL.md` step by step, and its wiring checklist in
   `.claude/skills/exam-bank/references/wiring.md`. A run that builds several tests also follows
   `.claude/skills/build-tests/SKILL.md`, and `docs/codex-build-tests.md` says how you run one
   (own worktree, ids from John, the fresh-session second review). Every added or repaired test
   language follows the [full translation workflow](docs/claude/v1-engine.md#full-translations).
   Before writing or reusing facts for a build, follow [Current exam sources](docs/current-exam-sources.md).
   Record the applicable edition and check for later changes. Run `python3 -I tools/check_sources.py <examId> --new` for new exams.
3. **Use the original private review for new standalone v1 exams.** Follow the
   [build guide](docs/codex-build-tests.md#independent-review) through `verify --new`.
   Check official sources, options alone, beginner shortcuts and blind answers. Commit
   the generated build summary. This replaces the shared per-item evidence and difficulty
   steps for those builds. Keep the full [evidence protocol](tools/evidence/README.md)
   for corrections, state copies, translations, other formats and detailed audits.
   For backfills use [verify-banks](.agents/skills/verify-banks/SKILL.md). Never approve your own work.
4. **Push PR branches with `bash scripts/automerge-checks.sh --push`.** Run it from a clean,
   committed worktree for each new or updated PR, including revisions to existing banks. It runs
   the applicable review checks first. A failure leaves the commit local. Do not
   retry the same commit on a repeat source denial: verify a different official source or leave the
   affected questions unchanged. Use the no-flag command for checks only. It is the same list of checks
   CI runs. Do not lower a threshold or add your bank to a baseline file to make a check pass.

For new questions outside the private build flow, run the [blind difficulty review](docs/difficulty.md). Require a fresh novice read, a plausible mistake for each wrong option and an independent investigation of unusually successful guesses. Commit the difficulty record with the bank. Expert agreement alone cannot establish difficulty.

## Question writing: rules that were broken before

- **Every new exam bank needs at least 200 distinct questions**, including each state version
  and short exam. Add more forms or drills when needed. If sources cannot support 200, defer
  the exam. Never pad a bank with repeated questions.
  John approved one exception for Guanajuato A (mxgto), exactly 120 distinct items
  in four 30-question papers. All other gates still apply. See tools/next100/mxgto/README.md.

- **Every question has its own four options.** Never generate questions in groups that share one
  option set ("families" or "quartets", each option keyed once). `tools/check_option_reuse.py`
  fails a bank where more than 10% of questions share an exact option set.
- **The key must not be the only option that repeats the question's words.** Picking that option
  must not beat guessing (`tools/check_option_reuse.py`, echo gain limit 4.5 marks per 50, aim for
  2 or less).
- **Wrong options are plausible mistakes written for that question**, not options borrowed from
  other questions, and the key is not the longest option by habit.
- **No word marks the key** across the bank (`tools/check_answer_patterns.py`).
- **Edit the bank's source files** (under `tools/`) and rebuild; never hand-edit only the built JSON.
- **Every fact comes from the exam owner's official documents**, recorded in the bank's
  `sources.md`. Never from prep sites, sample questions or memory.
- **Short stems**: say the fact or situation and the ask, nothing more (median 12 to 18 words; `tools/check_stem_length.py`).
- **Plain words**: every stem and option is understood on the first read; ask directly, name things, not nominalised categories; fix cue and echo checks by changing distractors, never by making wording abstract (`.claude/skills/exam-bank/references/plain-language.md`, `tools/check_plain_language.py`).
- **Lean answers**: options are bare noun phrases, "Appeal Board" not "The Appeal Board"; CI fails a bank where over 25% of options start with The/A/An.
- **Landing pages** are copies of the template; **a v2 exam with two tests** holds out only Test 2.
- **An options-only review and perfectly even answer letters do not prove a bank is good.** Review
  stem and options together, as a test-wise candidate would.
- **Options-only review** (`tools/options_only.py`): rewrite every item whose key a surface cue
  finds; a reviewer recognising the true fact is not a fault, so never twist a sound item into a
  logic puzzle to lower the score. Every item must need exam knowledge.
- Plain apostrophes, no em or en dashes, and never refer to an option by its position.
