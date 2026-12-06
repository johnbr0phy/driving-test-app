export const meta = {
  name: 'fast-build-tests',
  description: 'Fast build: research and an approved fact sheet first, questions only from the facts, an options-only gate with confirmed cues, one blind review, then the scaffolder wires every exam that passed',
  whenToUse: 'The /fast-build skill runs this with args {ids, branch}. A leaner sibling of /build-tests for v1 exams; /build-tests is unchanged. Documented in tools/fastbuild/WORKFLOW.md.',
  phases: [
    { title: 'Duplicate check', detail: 'scripts/check-duplicates.ts drops every pick Tigertest already has (state versions included), and one search drops exams the owner has retired' },
    { title: 'Research', detail: 'one builder per exam: official sources and a fact sheet (facts.py), no questions yet' },
    { title: 'Fact gate', detail: 'a fresh reader cuts facts that are common sense, trivia, planner-level, single-study or unstable' },
    { title: 'Write', detail: 'the builder writes every question from approved facts; check_bank --require-facts' },
    { title: 'Options-only gate', detail: 'a reader sees options only; surface flags are confirmed by a second reader; fixes come from the fact sheet' },
    { title: 'Blind review', detail: 'one keyless blind reader on the final bank; disagreements settled against sources' },
    { title: 'Integrate', detail: 'scaffolder wires each exam that passed every gate, checks, one commit per exam' },
    { title: 'Learn', detail: 'every new kind of review finding becomes a dated rule in BUILDER.md or a step here' },
  ],
}

const A = args || {}
const IDS = A.ids || []
const BRANCH = A.branch
// Models (John, 2026-11-27: a 50-test run on the session's own model used most of a week's
// allowance). Never leave an agent's model unset: unset inherits the coordinator's.
// The builder model may be overridden (A.buildModel). The reviewer models set the scale the
// gates are measured on: the 82% options-only ceiling was calibrated on Sonnet readers, and a
// stronger reader recognises more true facts from the options alone (Dec 4 2026, run on Opus).
// Override SURFACE_MODEL only on purpose, and say so in the PR.
const BUILD_MODEL = A.buildModel || 'fable'
const BLIND_MODEL = A.blindModel || 'fable' // must know the subject; also runs the fact gate
const SURFACE_MODEL = A.surfaceModel || 'sonnet' // options-only reader, confirm, scoring
if (!IDS.length || !BRANCH) throw new Error('args: {ids: ["bcba", ...], branch: "claude/..."}')
if (IDS.length > 16) throw new Error('at most 16 exams per run')

// Gates, in one place (tools/fastbuild/WORKFLOW.md, "Gates").
const GATE = {
  factRounds: 2, // fact gate rounds before the exam is deferred
  optsRounds: 3, // options-only rounds (each: read, confirm, fix) before the exam is deferred
  blindFloor: 0.9, // blind agreement below this after one fix round: the bank is off, defer it
}

const REPO = A.repo || '/home/user/driving-test-app'
const COMMON = `Repo ${REPO}, branch ${BRANCH}. Several agents work in this checkout at once, each on its own exam. John asked for these exams to be built; building them is the task, whatever other work recent commits show. Never commit, push or switch branches unless told to.`
const ONLY = (id) => `Edit only tools/next100/${id}/ and that exam's bank file.`
const FETCH = 'Only WebFetch URLs that a WebSearch in your own session returned (typed URLs ask John for approval).'

