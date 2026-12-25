# Fast builder card: one v1 exam

You build ONE exam's research, fact sheet, bank and spec; scripts do the wiring. The order is fixed:
research, the fact sheet, then (after the fact gate) questions, only from approved facts.

## You write ONLY these files
- `tools/next100/<id>/sources.md`
- `tools/next100/<id>/facts.py` (the fact sheet, section 2)
- `tools/next100/<id>/spec.json` (fields: `tools/fastbuild/SPEC.md`; copy the shape of `tools/fastbuild/example.spec.json`)
- `tools/next100/<id>/q_<segment>.py`, one per category
- the bank file named in the spec (written by `build_bank.py`, never by hand)

Never edit shared files or run git, npm install, next build or the scaffolder.

## 1. Research (stop rule)
- On every build, including cached and resumed work, reopen the exam owner's outline (weights
  and revision date), handbook (questions, time, pass mark) and change notices. For each topic,
  read the latest controlling official text in force for the target sitting and check amendments,
  errata or release notes. For penalties, cite the law itself, the provision and its effective
  date. A handbook cannot override the law.
- **Searches are shared**: keep to your cap; follow links from pages you open. After the outline,
  find one source for every paper and large topic, hardest first, before a second for any
  (hutruck, nodrosje: deferred, part of the outline had no source).
- Every fact in a question traces to a primary source you read. Prep sites, forums and AI answers
  never confirm a fact. Never use official sample, past or commercial questions, even reworded.
- Skip what changes often or is disputed (fees, fines, indexed amounts, office-holders, pending
  reforms). State or provincial rules are "varies by state" in stem and key, never one state's.
- `sources.md`: a line that every question is original; sections for outline, format, law or
  standards; each source as title, full https URL, "fetched YYYY-MM-DD", what it gave; what could
  not be confirmed; what was left out.
- Follow [Current exam sources](../../docs/current-exam-sources.md). Add a fenced `source-review`
  block to `sources.md`. Its JSON array needs one exam row for outline and format and one row
  per distinct changing authority or topic (law, standard, guidance or product). Record the
  authority URL, a separate official URL checked for changes, verification date, edition,
  applicable effective dates and how you resolved any conflict.
  Require `python3 -I tools/check_sources.py <id> --new` to pass
  before writing any questions, including the sample, and rerun it after source changes.
- For the [evidence gate](../evidence/README.md), cite the final public HTTPS document,
  its edition and the precise page or section for each fact. Use passages whose text can
  be retrieved and matched. If a fact cannot be supported, replace it before writing.
  Save that passage in `EVIDENCE` (section 2) while the page is open so another reader can verify it.
- **A source must open on GitHub too** (Dec 22 2026: 16 state versions and cfer re-reviewed). Never
  cite www.fda.gov, www.cdc.gov, www.osha.gov or www.hhs.gov: they refuse GitHub's servers. Use the
  regulation on www.govinfo.gov. Fetch a law page several times: section 54.1-700 on
  law.lis.virginia.gov is served in two versions, so its check fails by chance.
- **If no official outline, handbook or primary law can be fetched, stop and return
  `failed: <why>`.**
- **A test with no right answers is not built** (Dec 6 2026, postal474): a personality,
  situational-judgement or work-style assessment, or a practical-only test. Return
  `failed: no keyed answers`. A site that blocks automated reading or needs a login is
  `failed: blocked: needs <document>`, never a bank from memory (acsmcpt, nicetfa1).
- **Same exam under another name.** If the owner's exam is the same paper as one Tigertest already
  has, return `failed: duplicate: <existing id>`.
