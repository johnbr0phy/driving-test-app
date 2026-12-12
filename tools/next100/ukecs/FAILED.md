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
