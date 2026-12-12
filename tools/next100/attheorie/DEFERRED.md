# attheorie: deferred at the fact gate (2026-12-12, group 2 run)

Research, two fact gate rounds and one top-up are done. The sheet still fails check_facts by one fact:
segment TAU (Verkehrspartner): 14 facts, needs at least 15 for a pool of 24.

The gate cut rules for pedestrians' and cyclists' own conduct, cautious answers and other people's duties
(cut lists were in the run's scratch files; the reasons are summarised here):
- Rules that bind the pedestrian or cyclist, not the driver.
- Cautious or compliant answers (obey the Schülerlotse, cross only when the barrier is fully open).
- Duties of the driving instructor, the Begleitperson or a witness.

Next run:
1. Add 2 or 3 TAU facts that are the driver's own duty with a number or a condition, for example KDV § 58
   (speed limits with a trailer or spike tyres) or StVO § 29b (parking for people with disabilities), read on RIS.
2. Check F047, F048, F051 and F227-era level crossing facts against EisbKrV as amended by BGBl. II Nr. 235/2026.
3. Region AT is not in lib/region.ts and there is no app/at/layout.tsx; follow the detheorie and chtheory pattern.