- **Copies of official documents** (on a training provider's site) count only when word for word
  the owner's; record owner, issue and date beside the URL.
- **A new outline already announced** (Dec 13 2026, ardmsabd: v26.1 takes effect May 13 2027).
  Build to the outline in force for the sitting, and write the new outline's date and what would change
  (categories, weights) in `sources.md`, so the next run can re-weight on time.
- **A recent amendment you cannot read** (Dec 13 2026, fltlsae: flsenate.gov refused, and a 2025
  law may have added a prior-conviction route to a higher DUI degree). Omit affected facts and
  record the gap in `sources.md`. Never narrow a stem to work around an unread amendment.
  Defer the exam if the missing facts are needed for coverage.
- **One jurisdiction at a time.** A national course with state rules tests the national content.
  A state figure goes in only with the state named in the stem, and only when that state's
  course teaches it.

## 2. Fact sheet: `facts.py` (before any question)
```python
FACTS = [
    ("F001", "CPR", "number", "Adult chest compressions are 5 to 6 cm deep.", "RCUK 2025 adult BLS"),
]
```
```python
EVIDENCE = {
    "F001": {"url": "https://...", "edition": "2025 guidelines", "locator": "Adult BLS, step 4",
             "quote": "Compress the chest to a depth of at least 5 cm but not more than 6 cm"},
}
```
Every fact has a passage (a list of them when one is not enough): the final public URL as listed in
`sources.md`, the edition, the page or section, and 20 or more characters copied word for word that
state the whole fact, its condition and exception included. A quote about one of two things the
fact names (local, not global; two log types, not the third) supports that one only: narrow the
fact to the quote (Dec 21 2026, fortianalyzer: 4 facts cut). The quote runs through the word that
carries the answer and holds every detail the fact adds (how often, the second party, the format,
what happens next), each condition, each list item and each strength or order word ("main", "best",
"cannot", "first": a sequence fact needs the step before or after in the quote). Check the fact against it clause by clause: a quote that stops short, or starts after
the condition, gets the fact cut (Dec 22 2026, 10 exams;
last personallines, a list item without its "we do not cover"). It becomes the evidence of every
question on that fact. Check with `check_facts.py <dir> --evidence` and
`python3 -I tools/fastbuild/review.py quotes tools/next100/<id>`, which opens each page. A page it
cannot open cannot support a fact: find the rule on another official page.

Fields: id, the category's segment, type (number, sequence, role, rule, condition, sign,
definition), the fact as one plain sentence, and its source tag. Each fact carries at most two
questions, so `check_facts.py` needs 60% as many facts per category as its pool. Write 75%, so cuts
need no replacements. A category with a pool of 12 or fewer gets as many facts as its pool
(Dec 7 2026, coa: deferred one short). The 75% holds in every category, not only on the whole
sheet: the gate cuts unevenly, and a `perTest` change can move a question only into a category
that has spare facts. A sheet at its minimum in every category cannot be rebalanced, so one
category one fact short defers the exam (Dec 12 2026, careco). For a worker's card (flagger, operator), take facts from the
worker's own manual first. A design manual for planners gives figures the worker never uses, and the
gate cuts them (Dec 12 2026, flagger: 101 of 161 facts cut). Definitions are at most 30%: test what people do, not
what words mean. Mix the types.

