# Deferred 2026-12-07

Reason: the fact gate failed in round 2. Fact F136 is framed as net positive suction head available against required, which is a pump-selection calculation for the designer (source: Annex to MAHC design chapter 4, 4.7.1.8), not an operating rule, and it is too far above the candidate's level. It is the only fact in the topic "pumps, piping and meters", so cutting it leaves that topic with no fact. The CIR segment count is fine (33 facts against 22 needed for a pool of 36).

Next run, first: drop F136 and write a replacement operator-level number or case rule from the MAHC already read (for example a flow meter or gauge reading rule under 5.7.1, or the working form: a starved suction side such as a clogged strainer basket or throttled suction valve makes the pump cavitate). Make sure the topic has at least one fact, then re-run the fact gate.