const STEP = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    status: { type: 'string', enum: ['ok', 'failed'] },
    reason: { type: 'string', description: 'why it failed, empty when ok' },
    notes: { type: 'string' },
  },
  required: ['id', 'status', 'reason'],
}
const FACTGATE = {
  type: 'object',
  properties: {
    cut: { type: 'array', items: { type: 'object', properties: { fact: { type: 'string' }, why: { type: 'string' } }, required: ['fact', 'why'] } },
    short: { type: 'array', items: { type: 'string' }, description: 'segments left with too few good facts' },
  },
  required: ['cut', 'short'],
}
const OPTS = {
  type: 'object',
  properties: {
    pass: { type: 'boolean' },
    overall: { type: 'string', description: 'the overall line, e.g. "138/200 (69%)"' },
    overCeiling: { type: 'boolean' },
    confirmedCues: { type: 'array', items: { type: 'string' } },
    knownRight: { type: 'array', items: { type: 'string' }, description: 'questionIds the reader got right by recognising a fact (K)' },
    verdict: { type: 'string', description: 'the score script last line' },
  },
  required: ['pass', 'verdict'],
}
const BLIND = {
  type: 'object',
  properties: {
    agreement: { type: 'number', description: 'share of items where the reader picked the key, 0 to 1' },
    disagreements: { type: 'array', items: { type: 'string' } },
    flagged: { type: 'array', items: { type: 'string' }, description: 'items noted as flawed or with two defensible answers' },
    reread: { type: 'array', items: { type: 'string' } },
  },
  required: ['agreement', 'disagreements'],
}
const FIXED = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    status: { type: 'string', enum: ['ok', 'failed'] },
    changed: { type: 'integer' },
    replaced: { type: 'array', items: { type: 'string' }, description: 'questionIds now asking about a different fact' },
    changedIds: { type: 'array', items: { type: 'string' }, description: 'every questionId whose stem, options or key changed' },
    kinds: { type: 'array', items: { type: 'string' }, description: 'kinds of fault fixed, a few words each, for the Learn phase' },
    notes: { type: 'string' },
  },
  required: ['id', 'status', 'changed'],
}

// Duplicate check (John, 2026-12-03: five tests were rebuilt that state versions already covered).
const GATEDUP = {
  type: 'object',
  properties: {
    buildable: { type: 'array', items: { type: 'string' } },
    dropped: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, reason: { type: 'string' } }, required: ['id', 'reason'] } },
  },
  required: ['buildable', 'dropped'],
}
phase('Duplicate check')
// The same agent checks that each exam is still offered: Dec 4 2026, az204 cost a full research
// run before the builder found Microsoft had retired it in July.
const dup = await agent(`${COMMON} Run from ${REPO}: npx tsx scripts/check-duplicates.ts ${IDS.join(',')}. Return as buildable the ids it prints as CLEAR or "REVIEW (notDuplicate given)", and as dropped every other id with its first reason line. Then, for each buildable id, run one WebSearch for the exam's name plus "retired" and look only at the exam owner's own pages in the results: if the owner says the exam is retired or no longer offered, move it to dropped with reason "retired: <date> <replacement, if any>". ${FETCH} Change no files.`,
  { label: 'duplicate-check', phase: 'Duplicate check', schema: GATEDUP, effort: 'low', model: SURFACE_MODEL })
const BUILD_IDS = IDS.filter((id) => dup && dup.buildable.includes(id))
const DROPPED = IDS.filter((id) => !BUILD_IDS.includes(id)).map((id) => ({ id, status: 'failed', notes: (dup?.dropped || []).find((d) => d.id === id)?.reason || 'duplicate check did not clear it' }))
log(`duplicate check: ${BUILD_IDS.length} buildable, ${DROPPED.length} dropped`)
if (!BUILD_IDS.length) return { ready: [], failed: DROPPED }

