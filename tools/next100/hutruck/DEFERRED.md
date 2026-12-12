# Deferred: hutruck

Date: 2026-12-07 (second research run)

Reason: no source could be opened for half of the KAV paper "Szerkezeti és üzemeltetési ismeretek"
(engine, cooling, lubrication, fuel, electrics, clutch, gearbox), one of the three theory papers. The
10 allowed searches were used. Work safety, the tachograph, the weekend ban and ADR are also unread.

Done: owner page, syllabus and format confirmed current; KRESZ, 6/1990, OTSZ and 561/2006 read.
`facts.py` is a PARTIAL sheet. There is no `spec.json` or `topics.json`, and check_facts has not passed.

The law texts were read through WebFetch summaries, so check each fact's wording and exceptions
against the section named in its tag before the fact gate.

Next run, in this order:
1. Find and open a truck mechanics source: first search for the MAN TG3 breakdown guide and the
   Cummins, Scania and ZF pages listed in tools/practice/hutruck/sources.md on the branch codex/hungary-truck-20261128.
2. Open 1993. évi XCIII. törvény, 165/2014/EU, 190/2008. Korm. rendelet and an ADR text.
3. Read the KRESZ state that starts 2027-01-01 and drop any fact it changes.
4. Finish facts.py, write topics.json and spec.json (the draft's 12/5/13/4/8/8 split fits the three
   equal papers), and run check_facts.py.

## 2026-12-12 (fourth run, restart): deferral cleared with a narrower scope
- Step 1: no truck electrics or drivetrain source could be read (SZTE textbook copy stops before
  those chapters; BME and Autótechnika documents have no such text; the MATE textbook fails to load).
  The KAV syllabus shows these topics are under half of the structure paper, so the ERO category
  was dropped and the gap is stated in spec.json and sources.md.
- Step 2: 165/2014, 190/2008 and the Mvt. were read in the third run; 561/2006 re-read from KAV's
  law collection. ADR beyond KRESZ was not read.
- Step 3: the 2027-01-01 KRESZ state could not be seen; still open.
- Step 4: facts.py (124 facts), topics.json and spec.json written; check_facts.py prints PASS.

## 2026-12-12 (fourth run, fact gate): deferred again
The fact gate cut facts as common sense or above the candidate's level, and the fix round could
not refill three categories: MOT 3 of 10, FEK 9 of 17, MUN 5 of 17 needed. No readable source
gives engine, brake or work-safety facts at the candidate's level. To retry: find a readable copy
of a KAV-approved truck structure and operation textbook (the chapters on engines, air brakes and
safe work), then add facts for those three categories.