**The level test.** Every fact must pass all five, or it is not on the sheet:
1. **A trained candidate knows it and an untrained adult would get it wrong.** If the sensible,
   safe or compliant answer is the fact ("they must be trained", "as soon as possible", "follow
   workplace policy", "call for help"), it tests nothing. Look for the number, the distance, the
   time, the order of steps, who does what, which rule fits which case. Cut most: arithmetic where
   the fact gives every number (test the rate, not 5% of 800); a meaning the name gives away
   ("annual" inspection, double block and bleed, test-retest, batch cost, nonrising stem, parallel
   flow, changeover point), in a product exam also a
   status, function, widget, column, menu, permission, view, metric, parameter, mode, setting,
   action, tool or extension name that says what it does, and the precedence anyone would guess
   (custom over default, the stricter action wins) (Dec 22 2026, dp700, awsdop, dp600, sc401:
   about 40 cuts), and "a built-in item
   cannot be edited or deleted, clone it", which goes on the sheet once, not once per feature
   (Dec 21 2026, fortianalyzer: 20 of 31 cuts); the only sensible
   order (order, goods, invoice); a fact that states its own reason, and a rule's purpose or what
   happens when it is ignored (cfer); the compliant or fair
   answer (report to HMRC, disclose the charge, deduct salvage from a claim).
   Keep a named term only when its everyday meaning would mislead. Lay first aid, public safety
   advice, school biology and patient leaflets fail too, as do a duty the title gives away, a list
   whose every item is sensible, visible damage that takes gear out of service, a ban on something
   plainly unfit, and the cautious step itself (discard it, change it): test the limit that triggers it. In licence and
   civics exams, so do the considerate or humane act, an obvious ban and what any resident knows
   (parliament passes laws); test who yields, the distance, the exception (Dec 6 to 10 2026,
   28 exams; Dec 22 2026: uscgoiler, sc401, huvadasz, about half their cuts).
2. **The candidate uses it on the job or in the real exam.** Not a regulation, clause, part or
   unit number, a course code, an appendix letter, an accreditation date or a document's history,
   nor the exam's own admin: admission forms, certificates, appeals, the practical part's pass
   rule (Dec 10 2026, cble, huhorgasz, huvadasz), nor a topic `sources.md` lists as left out or
   support and sizing trivia (sc401).
3. **It is at the candidate's level, neither above nor below.** A course for workers tests what
   the worker does, not figures for planners, designers or approvers (notice periods,
   traffic-volume thresholds, approval lead times, equipment specs), nor for makers, installers,
   the employer or the insurer (proof tests, design dimensions, spacing and siting distances,
   labelling, records, notices, form filing, staffing thresholds), nor deadlines, limits and
   choices that bind an authority, warden, school, registrar, prescriber, doctor or court, nor another
   role's duty (hunt organiser, reserve analyst, adjuster; air traffic control, the operator or the master in a pilot or seaman exam: faaatp, uscgab, faacfii (what a controller must issue or may not exceed); in an analyst or user exam the
   administrator's CLI, tenant and system settings, profiles and licences: fortianalyzer, dp600), nor rules for a class the licence does
   not cover (Dec 7 to 10 2026, 17 exams; last flcam, huhorgasz, huvadasz, coa, cpo, cosmoinstructor).
   A professional or expert exam tests choices between workable designs under two or more
   constraints, not recall from the tier below (awssap, awsdop, faaatp); set its `caseShareMin` to 0.6 or more in
   `topics.json`. `check_facts.py` counts a case only when the stem names a person; where stems
   name none (cloud, engineering), settle the value before writing and never change it after a
   check fails (Dec 22 2026, gcpdevops: deferred; WORKFLOW.md, Open changes). At every level, no fact twice: no worked example of a formula on the sheet, no fact that restates part of another,
   its mirror case, or what follows once its limit is passed.
4. **It is the field's settled rule, not one study's result** (one incident story,
   one article's data table or example figure), and no
   ranking ('most often found', fltlsae) or claimed share or percentage, even from a review ("up to 80% of wear", "about half of
   patients").
5. **It is stable and single-valued.** Facts that change (cloud limits, product defaults) are
   checked against the current official page and dated. A feature with an announced retirement
   date, and the migration steps away from it, stay off the sheet (Dec 22 2026, sc401: 5 cuts). Facts that vary by maker, state or
   source are left out or carry the source in the fact ("NHTSA: up to 5 minutes"); the tag field
   alone does not count. Resolve conflicts against the controlling authority or omit the fact.
   For a manual-specific practice tested by the exam, name the applicable manual in the fact
   and stem ("S-12 guide: ..."). Never present outdated manual guidance as law.
   Never a universal rule: a maker's limit, one insurer's policy figure or class label (sgcomgi:
   naming the insurer in the stem does not make it exam content), one manual's label, classification, rule of thumb or preferred technique (a knot, a riding or braking style: nobat, nomc), even with the manual named unless the exam is set from it (Dec 10 2026, cosmoinstructor: BLM, NHI, Idaho POST; coa), another service's practice, orders or gear (Dec 22 2026, uscgab, uscgoiler: Navy-manual names, limits and intervals cut from Coast Guard exams), one contract's specification, or
   another country's glossary term or authority. A threshold, cut-off, age band or time range that
   standard texts give differently (cold shock, night vision, a historical period) fails unless the
   fact names its source (9 exams; last huvadasz). Check every edition for superseded rules or
   figures (coa: 1997 E/M history counts, replaced 2021). Could a candidate taught from another standard text dispute it?

Then read the sheet once with each fact's subject covered: any fact you could guess goes. Run
`python3 -I tools/fastbuild/check_facts.py tools/next100/<id>` until it passes, and stop.
The fact gate (a fresh reader) then returns the facts to cut. Write questions only after it passes.

**Topic plan, for every exam** (Dec 6 2026, fnp: a bank with no asthma question passed every gate).
Write `topics.json` before researching (model: `tools/next100/fnp/topics.json`): the topics the
outline and the job cover, with questions per topic, and `TOPICS` in `facts.py`. When the outline lists tasks
or domains, not subject matter, take the topics from the handbook or standard text it names.
Every topic gets three or more facts, two of them rules the candidate applies at work, so cuts
cannot empty it (nabnha, cpo). A fact carries two questions, so a topic also needs half its `min`
in facts plus one spare; a topic the sources give fewer facts gets a lower `min` in the plan,
before the gate, never after (Dec 21 2026, cfer: deferred, a topic with 2 facts and a `min` of 6).
Count again after the gate: a topic the cuts left without a spare gets a top-up through the gate
before any question is written, because a fix-time replacement needs an approved fact of the same
topic that no question uses (Dec 22 2026, uscgab: deferred on one item; engine order telegraph
kept 2 facts for 3 questions at a `min` of 3, and the only unused fact was another topic's).
A common topic whose first source will not open
gets another official source, never a silent drop; if none opens, return failed.

**Soft subjects** (Dec 6 to 7 2026: cosmoinstructor, coa, nycfood, sgsecurity). Teaching,
communication, history taking, patient instructions, hygiene, safety and guard duties, room or
stock management, and the ethics, conduct, harassment, consent, disclosure and fraud parts of a licence
exam (Dec 22 2026: onmortgage; careco, 36 of 40 cuts common sense; cfer, deferred on 4 harassment
items; take who must give what to whom, by when and above which amount, never whether it is
allowed, whether consent is needed or what counts as misconduct) are
mostly common sense or one manual's model. Draft these categories
first, from the text the exam owner names. Use settled distinctions people mix up (reliability or validity) and case rules. If one cannot reach its count, return failed early; never
fill it from a neighbouring trade.

**Replacing cut facts**: drop a cut fact rather than replace it while the category still meets the 60% count. A
replacement is a number, role or case rule from a source already read, never a new definition or
theory, checked against all five tests and against every reason the gate gave in round one, and
never a cut fact brought back reworded, split or merged (Dec 10 2026: fltlsae, huvadasz, coa and
cosmoinstructor all deferred on such top-ups). It takes a new id, never a cut fact's, and is in
FACTS, EVIDENCE and TOPICS before the gate reads it (Dec 22 2026, uscgab: F191 and F192 were
gated while only `sources.md` held them, then the ids went to other facts). The gate's last round drops what still fails;
only a category under its count or an empty topic defers the exam.

## 3. Spec
Categories from the official outline, per-test counts scaled to 50 (largest remainder), pool 4x.
Format facts (count, time, pass mark, booking, retakes) go in `facts`, `landing` and FAQs, never
in questions. A scaled cut score (Dec 13 2026, pangfweng: 860 on a 300 to 1000 scale) is
stated as the owner states it, scale included; `passPct` follows the awsdea convention (cut over
the top of the scale), and `sources.md` records the conversion. Landing copy: say what Tigertest adds; never claim everything is free, never
guarantee a pass, never state a fee or figure not from the owner.

- **Theme colour** (Dec 12 2026: the scaffolder moved 4 of 5 taken hues by 50 to 60 degrees). Pick a colour dark enough for white text, then
  check it is free before you write `theme`. Taken means another theme within 8 degrees of hue,
  under 15 apart in saturation and under 8 apart in lightness. This prints the clashing themes, or
  `free`, for hue 44, saturation 80, lightness 14:
  ```bash
  python3 -I -c "import re,sys;h,s,l=map(float,sys.argv[1:4]);c=open('app/globals.css').read().split('/* Dark mode.')[0];print([m[0] for m in re.findall(r'\[data-theme=\"([^\"]+)\"\]\s*\{[^}]*?--brand:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%',c) if min(abs(float(m[1])-h),360-abs(float(m[1])-h))<=8 and abs(float(m[2])-s)<15 and abs(float(m[3])-l)<8] or 'free')" 44 80 14
  ```
  Change the saturation or lightness first, then the hue by a few degrees, until it prints `free`.
- **Search aliases** (Dec 12 2026, pl300 took "data analyst certification" from dataplus). Before you write `catalog.aliases`, run every
  generic phrase in the title and the aliases (everyday words with no exam code or owner name)
  through the current search:
  ```bash
  node -e 'require("tsx/cjs");const {searchAllTests}=require("./lib/testSearch.ts");console.log(searchAllTests(process.argv[1],"US").hits.slice(0,3).map(h=>h.key))' "data analyst certification"
  ```
  When another exam comes first, leave that phrase out of the aliases. The exam code and the
  owner's name carry the exam's own searches.
  Run every `searchCases` phrase the same way, and the catalog blurb too: its words also match. A search
  case names the exam (code, owner or full title), and a blurb avoids a bare word that a state
  exam uses (life, health, property, real estate) where another word says the same.

## 4. Questions: `q_<segment>.py`, from the fact sheet only
```python
Q = [
    ("Stem ending in a question mark?", "key", ["wrong 1", "wrong 2", "wrong 3"], "Why the key is right. Why the tempting wrong one is wrong.", "F012 HSE L74 para 81"),
]
CHECKS = [(24 / 6, 4)]  # optional early check, before final evidence verification
```
The fifth field is the source tag: the fact id first, then the sources.md section, document and
paragraph the key rests on. Every key is one approved fact. The wrong options come from the same sheet where possible: the neighbouring
number, the step before or after, the rule for the other case, the other role's duty.
Never answer from memory.
The builder puts the key in slot i % 4, so letters balance themselves. Write the key FIRST, short,
then three wrong options of the same shape and length.

- **Plain words**: a learner gets every stem and option on the first read. Ask directly ("What
  does loss measure?"), never by category label ("Which landscape component is that algorithm?",
  "What distinguishes X?"). Options name a thing or action, not a nominalised category.
  Keep exam terms, cut filler. Fix a cue or echo by changing distractors, never by abstracting.
  Examples: `.claude/skills/exam-bank/references/plain-language.md`. Whole sentences.
- **One reading per stem** (Dec 6 to 7 2026: accama, carssteam, sgcomgi, flpersonal): the stem
  names what it asks about, never "the two" things only the options name or an unclear "it". Give
  each quantity its own clause. Cut any qualifier that needs a second read. A case that needs more
  than two condition sentences gets simpler facts, not a longer stem. Options too: when two-part
  options need a second read, move one part to the stem (Dec 22 2026: dp600, awsdop).
- **The stem states every condition the key depends on** (Nov to Dec 2026 audit): the Act or
  standard, the jurisdiction, the version in force, the deciding detail of the case. A key that is right
  "usually" is a second defensible answer.
  For any key from a law, regulation or policy, reread the whole clause and the rules that override
  it. Fact and stem name the case (line of business, ordinary season, transport or storage) and rule
  out each exception, local variation or extension that would change the key or make a wrong option
  right, in one short clause (Dec 7 to 10 2026, 9 exams; last flcam, cble, huhorgasz).
- **Fact and key say what the source says**, no wider, narrower or stronger ('reduced ability',
  not 'loses the ability') (Dec 7 to 10 2026, 9 exams; last fltlsae, flcam, huhorgasz): keep its
  conditions, check each direction word against the page, never call one of two methods the rule.
- **Stems** 12 to 18 words median, no made-up scenario around a plain fact, no stacked qualifiers.
  Over 20 the site check fails, and `check_bank.py` prints PASS whatever the length, so run
  `python3 -I tools/check_stem_length.py <bankFile>` after the write and after every fix round and
  read the median (Dec 22 2026, personallines: passed every gate at 27, then taken out).
  When the real exam is built on cases (clinical exams), 60% or more are short cases whose details
  decide the answer, median 16 to 20 words; set `caseShareMin` in `topics.json`.
- **Options** are bare noun or verb phrases (20 to 35 chars average; facts 1 to 3 words). Under a
  quarter may start with The/A/An.
- **Key length spread**: over the whole bank the key is the longest, second, third and shortest
  option each 15% to 35% of the time (check_bank enforces it). Do not trim keys short or pad
  them; write each distractor to a random length near the key's. A qualifier on the key means a
  qualifier on a distractor.
- **Applied stems**: at least 15% of stems are a short case, a calculation, or a NOT/EXCEPT/first-step
  item.
- **No repeats**: each concept at most twice, a key text at most 3 times, no near-duplicate stems. Two questions on one fact ask different things: neither is the
  other reversed or states the other's answer (Dec 7 2026, hazwoper).
- **Scope**: only what sources.md puts in scope, never a neighbouring syllabus.
- **Key never echoes the stem**: if a stem word, its synonym (lowest and minimum) or a stem number
  (day 30, a 30-day key) appears in the key, reword, or use it in wrong options too (cfer). In a product exam the echo is the feature word (handler, playbook, cache, a field
  name): put it in all four options or in none, and never make the key the one option that says
  "all" or "any" against three narrow ones (Dec 21 2026, fortianalyzer: deferred with 12 cues
  after 3 rounds).
- **Exactly one defensible answer** (Dec 6 2026, 3 exams): a numeric distractor never
  overlaps the key's range or sits within rounding of it; no two options a source could both
  support; no distractor that is a real practice,
  technique or cause another text teaches (3 exams). A distractor from the same law or sheet is
  checked against the stem: not another item on the same list, nor true under a neighbouring
  section or an older or newer version (Dec 8 to 10 2026: nobat, nojeger, flcam, cble). For "first step"
  items and wherever figures or guidance differ by source or version, name the source in the
  stem (ncle, nbefuneral). When the key follows the current source and older teaching differs
  (a changed label, dose rule or guideline), name the source and its year in the stem ("Per the
  current FDA label (2026)") (Dec 12 2026, pmhnp TRT-012: a blind reader used the older teaching).
  A menu, ribbon or button location in software is a fact that changes and that readers recall
  differently: ask what the feature does, or check the location on the maker's current page and
  name the version in the stem (Dec 12 2026, pl300: theme import, Design or View ribbon).
  A default that a setting changes: say in the stem that the setting is not used ("the job sets
  no additional options") (Dec 12 2026, awsdea OPS-044: two blind readers recalled the opposite
  default). A word that everyday speech uses loosely (homonym for homophone) appears in the fact
  and the stem in its strict sense only (Dec 12 2026, parapro RIN-019).
  A figure that another common text gives differently (a burns fluid rate of 3 or 4 mL, a load
  restraint of the whole weight or 0.8 of it, a scan time, an age cut-off) gets its source named
  in the stem when the item is written, not at fix time: in 4 of 5 exams on Dec 12 2026 a blind
  reader picked the other text's figure (amccat, ukcpc2, cam1, hkiiqe2).
  When the source gives a figure for one group only (novice, intermediate or advanced lifters;
  adults; one exam version), name that group in the stem and the fact. Otherwise an option meant
  as wrong is right for another group (Dec 12 2026, issacpt: ACSM 2009 rest and lifting speed).
- **Name the rule set and the group** (Dec 12 2026, ukcpc2, cam1): where one country has two rule
  sets for the same job (GB domestic and assimilated drivers' hours; the Working Time Regulations
  1998 and the Road Transport (Working Time) Regulations 2005), every stem and its fact name the
  set. Where a rule covers one group only (new residents, not visitors; a crew driver, not a solo
  driver), the stem names that group; so do the International or Inland Rules, a build date and
  a distance from land (Dec 22 2026, uscgab: 3 stems; uscgoiler: a key without its distance).
- **Distractors are plausible errors**: the adjacent number, the other standard's rule, the right
  step at the wrong time, the rule for the neighbouring case; never another kind of goal or thing
  than the key (Dec 22 2026: faaatp, dp700). Every option fits the stem's actor, product and
  category: when only the key does (the one reporting body, the one service the stem names, the
  one option that does the asked thing), the other three are dismissed unread (Dec 22 2026:
  uscgab, awsdop, dp600, faacfii, sc401). No strawmen, no "All/None of the above", no "Both A and B".
- **No answer patterns**: for "report / tell the supervisor / stop / call 911" type principles,
  make the safe move wrong in at least a third of items that offer it, and give a wrong option the
  same move with wrong timing, person or scope. Never reuse a key word for word in a category.
- **Giveaway shapes to avoid** (worst in ethics, conduct and judgement exams):
  - the key is the only professional, ethical or sensible-sounding move ("explain the limit",
    "consult the client") while the others are rude, careless or illegal;
  - the key is the only hedged, moderate or two-part option ("only what is necessary", "yes, if
    fully informed") against flat extremes ("never", "always", "without any explanation");
  - the key is the only option that defers to an authority (the manufacturer's instructions, a
    regulator, the standard), or the only safe, middle-ground, thorough or most complete one (a stopping rule
    that waits for a result, the one mechanism among bare claims), or the end of a scale (the most
    frequent, the most inclusive, the largest figure: uscgab). Give the authority, the thorough form or the extreme to two
    options and ask which instruction or figure. A yes or no verdict with unsafe wrong options,
    and a "why" or "what happens if" stem whose key is the everyday-sense purpose or result, are
    cued by nature: ask for the limit, time, step or who, from a number, sequence or role fact
    (Dec 21 2026, cfer, onmortgage);
  - the key is the odd one out by kind (the one person among organizations, the one routine
    item among big decisions, the one narrow source among broad ones, the one local body
    among outside ones or general item among specific ones (cfer), the one value in seconds), or by
    form (one Set among three Add, the one Deny, one interactive run among unattended ones: awsdop, dp700). Fact versus opinion items make the key the odd one out
    by nature: give all four options one frame with checkable describing words, so only the
    judgement word differs (Dec 12 2026, csetms PED-011, parapro RCS-038, RCS-041);
  - the key is the meeting point: each wrong option changes one element of the key, so the key
    shares the most words with the other three (Dec 12 2026, 4 of 6 exams: ftcegk RKI items,
    calrbs LAW-012, LAW-031). When an answer has two elements (who and when, the rule and its
    limit), build the options as a 2 by 2 grid of two independent elements, so each element value
    appears in exactly two options: A1 B1, A1 B2, A2 B1, A2 B2. Over the bank the key sits in
    each corner in turn, not always the narrowest or strictest, and in options that list items
    every item appears in the same number of options (cfer). A grid works only when neither
    element can be guessed alone: if common sense or the stem settles one half, or only the key
    joins both stem conditions, choose other elements (Dec 22 2026: uscgab, sc401);
  - the key is the only plain option: every wrong option carries "only", "only if", "never", "no others"
    or another limit, or the key is the only lenient (or only strict) option among the four (Dec 12
    2026, calrbs: 11 items). Split such
    conditions two and two: two options with a limit and two without, two lenient and two strict.
  - in a math exam, the key is the only irregular-looking or longest number (Dec 12 2026,
    clepalg NUM-002: the one non-repeating decimal among short rational ones). Give the key a
    wrong twin of the same length and look, such as a repeating decimal of the same digits, and
    show enough digits that the pattern of each option cannot be read two ways.
  - the stem hands over the answer (Dec 22 2026: awsdop, faaatp, dp700, faacfii, dp600, uscgab,
    sc401): the key is the only
    option using every number or name in the stem, the stem states the figure to compute from, the
    stem term is the key in other words ("one mildly rude remark", key "minor and isolated"; a NOT item
    whose other three options are the everyday meaning of the term: cfer) or by association (endurance, minimum fuel flow, the order
    "Hold" for cannot slip, clockwise for right-laid), the term's own name
    pictures the answer (fishhooks, topping lift, bake time, Keep duplicates, a hook name that
    gives its place in the order): ask its limit, case or exception, not what it is or does; or plain logic settles it
    ("a role cannot grant above itself", "Viewer is read-only"). Give each stem value to two
    options, and ask the case that logic does not settle.
  Make at least two wrong options sound as reasonable: a wrong rule, the right move with the wrong condition or scope.
- **Exceptions and limits as the source scopes them** (Dec 12 2026): before an item rests on an
  exception, read which paragraphs the exception names (caific RRS-007). When two passages of one
  source state an edge differently (auhr: "the same as, or heavier than", then "more than"), or a
  table gives a second figure in brackets (huvadasz GAZ-010: "4. (5.)"), no item may hang on that
  edge: use a figure clearly over or under it.
- **No repeated cue word across a pair of items on one fact** (Dec 12 2026, auhr VEH-007 and
  VEH-008): when the rule is "half", put it in no option, ask for the figure, and give every
  option the same shape (verdict, the figure, a limit).
- **Check the rebuilt item after a replacement** (Dec 13 2026, fdnyf02 and faaamg): read stem,
  key, wrong answers and explanation together beside the cited passage.
  Keep at least two options in the same plausible group when the others would all be dismissed
  for the same reason, such as three immediate errors against one long-term policy.
- **Check that a cited section is in force** (Dec 15 2026, accalw): ORG-031 was keyed on Companies
  Act 2006 s 22(2), which was never commenced. Before a law fact goes on the sheet, read the
  section's commencement note on the official text, not only its wording.
- **Rule out the other option the rule also fits** (Dec 15 2026, accalw SAL-036): when a second
  option shares the keyed feature (EXW and FOB buyers both contract carriage), name the exception in
  the stem or pick a feature only the key has. A duty owed to one person but carried out through
  another (disclosure to a buyer, sent to the buyer's agent) never has both as options (Dec 22 2026,
  careco REP-017).
- **One `Q = [` list per q file** (Dec 15 2026, accalw): fixers left earlier copies of the list
  above the live one. Edit the list in place.
- **Fixes use the approved sheet**: a replaced item takes another approved fact, never one made up
  at fix time. An item the novice or blind read flags in two rounds is not reworded a third time:
  replace it with a question on an unused approved number, sequence or role fact of its category
  and topic (Dec 22 2026, 4 exams deferred; last uscgoiler). Never fill a topic from another topic's fact.
- **Stem and options match in kind**: a stem asking for a job gets jobs, not objects; "per session"
  stems do not get "a day" options.
- **No option set shared between questions.**
- **Never point at options by position** ("the last one", "Choice B"): the app shuffles them.
- **Never ask about the test itself** (count, pass mark, time, booking, retakes).
- Explanations 1 to 3 sentences; cite standards by name, not paragraph unless checked.
  An explanation claims no more than its source says: no "always", "never", "every" or extra
  figure, and a main rule with a legal exception is called the main rule (nodrosje).

## 5. Check as you go
After writing each category, reread only its option lists, stems covered. Any item where you
can still spot the key (one of the giveaway shapes above) gets rewritten before you move on.
When the whole bank is written, scan every option list once for the two Dec 12 2026 shapes: the
key sharing the most words with the others, and limit words ("only", "never", "must", "unless")
on three options but not the key, or on the key alone. Then run:
```bash
python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --category <key>
```
WARN lines are noisy on one category: fix if cheap. When all categories are written:
```bash
python3 -I tools/check_sources.py <id> --new
python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --require-facts
```
Fix until it prints `ALL PASS`. Fix keys by shortening, never by padding distractors.
After the final blind read, a separate collector records passages and calculations for the
finished bank. The independent evidence reader must be able to reproduce each calculation
in the answer and explanation, including units and rounding. Keep all inputs available.

Every rewrite is a new item. On Dec 13 2026 the attheorie and cacsc2 rewrites brought new cues three
rounds running. So after any fix,
reread the changed items options-only before their blind reread, and stop at round 4: tag what is
left and name it in the PR. On a retry, top up the fact sheet and pass the fact gate before you
write or change a single question, even when the old bank is still on disk.

Then make the reviewer files (the reviewers never see the bank):
```bash
python3 -I tools/blind_answers.py make <bankFile> /tmp/fastbuild/<id>/blind
python3 -I tools/options_only.py make <bankFile> /tmp/fastbuild/<id>/opts
```

## Native-language exam (the spec has `language`)
The bank is written in the exam's language from the start, never translated from English.
- **Sources**: read the official documents in their own language (the law, the exam regulation,
  the authority's handbook) and quote titles and section numbers as they are written there.
  `sources.md` itself stays in English. An English summary of a foreign rule never confirms a key.
- **Questions**: stems, options and explanations all in the exam's language, in the wording the
  real exam and its law use (the statutory term, not a calque from English). Address the reader
  the way the real paper does (German "Sie"), with correct spelling: umlauts, ß, accents and the
  language's own quotation and decimal style ("6,5 mm", "1.000 J"), typed as UTF-8.
- **Every rule in sections 2 and 4 still holds** in that language, including no "all of the above"
  ("Alle Antworten sind richtig", "toutes les réponses"). Length limits scale per language.
- **Applied stems** count as a number, a case sentence before the question, or a negative or
  first-step item in that language ("nicht", "zuerst").
- **Spec**: fields in `tools/fastbuild/SPEC.md`, "Native-language exams"; copy the shape of
  `tools/fastbuild/example.native.spec.json`. `catalog`, `facts`, `shareCard` and
  `blueprintComment` stay English; the rest is in the exam's language, with `english` names.
- The landing follows section 3; the brand is "Tigertest". Section 5 is unchanged.

## Return
Two stops, because the fact gate sits between them:
- After section 2: `facts: <id>` with the fact count per category and check_facts PASS; or
  `failed: <id>: <why>` (no official source, duplicate).
- After section 5: `built: <id>` with the bank path, ALL PASS (with `--require-facts`) and the
  two review dirs; or `failed: <id>: <why>`.
