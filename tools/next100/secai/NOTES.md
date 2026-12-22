# secai: unfinished, stopped 2026-12-22

CompTIA SecAI+ CY0-001, objectives document version 4.0. Stopped to save credits, not because a gate failed.

**Done**
- Research and `sources.md`, `facts.py`, `topics.json`, `spec.json`.
- Fact gate round 1: 39 of 179 facts cut (all removed), 3 added (F180 to F182). 143 facts are left and `check_facts.py --evidence` passes.
- `review.py quotes` passes on the sheet as committed, the three new facts included.

**Not done**
- F180 to F182 have not been through the fact gate. The other 140 passed round 1.
- No questions, bank, reads, evidence record or difficulty record.

**Next run**
- Pass the id in `ids`: the research step builds on these files. The workflow then runs the fact gate on the whole sheet again.
- Add the backlog row from `tools/next100/it-cert-picks.md` first.
- `passPct` 67 is 600 of 900, a practice target. CompTIA publishes no percentage.
- No fact may test an EU AI Act start date: high-risk duties were postponed. ATLAS and OWASP names and ranks change, so test behavior and controls.
- Topics left out are listed in `sources.md`.

**Why round 1 cut each fact** (do not add these back)
- F016: Common sense: 'one-shot' = one example is given away by the name. The second quote also starts after the condition and never says few-shot means more than one.
- F022: Common sense: a provenance record covering source and changes is what the name says; every list item is sensible.
- F026: Common sense: 'investigate' a sharp change is the cautious step, with no limit that triggers it.
- F035: Common sense: the name Resource Development gives away buying or stealing resources.
- F039: Common sense: states its own reason; forwarding the original obviously forwards the hidden text.
- F041: Common sense: setting spend and usage limits to limit cost, a list whose every item is sensible.
- F046: Common sense: the compliant answer (an agent gets no more rights than its user).
- F048: Common sense: a changed action needing new approval is the cautious step.
- F049: Common sense: the stricter setting wins, the precedence anyone would guess.
- F052: Not used on the job or in the exam: one document's storage recommendation for reward models; largely repeats F062's separation rule.
- F053: Common sense and duplicate: refusing a token not issued for the server is the compliant answer, and F054 tests the same rule through the audience check.
- F055: Evidence narrower: the quote says stdio is not a sandbox and the boundary is yours to enforce; it does not name a container, sandbox or virtual machine as what must be added.
- F068: Common sense: deleting a document also removes its chunks, embeddings and cached copies; every list item is sensible.
- F074: Common sense: the name label flipping gives away that only labels are changed.
- F075: Evidence narrower: the quote covers the trigger response but not that the model behaves normally until then, which is the sign the fact rests on.
- F087: Common sense: that a motivated, well-resourced attacker can get around a control is true of almost any control.
- F097: Common sense: the name memory poisoning gives the meaning away.
- F099: Common sense: the name energy-latency attack states the answer.
- F101: Common sense: capping loops and retries stops unlimited loop costs; the fact states its own reason.
- F103: Common sense: growth suggests bulk additions and shrinkage suggests deletion.
- F104: Common sense: logging cached answers in the same detail is the compliant answer.
- F111: Common sense: 'review as strictly as the pipeline' is the cautious, compliant answer.
- F113: Common sense: the person who commits the code is responsible for it.
- F121: Common sense: a server that needs nothing local is used remotely; the condition gives the answer.
- F128: Off level: definitions of false positive and false negative are plain Security+ recall, the tier below; F127 tests their use.
- F131: Unstable: the audio length needed changes with the tools and sources differ; the fact does not name its source.
- F133: Common sense: a lay reader expects a deepfake face or voice to be tried against a biometric check.
- F134: Common sense: a list of visible oddities, every item sensible and widely known to the public.
- F135: Common sense: the name autonomous reconnaissance gives away that no person specifies each step.
- F139: Common sense: sending an unknown tool to human approval is the cautious step.
- F141: Off level: definition of software composition analysis is Security+ recall, and the name gives it away.
- F145: Off level: what fuzz testing is for is plain Security+ recall, with no AI content or choice.
- F150: Common sense: the name Measure gives away analyzing and benchmarking with quantitative methods.
- F151: Common sense: a gap is found by comparing current with target; the names give it away.
- F152: Common sense: stopping work when risk is unacceptable is the only sensible answer.
- F159: Evidence narrower: the quote defines a proxy attribute; it does not say that removing the sensitive field leaves the bias in place.
- F163: Common sense: output that reproduces copied training material could infringe copyright.
- F164: Common sense: an up-to-date inventory shows what is not on it; the sensible answer.
- F179: Employer's duty outside the candidate's work, and the fair answer (inform affected workers) is common sense.