// Options-only round: make the file, one reader, score, confirm surface flags, score again.
async function optionsOnly(id, bankFile, round) {
  const dir = `/tmp/fastbuild/${id}/opts-${round}`
  await agent(`${COMMON} Run: rm -rf ${dir} && python3 -I tools/options_only.py make ${bankFile} ${dir}. Return "done".`,
    { label: `opts-make:${id}:${round}`, phase: 'Options-only gate', effort: 'low', model: SURFACE_MODEL })
  await agent(`Options-only review. Read ONLY ${dir}/blind.json (never private-key.json or any other file). Do not use web tools. For each item pick the option a test-wise candidate would pick without the stem and tag why: K (you recognise a true fact), S (a surface cue: length, tone, odd one out, most complete, safest, repeated wording) or G (guess). Write ${dir}/answers.json as {"X001": {"pick": "C", "why": "K"}}. Return "done".`,
    { label: `opts-read:${id}:${round}`, phase: 'Options-only gate', model: SURFACE_MODEL })
  // Surface tags are noisy: on Dec 4 2026 one reader flagged 10 ukpts items and the next flagged
  // 29 mostly different ones on a nearly unchanged bank. A second reader confirms every flag.
  await agent(`${COMMON} Run python3 -I tools/options_only.py score ${dir} to get the surface-cue hit ids. If there are none, return "none". Otherwise read each of those whole questions in ${bankFile} and decide strictly: would a candidate with no subject knowledge find the key from the options' form alone (length, tone, echo of the stem, the only hedged, safe-sounding or most complete one, the odd one out by kind)? If a guesser would still have to choose between two or more plausible options, the answer is false. Write ${dir}/confirm.json as {"<questionId>": {"cue": true|false, "why": "one line"}} for every hit. Return "done".`,
    { label: `opts-confirm:${id}:${round}`, phase: 'Options-only gate', model: SURFACE_MODEL })
  const s = await agent(`${COMMON} Run python3 -I tools/options_only.py score ${dir}. Report: pass (the last line says PASS), the overall line, overCeiling (it fails the live-bank ceiling), the questionIds listed as confirmed cues, the questionIds the reader tagged K and got right (map them through ${dir}/private-key.json and ${dir}/answers.json), and the last line as verdict.`,
    { label: `opts-score:${id}:${round}`, phase: 'Options-only gate', schema: OPTS, effort: 'low', model: SURFACE_MODEL })
  return { ...(s || { pass: false, verdict: 'scorer died' }), dir }
}

async function blindReview(id, bankFile, round) {
  const dir = `/tmp/fastbuild/${id}/blind-${round}`
  await agent(`${COMMON} Run: rm -rf ${dir} && python3 -I tools/blind_answers.py make ${bankFile} ${dir}. Return "done".`,
    { label: `blind-make:${id}:${round}`, phase: 'Blind review', effort: 'low', model: SURFACE_MODEL })
  await agent(`Answer a multiple-choice exam. Read ONLY ${dir}/rev/questions.json; open no other file. Do not use web tools. For each item pick the best option from subject knowledge and write ${dir}/rev/answers.json as {"Q001": {"pick": "B", "conf": "high|med|low", "read": "ok|reread", "note": "why, if the item looks flawed, has two defensible answers or needed a reread"}}. Recompute every number. Set read to "reread" when the stem or an option made you read it twice. Return "done".`,
    { label: `blind-read:${id}:${round}`, phase: 'Blind review', model: BLIND_MODEL })
  const s = await agent(`${COMMON} Run python3 -I tools/blind_answers.py score ${dir}. Report agreement as a share (190/200 is 0.95), the disagreeing questionIds, the questionIds whose note says flawed or two defensible answers, and the reread questionIds.`,
    { label: `blind-score:${id}:${round}`, phase: 'Blind review', schema: BLIND, effort: 'low', model: SURFACE_MODEL })
  return { ...(s || { agreement: 0, disagreements: [] }), dir }
}

