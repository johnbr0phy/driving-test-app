---
name: scan-changes
description: Scan every Tigertest exam on the web, one chunk at a time, for changes coming next year (new outlines, laws, formats, fees, retirements) and keep each finding with its official source in audits/exam-changes/<season>.json. Runs on the Claude subscription, no API credits. Use when John says "/scan-changes", "scan for 2027 changes", "what changes next year", "year-end scan" or "carry on the change scan", with an optional number of exams (default 50) or exam ids.
---

# Scan for next year's exam changes

Job one of the year-end review (John, 2026-12-09): find what changes, with an official source for
each change. It edits no question, fact or page. Working out how the questions change comes after, from
the database this builds. How it fits with the rest: `docs/claude/question-quality.md`, "Exam change scan".

- **Database**: `audits/exam-changes/<season>.json` (one entry per exam: verdict, summary, the
  official pages read, and each change with date, kind, what, what it affects, source, confidence,
  confirmed) and the readable `audits/exam-changes/<season>.md`, every change in date order. The
  season is next year from July on. A scanned exam is not scanned again that season.
- **Cost**: everything runs in this session on John's subscription: agents on Sonnet, the script calls
  no API. About 5 exams per agent and 2 agents at a time; a chunk of 50 takes roughly an hour.

## Run

1. **Branch.** Work on the session's branch, or `git fetch origin` and branch from `origin/main` as
   `claude/exam-changes-<season>`. Run `npm ci` if `node_modules` is missing.
2. **Status.** `npx tsx scripts/exam-changes.ts status` and tell John how many are left.
3. **One chunk.** Default 50 exams; never more than 60 (web searches are capped at 200 a turn for
   the whole run, and each exam gets 2, each DMV state 3). The DMV is scanned per state (`dmv-ca` and so on, 51 scans, first in the order), so run the states as one chunk of 51.
   - `dir=<scratchpad>/exam-changes` (rm -rf it first), then
     `npx tsx scripts/exam-changes.ts next --dir "$dir" --max 50` (or `--only id,id`). The last line
     is the JSON list of ids.
   - Run the saved workflow `scan-exam-changes` with
     `args: {dir, ids, season, today, perAgent: 5, model: "sonnet"}` (season and today from the
     status line and the date; pass ids as a real list).
   - `npx tsx scripts/exam-changes.ts record --dir "$dir"`. It reports any result file it could not
     use; those exams stay unscanned and come round in a later chunk.
   - Commit `audits/exam-changes/` ("Exam change scan <season>: N exams") and push.
4. **Unclear ones.** When every exam is scanned, run chunks with `next --unclear` (official sites
   that were blocked or down) once more; record overwrites their entries.
5. **Report** after each chunk, in a few lines: scanned so far, how many with changes, the
   high-confidence confirmed ones this chunk (exam, date, change), and how many are left. Then start
   the next chunk unless John said how many to do or says stop.

Without the Workflow tool, do the same by hand: one Sonnet agent per 5 exams with the scan prompt
from `.claude/workflows/scan-exam-changes.js`, then the confirm prompt for those with changes.

## Rules
- Only official sources count for a change (the exam owner's, government's or regulator's pages, or
  the law). News and prep sites can lead to them but are never the source.
- Never edit banks, facts, landings or `lib/examFreshness.json` in this skill. The next step (how
  questions change) reads the database; nothing waits on a person to read it.
- Nothing in the database is business data (it is about public exams), so it is committed.
