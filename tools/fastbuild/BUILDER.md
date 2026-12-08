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
- Fetch the exam owner's own documents: current outline or blueprint with weights and revision
  date, candidate handbook (questions, time, pass mark), the law, standard or manual it points to.
  Check the owner's news page for a newer outline.
- **Searches are shared by the whole run**: keep to your prompt's cap and follow links from pages
  you open. After the outline, find one source for every paper and large topic, the hardest to
  find first (service and communication before the law), before a second for any (Dec 7 to 8
  2026, hutruck, nodrosje: deferred, part of the outline had no source).
- Every fact in a question traces to a primary source you read. Prep sites, forums and AI answers
  never confirm a fact. Never use official sample, past or commercial questions, even reworded.
- Skip what changes often or is disputed (fees, fines, indexed amounts, office-holders, pending
  reforms). State or provincial rules are "varies by state" in stem and key, never one state's.
- `sources.md`: a line that every question is original; sections for outline, format, law or
  standards; each source as title, full https URL, "fetched YYYY-MM-DD", what it gave; what could
  not be confirmed; what was left out.
- **If no official outline, handbook or primary law can be fetched, stop and return
  `failed: <why>`.**
- **A test with no right answers is not built** (Dec 6 2026, postal474): a personality,
  situational-judgement or work-style assessment, or a practical-only test. Return
  `failed: no keyed answers`. A site that blocks automated reading or needs a login is
  `failed: blocked: needs <document>`, never a bank from memory (acsmcpt, nicetfa1).
- **Same exam under another name.** If the owner's exam is the same paper as one Tigertest already
  has, return `failed: duplicate: <existing id>`.
- **Copies of official documents** (a handbook hosted by a training provider) count only when
  they are the owner's document word for word; record the owner, issue and date beside the URL.
- **One jurisdiction at a time.** A national course with state rules tests the national content.
  A state figure goes in only with the state named in the stem, and only when that state's
  course teaches it.

## 2. Fact sheet: `facts.py` (before any question)
```python
FACTS = [
    ("F001", "CPR", "number", "Adult chest compressions are 5 to 6 cm deep.", "RCUK 2025 adult BLS"),
]
```
Fields: id, the category's segment, type (number, sequence, role, rule, condition, sign,
definition), the fact as one plain sentence, and its source tag. Each fact carries at most two
questions, so `check_facts.py` needs 60% as many facts per category as its pool. Write 75%, so cuts
need no replacements. A category with a pool of 12 or fewer gets as many facts as its pool
(Dec 7 2026, coa: deferred one short). Definitions are at most 30%: test what people do, not
what words mean. Mix the types.