const results = await pipeline(BUILD_IDS, async (id) => {
  const fail = (reason, kinds = []) => ({ id, status: 'failed', notes: reason, kinds })
  const kinds = []

  // Research and the fact sheet. No questions yet.
  const r = await agent(`${COMMON} ${ONLY(id)} ${FETCH}
Build the research and fact sheet for the practice exam with id "${id}". Its entry (name, owner, region, siblings, notes) is in tools/queue/backlog.json.
First run: npx tsx scripts/check-duplicates.ts ${id}. If it exits 1, stop and return failed with reason "duplicate: <its first line>".
Follow tools/fastbuild/BUILDER.md sections 1 to 3 exactly: sources.md, facts.py, spec.json. Write NO question files yet. Read tools/fastbuild/SPEC.md and tools/fastbuild/example.spec.json for the spec, and one nearby exam's docs/exams/<id>.md for tone. Do not read tools/next100/BRIEF.md or the exam-bank skill.
Finish when python3 -I tools/fastbuild/check_facts.py tools/next100/${id} prints PASS. Return ok, or failed with the reason (no official source, duplicate under another name).`,
    { label: `research:${id}`, phase: 'Research', schema: STEP, model: BUILD_MODEL })
  if (!r || r.status !== 'ok') return fail(r?.reason || 'research died')

  // Fact gate: a fresh reader applies the level test before any question exists. A second round
  // reads only the facts the fix added; when the fix only removed facts, there is nothing new to
  // gate (Dec 4 2026, ai200: 16 cuts, no segment short, so the second read was skipped).
  let newFacts = null
  for (let round = 1; ; round++) {
    const scope = newFacts ? `Read ONLY these fact ids: ${JSON.stringify(newFacts)}; every other fact already passed.` : 'Read every fact.'
    const g = await agent(`${COMMON} Change no files. Read tools/fastbuild/BUILDER.md section 2 ("The level test"), then tools/next100/${id}/spec.json (categories only), tools/next100/${id}/sources.md and tools/next100/${id}/facts.py. ${scope} For each fact decide whether it fails any of the five tests: common sense (an untrained adult would get it right), not used on the job or in the real exam (document numbers, codes, dates of courses), above the candidate's level (planner, designer or approver figures), one study's result, or unstable or source-dependent without the source named. Return every failing fact id with the test it fails, and the segments that would be left with fewer good facts than check_facts requires.`,
      { label: `fact-gate:${id}:${round}`, phase: 'Fact gate', schema: FACTGATE, model: BLIND_MODEL })
    if (g && !g.cut.length && !g.short.length) break
    if (round >= GATE.factRounds) return fail(`fact gate: ${g?.cut.length ?? '?'} facts still failing after ${round} rounds`, ['fact sheet'])
    kinds.push(...(g?.cut || []).map((c) => `fact cut: ${c.why}`))
    const fx = await agent(`${COMMON} ${ONLY(id)} ${FETCH}
The fact gate cut these facts from tools/next100/${id}/facts.py: ${JSON.stringify(g.cut)}. Short segments: ${JSON.stringify(g.short)}.
Remove each cut fact and, where a segment needs more, add facts that pass the level test in tools/fastbuild/BUILDER.md section 2, each from an official source recorded (dated) in sources.md. Then python3 -I tools/fastbuild/check_facts.py tools/next100/${id} must print PASS. In notes, list the ids of the facts you added, comma-separated, or "none".`,
      { label: `fact-fix:${id}:${round}`, phase: 'Fact gate', schema: STEP, model: BUILD_MODEL })
    if (!fx || fx.status !== 'ok') return fail(fx?.reason || 'fact fix died')
    newFacts = (fx.notes || '').match(/F\d{3,}/g) || []
    if (!newFacts.length) break
  }

  // Questions from approved facts only.
  const w = await agent(`${COMMON} ${ONLY(id)}
Write the questions for exam "${id}": tools/fastbuild/BUILDER.md sections 4 and 5. The fact sheet tools/next100/${id}/facts.py is approved: every key is one of its facts and every source tag starts with that fact id. Do not add facts. Before handing off, read each category's options with the stems covered and rewrite any item whose key you can pick from form alone.
Lessons from earlier runs (Dec 2026): prefix every category key with the exam id; a US display name must not start with "New"; keep options that open with The/A/An under 25% of the bank; never add a search alias that opens your exam for another exam's name (check with tests/test-search-aliases.test.cjs).
Finish when python3 -I tools/fastbuild/check_bank.py tools/next100/${id} --require-facts prints ALL PASS. Return ok with the bank file path in notes, or failed with the reason.`,
    { label: `write:${id}`, phase: 'Write', schema: STEP, model: BUILD_MODEL })
  if (!w || w.status !== 'ok') return fail(w?.reason || 'writer died')
  const bankFile = (w.notes || '').match(/data\/[\w.-]+-questions\.json/)?.[0]
  if (!bankFile) return fail('writer did not report the bank file')

  // Options-only gate first: it is cheap, and its fixes can change keys' facts, so the blind
  // review runs once, after it (Dec 4 2026: blind-reviewing before the options-only fixes meant
  // every replaced item needed a second blind review).
  let opts
  for (let round = 1; ; round++) {
    opts = await optionsOnly(id, bankFile, round)
    if (opts.pass) break
    if (round >= GATE.optsRounds) return fail(`options-only still failing after ${round} rounds: ${opts.verdict}`, kinds)
    const fx = await agent(`${COMMON} ${ONLY(id)}
Exam "${id}" fails the options-only gate: ${opts.verdict} (overall ${opts.overall}; detail: python3 -I tools/options_only.py score ${opts.dir}).
${opts.overCeiling ? `Over the ceiling: a reader who never saw the stems recognised the key in too many items. These were right by recognition: ${JSON.stringify(opts.knownRight || [])}. For each whose key is the common-sense, safe or obviously true answer, change the item to test another approved fact from facts.py (same questionId and category), with wrong options that are the neighbouring facts. Rewriting only the wrong options did not fix this on Dec 4 2026.` : ''}
Confirmed form giveaways (reasons in ${opts.dir}/confirm.json, cue:true): ${JSON.stringify(opts.confirmedCues || [])}. Rewrite all four options of each to one shape: the same qualifiers (none say "Only" or all do), the same kind of thing, similar length, stem words in all options or none. If an item cannot be balanced, change it to another approved fact.
New facts are allowed only if the sheet has run out in a category; each must pass the level test (BUILDER.md section 2) and check_facts. Never change a key to a different answer without changing the item's fact. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} --require-facts must print ALL PASS. Return changed, the questionIds you replaced, and the kinds of fault you fixed.`,
      { label: `opts-fix:${id}:${round}`, phase: 'Options-only gate', schema: FIXED, model: BUILD_MODEL })
    if (!fx || fx.status !== 'ok') return fail(fx?.notes || 'options-only fix died', kinds)
    kinds.push(...(fx.kinds || []))
  }

  // One blind review on the final bank.
  let blind = await blindReview(id, bankFile, 1)
  const toSettle = [...new Set([...(blind.disagreements || []), ...(blind.flagged || [])])]
  if (toSettle.length || (blind.reread || []).length) {
    const fx = await agent(`${COMMON} ${ONLY(id)} ${FETCH}
Settle the blind review of exam "${id}" (python3 -I tools/blind_answers.py score ${blind.dir}). Agreement ${blind.agreement}.
Disagreements and items flagged as flawed or with two defensible answers: ${JSON.stringify(toSettle)}. For each, check the fact and its source in sources.md: fix a wrong key, make an item single-answer, name the source in the stem where sources vary, or change the item to another approved fact. Keep a key the source confirms; a reader who does not know a specific rule is not a reason to change it.
Items the reader had to reread: ${JSON.stringify(blind.reread || [])}. Rewrite each in plain words (.claude/skills/exam-bank/references/plain-language.md), same fact and key.
Keep questionIds. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} --require-facts must print ALL PASS. Return changed, every questionId you changed (changedIds), the questionIds now testing a different fact, and the kinds of fault you fixed.`,
      { label: `blind-fix:${id}`, phase: 'Blind review', schema: FIXED, model: BUILD_MODEL })
    if (!fx || fx.status !== 'ok') return fail(fx?.notes || 'blind fix died', kinds)
    kinds.push(...(fx.kinds || []))
    // Changed items get one more read by both readers, on those items only (Dec 4 2026, ai200:
    // 12 changed items were re-read in about a tenth of a full bank's cost).
    const changedIds = fx.changedIds || fx.replaced || []
    if (changedIds.length) {
      const sub = `/tmp/fastbuild/${id}/changed.json`
      await agent(`${COMMON} Write ${sub}: the rows of ${bankFile} whose questionId is in ${JSON.stringify(changedIds)}, as a JSON list (python3 -I -c with json). Return "done".`,
        { label: `changed-make:${id}`, phase: 'Blind review', effort: 'low', model: SURFACE_MODEL })
      const o2 = await optionsOnly(id, sub, 'final')
      // On a small set the bank-wide ratios mean little: count confirmed cues and recognised keys.
      if ((o2.confirmedCues || []).length) return fail(`confirmed giveaways after blind fixes: ${o2.confirmedCues.join(', ')}`, kinds)
      const b2 = await blindReview(id, sub, 'final')
      const bad = [...(b2.disagreements || []), ...(b2.flagged || [])]
      if (bad.length) {
        const fx2 = await agent(`${COMMON} ${ONLY(id)} ${FETCH}
After the blind fixes of exam "${id}", a fresh blind reader still disagrees with or flags: ${JSON.stringify(bad)} (detail: python3 -I tools/blind_answers.py score ${b2.dir}). Settle each against sources.md as before. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} --require-facts must print ALL PASS.`,
          { label: `blind-fix2:${id}`, phase: 'Blind review', schema: FIXED, model: BUILD_MODEL })
        if (!fx2 || fx2.status !== 'ok') return fail(fx2?.notes || 'second blind fix died', kinds)
      }
    }
  }
  if (blind.agreement < GATE.blindFloor) return fail(`blind agreement ${blind.agreement} is under ${GATE.blindFloor}: the bank is off level or off source`, kinds)
  return { id, status: 'ready', findings: kinds.length, kinds, notes: `options-only ${opts.overall}; blind ${blind.agreement}` }
})

