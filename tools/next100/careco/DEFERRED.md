# careco deferred (2026-12-12)

The Ontario real estate salesperson exam (careco) is deferred after the fact gate.

- check_facts fails on one segment: REP (Clients & Representation) has 14 facts and needs 15 for its pool of 24 (6 per test).
- Every other category is at its fact limit, so no perTest rebalance clears the gate.
- No existing fact was re-filed. The AGR candidates (F083, F084, F085) are form rules for representation agreements, so they belong under "representation agreement contents" in AGR, not in REP. The only close fit elsewhere is F026 (no advice to a self-represented party), but ETH is at its minimum of 15, so moving it would fail ETH.

## What would unblock it

One more checked, salesperson-level REP fact from TRESA or O. Reg. 567/05 on clients and representation. Examples of the kind of fact needed:

- a duty a registrant owes a client under a representation agreement, or what a self-represented party may still be given (for example, factual information);
- a written-consent or disclosure step for multiple or designated representation that is not yet in facts.py;
- a rule on when a buyer or seller becomes a client, or on the RECO information guide.

Add it with a source line in sources.md and a TOPICS entry in an existing REP topic, then run check_facts again.

## Kept

The research is kept: facts.py, topics.json, spec.json and sources.md stay as they are, so the build can resume once the REP fact is added.

## Retry 2026-12-12 (next 50 retry run): still deferred

The top-up added three REP facts from O. Reg. 567/05 (s. 22(5) impartial treatment of several clients,
s. 22.0.1 designated representative consent, s. 13.1(1) help described to a self-represented party).
A fresh fact gate cut all three: two as common sense (the fair, compliant answer) and one as a restatement
of F054. REP stays at 14 of 15. The new reads stay in sources.md. Next run needs a REP fact that is a
number, a timing rule or a case rule a guesser would not reach by picking the fair answer.