**The level test.** Every fact must pass all five, or it is not on the sheet:
1. **A trained candidate knows it and an untrained adult would get it wrong.** If the sensible,
   safe or compliant answer is the fact ("they must be trained", "as soon as possible", "follow
   workplace policy", "call for help"), it tests nothing. Look for the number, the distance, the
   time, the order of steps, who does what, which rule fits which case. Shapes cut most: arithmetic where
   the fact gives every number (test the rate, not 5% of 800); a meaning the name gives away
   ("annual" inspection, double block and bleed, test-retest, batch cost); the only sensible
   order (order, goods, invoice); a fact that states its own reason; the compliant or fair
   answer (report to HMRC, disclose the charge, deduct salvage from a claim).
   Keep a named term only when its everyday meaning would mislead. Lay first aid, public safety
   advice, school biology and patient leaflets fail too, as do a duty the title gives away, a list whose every item is a sensible inclusion, visible damage that takes gear out of service, a ban on something plainly unfit, and the
   cautious step itself (discard it, change it): test the limit that triggers it. In licence and
   civics exams, so do the considerate or humane act, an obvious ban and what any resident knows
   (parliament passes laws); test who yields, the distance, the exception (Dec 6 to 8 2026,
   25 exams; last nojeger, nodrosje).
2. **The candidate uses it on the job or in the real exam.** Not a regulation, clause, part or
   unit number, a course code, an appendix letter, an accreditation date or a document's history.
3. **It is at the candidate's level, neither above nor below.** A course for workers tests what
   the worker does, not figures for planners, designers or approvers (notice periods,
   traffic-volume thresholds, approval lead times, equipment specs), nor for makers, installers,
   the employer or the insurer (proof tests, design dimensions, spacing and siting distances,
   labelling, records, notices, form filing), nor deadlines and limits that bind an authority,
   doctor or court, nor rules for a class the licence does not cover
   (Dec 7 to 8 2026, 11 exams; last nojeger, nodrosje).
   A professional or expert exam tests choices between workable designs under two or more
   constraints, not recall from the tier below (awssap); set its `caseShareMin` to 0.6 or more in
   `topics.json`. At every level, no fact twice: no worked example of a formula on the sheet, no fact that restates part of another,
   its mirror case, or what follows once its limit is passed.
4. **It is the field's settled rule, not one study's result** (one incident story,
   one article's data table or example figure), and no
   claimed share or percentage, even from a review ("up to 80% of wear", "about half of
   patients").
5. **It is stable and single-valued.** Facts that change (cloud limits, product defaults) are
   checked against the current official page and dated. Facts that vary by maker, state or
   source are left out or carry the source in the fact ("NHTSA: up to 5 minutes"); the tag field
   alone does not count. When two official sources disagree, leave it out, unless one is the
   manual the exam is set from: then fact and stem name that manual ("S-12 guide: ..."), also
   where a national code or agency may differ (NFPA 25, USDA).
   Never a universal rule: a maker's limit, one insurer's policy figure or class label (sgcomgi:
   naming the insurer in the stem does not make it exam content), one manual's label, classification, rule of thumb or preferred technique (a knot, a riding or braking style: nobat, nomc), one contract's specification, or
   another country's glossary term or authority. A threshold, cut-off, age band or time range that
   standard texts give differently (cold shock, night vision, a historical period) fails unless the
   fact names its source (8 exams; last nobat, nosamfunn). A figure from an edition over five years old is checked against the
   owner's current page. Could a candidate taught from another standard text dispute it?

Then read the sheet once with each fact's subject covered: any fact you could guess goes. Run
`python3 -I tools/fastbuild/check_facts.py tools/next100/<id>` until it passes, and stop.
The fact gate (a fresh reader) then returns the facts to cut. Write questions only after it passes.

**Topic plan, for every exam** (Dec 6 2026, fnp: a bank with no asthma question passed every gate).
Write `topics.json` before researching (model: `tools/next100/fnp/topics.json`): the topics the
outline and the job cover, with questions per topic, and `TOPICS` in `facts.py`. When the outline lists tasks
or domains, not subject matter, take the topics from the handbook or standard text it names.
Every topic gets three or more facts, two of them rules the candidate applies at work, so cuts
cannot empty it (nabnha, cpo). A common topic whose first source will not open
gets another official source, never a silent drop; if none opens, return failed.

**Soft subjects** (Dec 6 to 7 2026: cosmoinstructor, coa, nycfood, sgsecurity). Teaching,
communication, history taking, patient instructions, hygiene, safety and guard duties and room or
stock management are mostly common sense or one manual's model. Draft these categories
first, from the text the exam owner names. Use settled distinctions people mix up (reliability or validity) and case rules. If one cannot reach its count, return failed early; never
fill it from a neighbouring trade.

**Replacing cut facts**: drop a cut fact rather than replace it while the category still meets the 60% count. A
replacement is a number, role or case rule from a source already read, never a new definition or
theory, checked against all five tests. The gate's last round drops what still fails;
only a category under its count or an empty topic defers the exam.

## 3. Spec
Categories from the official outline, per-test counts scaled to 50 (largest remainder), pool 4x.
Format facts (count, time, pass mark, booking, retakes) go in `facts`, `landing` and FAQs, never
in questions. Landing copy: say what Tigertest adds; never claim everything is free, never
guarantee a pass, never state a fee or figure not from the owner.

## 4. Questions: `q_<segment>.py`, from the fact sheet only
```python
Q = [
    ("Stem ending in a question mark?", "key", ["wrong 1", "wrong 2", "wrong 3"], "Why the key is right. Why the tempting wrong one is wrong.", "F012 HSE L74 para 81"),
]
CHECKS = [(24 / 6, 4)]  # optional: recompute every calculated key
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
  Keep exam terms, cut filler. Fix a cue or echo by changing distractors, never by making wording more abstract.
  `.claude/skills/exam-bank/references/plain-language.md` has examples. Write whole sentences,
  no dropped articles or verbs.
- **One reading per stem** (Dec 6 to 7 2026: accama, carssteam, sgcomgi, flpersonal): the stem
  names what it asks about, never "the two" things only the options name or an unclear "it". Give
  each quantity its own clause. Cut any qualifier that needs a second read. A case that needs more
  than two condition sentences gets simpler facts, not a longer stem.
- **The stem states every condition the key depends on** (Nov to Dec 2026 audit): the Act or
  standard, the jurisdiction, the version, the deciding detail of the case. A key that is right
  "usually" is a second defensible answer.
  For any key from a law, regulation or policy, reread the whole clause and the rules that override
  it. Fact and stem name the case (line of business, ordinary season, transport or storage) and rule
  out each exception, local variation or extension that would change the key or make a wrong option
  right, in one short clause (Dec 7 to 8 2026, 6 exams; last nojeger, nodrosje).
- **The key says what the source says**, no wider and no narrower (Dec 7 2026,
  6 exams; last sgcomgi, flpersonal): keep the source's conditions, check each direction word (left or right,
  raise or lower) against the page, and never call one of two allowed methods the rule.
- **Stems** 12 to 18 words median, no made-up scenario around a plain fact, no stacked qualifiers.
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
- **No repeats**: each concept at most twice in the bank, never the same key text more than 3 times,
  and no near-duplicate stems. Two questions on one fact ask different things: neither is the
  other reversed or states the other's answer (Dec 7 2026, hazwoper).
- **Scope**: only test what sources.md says is in scope; do not drift into a neighbouring syllabus.
- **Key never echoes the stem**: if a stem word appears in the key, reword, or use it in wrong
  options too.
- **Exactly one defensible answer** (Dec 6 2026, 3 exams): a numeric distractor never
  overlaps the key's range or sits within rounding of it; no two options a source could both
  support; no distractor that is a real practice,
  technique or cause another text teaches (3 exams). A distractor from the same law or sheet is
  checked against the stem: not another item on the same list, nor true under a neighbouring
  section or after a later change (Dec 8 2026: nobat, nosamfunn, nojeger). For "first step"
  items and wherever figures or guidance differ by source or version, name the source in the
  stem (ncle, nbefuneral).
- **Distractors are plausible errors**: the adjacent number, the other standard's rule, the right
  step at the wrong time. No strawmen, no "All/None of the above", no "Both A and B".
- **No answer patterns**: for "report / tell the supervisor / stop / call 911" type principles,
  make the safe move wrong in at least a third of items that offer it, and give a wrong option the
  same move with wrong timing, person or scope. Never reuse a key word for word in a category.
- **Giveaway shapes to avoid** (worst in ethics, conduct and judgement exams):
  - the key is the only professional, ethical or sensible-sounding move ("explain the limit",
    "consult the client") while the others are rude, careless or illegal;
  - the key is the only hedged option ("only what is necessary", "yes, if fully informed")
    against flat extremes ("never", "always", "without any explanation");
  - the key is the odd one out by kind (the one person among organizations, the one routine
    item among big decisions, the one narrow source among broad ones).
  Make at least two wrong options sound as reasonable: a wrong rule, the right move with the wrong condition or scope.
- **Fixes use the approved sheet**: a replaced item takes another approved fact, never one made up
  at fix time.
- **Stem and options match in kind**: a stem asking for a job gets jobs, not objects; "per session"
  stems do not get "a day" options.
- **Every question its own options**: no option set shared between questions.
- **Never point at options by position** ("the last one", "Choice B"): the app shuffles them.
- **Never ask about the test itself** (question count, pass mark, time, booking, retakes).
- Explanations 1 to 3 sentences, cite standards by name, not paragraph number, unless checked.
  An explanation claims no more than its source says: no "always", "never", "every" or extra
  figure, and a main rule with a legal exception is called the main rule (nodrosje).

## 5. Check as you go
After writing each category, reread only its option lists, stems covered. Any item where you
can still spot the key (one of the giveaway shapes above) gets rewritten before you move on.
Then run:
```bash
python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --category <key>
```
WARN lines are noisy on one category: fix them if cheap. When all categories are written:
```bash
python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --require-facts
```
Fix until it prints `ALL PASS`. Fix keys by shortening, never by padding distractors.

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
  language's own quotation and decimal style ("6,5 mm", "1.000 J"). Type the
  characters (UTF-8), never escape or strip them.
- **Every rule in sections 2 and 4 still holds** in that language, including no "all of the above"
  ("Alle Antworten sind richtig", "toutes les réponses"). The validator scales length limits per language (German options may run about 30%
  longer than the English range).
- **Applied stems** count as a number, a case sentence before the question, or a negative or
  first-step item in that language ("nicht", "zuerst").
- **Spec**: `language`, `locale` and `english` (English name, short name and full name ending
  "..., in German"); `name`, labels, set names, all of `copy` and all of `landing` in the exam's
  language; each category also gets `english`. `catalog`, `facts`, `shareCard` and
  `blueprintComment` stay English. Fields: `tools/fastbuild/SPEC.md`, "Native-language exams";
  copy the shape of `tools/fastbuild/example.native.spec.json`.
- The landing follows section 3 in that language; the brand is written "Tigertest".
  `check_bank.py` checks the bank in the spec's `language`; section 5 is unchanged.

## Return
Two stops, because the fact gate sits between them:
- After section 2: `facts: <id>` with the fact count per category and check_facts PASS; or
  `failed: <id>: <why>` (no official source, duplicate).
- After section 5: `built: <id>` with the bank path, ALL PASS (with `--require-facts`) and the
  two review dirs; or `failed: <id>: <why>`.
