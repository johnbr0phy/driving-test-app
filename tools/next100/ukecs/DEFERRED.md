# ukecs (CITB Health, Safety and Environment test, operatives; ECS card): FAILED, fact gate short

Checked 2026-12-12 (group 3 run). The fact sheet does not pass the fact gate: after two gate rounds
and one top-up, check_facts still fails on three categories:

- GEN: 7 facts, needs at least 15 for a pool of 24
- FIR: 19 facts, needs at least 22 for a pool of 36
- ELE: 13 facts, needs at least 15 for a pool of 24

## Why

The level test cuts two kinds of facts that make up most free HSE and CITB material:

- common sense or the cautious answer (sign colours, "treat it as live", obvious bans);
- duties that belong to the employer, site planner, installer or regulator (notices and appeals,
  inspector powers, first-aid staffing, assembly points, plant layout under lines).

What is left at the operative's own level is too thin in general duties, fire and electrical
safety. Working time and employment law facts were tried and cut as out of the test's scope.

## For a later run

- The paid CITB revision guide (GT100) holds the operative-level detail. The free GS6 PDF (overhead
  lines) did not load in this run; its distances and goal-post heights would help ELE.
- Consider fewer, smaller categories in spec.json (merge GEN into REP or SSH) before re-researching.
- facts.py, sources.md and topics.json stay as the research base. A copy of the sheet before the
  last drop is not kept in the repo.

## Third run (2026-12-12): restructured and written, gates NOT run

Status: still deferred. The bank is written and passes the bank checks, but no gate reader has read
it, so it must not be integrated.

What changed:

- spec.json: General Health and Safety (6) and Reporting Accidents (3) are one category,
  `ecsGeneral`, "General Health & Safety and Reporting", 9 per test, pool 28. Fire and Emergency
  keeps 9 per test with pool 30; Electrotechnical keeps 6 per test with pool 20. Every other
  topic keeps its SJIB count and a 4x pool. Tests still have 50 questions in the SJIB proportions;
  10 categories, 6 training sets. Landing copy now says 182 questions.
- facts.py: no fact text changed and no fact added. The REP facts now carry segment GEN. Every
  fact on the sheet already survived the last gate round, so no new fact gate read is needed.
  check_facts PASS, and PASS with --used.
- topics.json: targets follow the new pools and the facts left after the gate.
- Bank: data/uk-ecs-hse-questions.json, 182 rows from q_*.py. check_bank --require-facts ALL
  PASS; median stem 15 words; 6% of options start with The/A/An; average option 19 characters
  (slightly under the 20 to 35 aim, because many keys are figures).

Why the gates did not run: the session that did this work had no Agent tool, so it could not
start fresh readers. Reading its own bank as the reviewer would not be a gate.

To unblock: run, in order, with fresh readers as in .claude/workflows/fast-build-tests.js:
options-only gate (review files made in /tmp/fastbuild/ukecs/opts-1), source check (two readers),
blind review (files in /tmp/fastbuild/ukecs/blind-1), then fixes and re-reads. Make the review
files again if the bank changes. Fewer than 4x pools in three categories mean some questions
repeat across the four tests (precedent: deheilpr, cafsc).