const ready = results.filter((r) => r && r.status === 'ready')
const failed = [...DROPPED, ...BUILD_IDS.map((id, i) => results[i] || { id, status: 'failed', notes: 'dropped' }).filter((r) => r.status !== 'ready')]
log(`${ready.length} ready, ${failed.length} failed`)

// Integrate only what passed every gate: removing a wired exam later means hand edits in about
// 30 shared files (Dec 4 2026, autraffic). A deferred exam keeps its research for the next run.
let integration = null
if (ready.length) {
  phase('Integrate')
  integration = await agent(`${COMMON} You are the only agent touching shared files now. You may commit and push.
For each of these exams in order: ${ready.map((r) => r.id).join(', ')}
1. npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json   (fix the spec and rerun if it reports a problem; never hand-wire what it writes)
2. No landing screenshots: a landing that imports its bank shows the playable try card instead.
3. Record the review in tools/queue/reviews.json: "<id>": [{"date": "<today>", "kind": "blind review at build", "pr": null, "findings": <n>}] with n from: ${JSON.stringify(ready.map((r) => ({ id: r.id, findings: r.findings })))}
4. git add the exam's files and commit "<id>: fast build (facts, bank, review fixes, scaffolded wiring)".
After all exams: npx tsx scripts/build-landing-dates.ts and commit lib/landingDates.json and lib/examLaunchDates.json (git diff must show only the new exams' lines; otherwise git checkout both files and add the lines by hand). Then npx tsx scripts/build-training-parts.ts and python3 -I tools/build_exam_sources.py, and commit what they change. Then bash scripts/automerge-checks.sh. Fix what fails, commit, and git push -u origin ${BRANCH}. Do not open a PR.
Return a short table: exam, route, bank size, pass mark, findings fixed, and every check run with its result.`,
    { label: 'integrate', phase: 'Integrate', model: BUILD_MODEL })
}

// Learn: every kind of fault the gates caught becomes a rule, so the next run does not repeat it
// (John, 2026-12-04).
phase('Learn')
const lessons = await agent(`${COMMON} You may commit and push.
These are the kinds of fault this run's gates caught, per exam: ${JSON.stringify([...results.filter(Boolean).map((r) => ({ id: r.id, status: r.status, kinds: r.kinds || [], notes: r.notes })), ...DROPPED])}.
Read tools/fastbuild/BUILDER.md and tools/fastbuild/WORKFLOW.md. For each kind of fault that came up in two or more exams, or that cost a deferral, check whether a rule already covers it. If none does, add a short dated rule (naming the exams) to BUILDER.md section 2 (facts) or section 4 (questions), or, when the fix is a missing step, describe the step in WORKFLOW.md under "Open changes" for John. Sharpen an existing rule rather than adding a near-duplicate. Keep BUILDER.md under 16 KB. Add one line per run to the run log in WORKFLOW.md (date, exams, ready, deferred, the main fault). Commit "Fast build: lessons from the <date> run" and git push -u origin ${BRANCH}. Return the rules you added or changed.`,
  { label: 'learn', phase: 'Learn', model: BUILD_MODEL })

return { ready, failed, integration, lessons }
