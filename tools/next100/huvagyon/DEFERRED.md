# huvagyon: deferred at the fact gate (2026-12-13, top 10 run)

Research is done (sources.md, facts.py, topics.json, spec.json). The sheet fails check_facts:
- JOG 19 facts (needs 22), OBJ 13 (needs 22), SZO 19 (needs 22), REN 11 (needs 17), SPE 9 (needs 12).

Why it stopped:
- Several njt.jog.gov.hu acts could only be read in parts, so the objektumvédelem, szolgálatellátás,
  rendészeti and special-guarding segments are short of facts with a number or a condition.
- The written part's pass mark for the OKJ/szakképesítés exam is not confirmed on an official page.
  The separate police "rendészeti" exam has no written part (68/2012 BM rendelet), so it is out of scope.

Next run:
1. Read the full texts on njt.jog.gov.hu (Szvmt. 2005. évi CXXXIII, 22/2006 BM rendelet) for the
   short segments, or lower the pools to what the facts carry and say so on the page.
2. Confirm the written exam's pass mark from the current képzési és kimeneti követelmény or programkövetelmény.
