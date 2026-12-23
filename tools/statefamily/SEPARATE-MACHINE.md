# Building state versions on a separate machine

One session builds a few state versions of one family and hands them back on its own branch. A
single coordinating session does all wiring and opens every pull request, because each state
touches the same shared files.

1. Start from the branch named in your brief. Run `npm ci` once.
2. Run the saved workflow `state-family-versions`
   (`.claude/workflows/state-family-versions.js`) with the args from your brief, plus
   `repo` (your checkout), `branch` (your branch), `coreReady: true` when
   `tools/<folder>/core.json` exists, and `scratch`: a folder outside the repo, such as
   `~/tt-work/scratch/<family>`. Wait for it to finish. Do not write questions by hand.
3. For each state it returns as ready, copy `<scratch>/<st>/row.json` to
   `tools/<folder>/states/<family>-<st>/row.json`, then check:
   - `python3 -I tools/evidence/verify.py verify data/<stem>-<st>-questions.json` covers every question
   - `audits/difficulty/<stem>-<st>-questions.json` exists
   - `row.json` has a label for every blueprint category, and set 1 is the state's own law
   - no question names another state, and each has a `sourceQuestionId`
   - at least 3 questions are adapted from the national set (one for each short test)
   Then run the saved workflow `state-second-read` with the same `family`, `folder`, `stem`, `prefix`,
   `examName`, `repo` and `scratch`, and `states: [{code: "md", name: "Maryland"}]`. A fresh reader
   checks every question again for a condition missing from the stem, a second right answer or an
   explanation broader than its source. On Dec 22 2026 it found 3 to 8 real faults in every broker
   bank the first read had passed.
4. Commit only that state's files: the bank in `data/`, both `audits/` records,
   `tools/<folder>/states/<st>.json`, `tools/<folder>/states/<family>-<st>/` and
   `docs/<family>-state-sources/<st>.md`. Push after each finished state, so nothing is lost if the
   machine stops.
5. If a state fails on one small thing (a review note that is too short, a near miss), have a fresh
   reviewer settle it. Never write a verdict or a reader's answer yourself, lower a limit, or edit
   the checks. Drop a state that fails for a real reason and say why.
6. Do not wire anything, touch shared files (`lib/`, `types/`, `tools/queue/`), merge, or open a
   pull request. The repo is public: never commit business data, emails, keys or anything personal.
7. End with one line per state: its id, question count, verified count and the commit, or why it was
   dropped.
