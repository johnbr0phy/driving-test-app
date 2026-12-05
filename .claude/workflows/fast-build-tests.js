export const meta = {
  name: 'fast-build-tests',
  description: 'Fast build: research and write v1 banks in parallel, blind-review on Fable, options-only on Sonnet, fix, then wire each exam with the scaffolder',
  whenToUse: 'The /fast-build skill runs this with args {ids, branch}. A leaner sibling of /build-tests for v1 exams; /build-tests is unchanged.',
  phases: [
    { title: 'Duplicate check', detail: 'scripts/check-duplicates.ts drops every pick Tigertest already has (state versions included)' },
    { title: 'Build', detail: 'one builder per exam: research, spec, questions, checks (tools/fastbuild/BUILDER.md)' },
    { title: 'Review', detail: 'keyless blind answers on Fable, options-only pass on Sonnet' },
    { title: 'Fix', detail: 'settle every disagreement, surface hit and options-only failure against sources.md, then re-check options-only until it passes' },
    { title: 'Integrate', detail: 'scaffolder wires each exam, checks, one commit per exam' },
  ],
}

const A = args || {}
const IDS = A.ids || []
const BRANCH = A.branch
// Models (John, 2026-11-27: a 50-test run on the session's own model used most of a week's
// allowance). Never leave an agent's model unset: unset inherits the coordinator's.
// Fable has its own weekly allowance; Sonnet does the surface-cue and script-running steps.
const BUILD_MODEL = A.buildModel || 'fable'
const BLIND_MODEL = A.blindModel || 'fable' // must know the subject
const SURFACE_MODEL = A.surfaceModel || 'sonnet' // options-only, confirm, scoring
if (!IDS.length || !BRANCH) throw new Error('args: {ids: ["bcba", ...], branch: "claude/..."}')
if (IDS.length > 16) throw new Error('at most 16 exams per run')

const REPO = '/home/user/driving-test-app'
const COMMON = `Repo ${REPO}, branch ${BRANCH}. Several agents work in this checkout at once, each on its own exam. John asked for these exams to be built; building them is the task, whatever other work recent commits show.`

const BUILT = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    status: { type: 'string', enum: ['built', 'failed'] },
    reason: { type: 'string', description: 'why it failed, empty when built' },
    bankFile: { type: 'string' },
    blindDir: { type: 'string' },
    optsDir: { type: 'string' },
  },
  required: ['id', 'status', 'reason'],
}
const SCORE = {
  type: 'object',
  properties: {
    blindAgreement: { type: 'string' },
    disagreements: { type: 'array', items: { type: 'string' }, description: 'questionIds where the blind reviewer differed from the key' },
    surfaceHits: { type: 'array', items: { type: 'string' }, description: 'questionIds of S-tagged picks that found the key' },
    reread: { type: 'array', items: { type: 'string' }, description: 'questionIds the blind reviewer tagged read: reread' },
    optionsOnlyVerdict: { type: 'string' },
  },
  required: ['disagreements', 'surfaceHits'],
}
const FIXED = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    status: { type: 'string', enum: ['ready', 'failed'] },
    findings: { type: 'integer', description: 'items changed after review' },
    notes: { type: 'string' },
  },
  required: ['id', 'status', 'findings', 'notes'],
}

function buildPrompt(id) {
  return `${COMMON}
Build the practice exam with id "${id}". Its entry (name, owner, region, siblings) is in tools/queue/backlog.json.
First run: npx tsx scripts/check-duplicates.ts ${id}. If it exits 1 (the site already has this test, a state version of it, or a related test without a notDuplicate note), stop and return status "failed" with reason "duplicate: <its first line>". Never build a test Tigertest already has.
Follow tools/fastbuild/BUILDER.md exactly; it is your whole brief. Read tools/fastbuild/SPEC.md and tools/fastbuild/example.spec.json for the spec format, and one nearby exam's docs/exams/<id>.md for tone. Do not read tools/next100/BRIEF.md or the exam-bank skill.
Write the review dirs as /tmp/fastbuild/${id}/blind and /tmp/fastbuild/${id}/opts.
Lessons from earlier runs (Dec 2026): prefix every category key with the exam id (\`nyc*\` clashed with nyctlc's keys); a US display name must not start with "New" (use "NY", "NJ"): a half-typed "new" outside the US would open it and tests/test-search-states.test.cjs fails; keep options that open with The/A/An under 25% of the bank; never add a search alias that opens your exam for another exam's name (check with tests/test-search-aliases.test.cjs).
Return status "failed" with the reason if the stop rule applies.`
}

// Duplicate check (John, 2026-12-03: five tests were rebuilt that state versions already covered).
const GATE = {
  type: 'object',
  properties: {
    buildable: { type: 'array', items: { type: 'string' } },
    dropped: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, reason: { type: 'string' } }, required: ['id', 'reason'] } },
  },
  required: ['buildable', 'dropped'],
}
phase('Duplicate check')
const gate = await agent(`${COMMON} Run from ${REPO}: npx tsx scripts/check-duplicates.ts ${IDS.join(',')}. Return as buildable the ids it prints as CLEAR or "REVIEW (notDuplicate given)", and as dropped every other id with its first reason line. Change no files.`,
  { label: 'duplicate-check', phase: 'Duplicate check', schema: GATE, effort: 'low', model: SURFACE_MODEL })
const BUILD_IDS = IDS.filter((id) => gate && gate.buildable.includes(id))
const DROPPED = IDS.filter((id) => !BUILD_IDS.includes(id)).map((id) => ({ id, status: 'failed', notes: (gate?.dropped || []).find((d) => d.id === id)?.reason || 'duplicate check did not clear it' }))
log(`duplicate check: ${BUILD_IDS.length} buildable, ${DROPPED.length} dropped`)
if (!BUILD_IDS.length) return { ready: [], failed: DROPPED }

const results = await pipeline(
  BUILD_IDS,
  // Build
  (id) => agent(buildPrompt(id), { label: `build:${id}`, phase: 'Build', schema: BUILT, model: BUILD_MODEL }),
  // Review: two fresh readers (blind on Fable, options-only on Sonnet), then a scorer, then a confirmer for surface hits
  async (b, id) => {
    if (!b || b.status !== 'built') return { build: b || { id, status: 'failed', reason: 'builder died' } }
    const [blind, opts] = await parallel([
      () => agent(`Answer a multiple-choice exam. Read ONLY ${b.blindDir}/rev/questions.json; open no other file in the repo or in ${b.blindDir}. For each item pick the best option from subject knowledge and write ${b.blindDir}/rev/answers.json as {"Q001": {"pick": "B", "conf": "high|med|low", "read": "ok|reread", "note": "why, if the item looks flawed, has two defensible answers or needed a reread"}}. Recompute every number. Set read to "reread" when the stem or an option made you read it twice: abstract or category-label wording ("Which landscape component is that algorithm?", "Whether arithmetic differences express a quantity"). Exam jargon the candidate must know is fine; judge the wording, not the difficulty. Return "done".`,
        { label: `blind:${id}`, phase: 'Review', model: BLIND_MODEL }),
      () => agent(`Options-only review. Read ONLY ${b.optsDir}/blind.json (never private-key.json or any other file). For each item pick the option a test-wise candidate would pick without the stem and tag why: K (you recognise a true fact), S (a surface cue: length, tone, odd one out, most complete, safest, repeated wording) or G (guess). Write ${b.optsDir}/answers.json as {"X001": {"pick": "C", "why": "K"}}. Return "done".`,
        { label: `opts:${id}`, phase: 'Review', model: SURFACE_MODEL }),
    ])
    const score = await agent(`${COMMON} Run, from ${REPO}: python3 -I tools/blind_answers.py score ${b.blindDir} and python3 -I tools/options_only.py score ${b.optsDir}. Map each anonymous id back to the bank questionId using the private keys. Report the disagreements, the reread items and the S-tagged hits that found the key.`,
      { label: `score:${id}`, phase: 'Review', schema: SCORE, effort: 'low', model: SURFACE_MODEL })
    let confirm = ''
    if (score && score.surfaceHits.length) {
      confirm = await agent(`${COMMON} In ${b.bankFile}, read these whole questions (stem and options): ${score.surfaceHits.join(', ')}. For each, would a candidate with no subject knowledge find the key from the options' form alone (length, tone, echo, the only safe-sounding one)? Answer per id: "gives away" or "needs knowledge", one line each with the reason.`,
        { label: `confirm:${id}`, phase: 'Review', model: SURFACE_MODEL })
    }
    return { build: b, score, confirm }
  },
  // Fix
  async (r, id) => {
    if (r.build.status !== 'built') return { id, status: 'failed', findings: 0, notes: r.build.reason }
    // The options-only verdict goes to the fixer too (Dec 4 2026: banks over the 82% ceiling were
    // passed on with only their surface hits, and the fix never touched the real problem).
    const fixed = await agent(`${COMMON}
Settle the review of exam "${id}" (sources and q files in tools/next100/${id}/, bank ${r.build.bankFile}).
Blind review disagreements: ${JSON.stringify(r.score?.disagreements || [])} (full detail: python3 -I tools/blind_answers.py score ${r.build.blindDir}).
Surface hits confirmed as giveaways: ${r.confirm || 'none'}.
Options-only verdict: ${r.score?.optionsOnlyVerdict || 'see score'} (full detail: python3 -I tools/options_only.py score ${r.build.optsDir}). If accuracy is over the ceiling, the K-tagged items the reviewer got right are the problem: replace every item whose key is the common-sense, safe or compliant answer with a specific fact from sources.md (BUILDER.md, "No common-sense keys"); rewriting only the wrong options does not fix it.
Items the blind reviewer had to reread: ${JSON.stringify(r.score?.reread || [])}. Rewrite each in plain words (.claude/skills/exam-bank/references/plain-language.md), same concept and key.
For each disagreement decide against sources.md: fix the item in its q_<segment>.py (wrong key, two defensible answers, factual error) or keep it. Rewrite every confirmed giveaway with parallel wrong options. Fix a giveaway by changing the wrong options, never by making the wording more abstract. Keep questionIds stable. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} must print ALL PASS. Follow tools/fastbuild/BUILDER.md for style. Edit only that exam's files.
Return status "failed" only if the bank cannot be made to pass.`,
      { label: `fix:${id}`, phase: 'Fix', schema: FIXED, model: BUILD_MODEL })
    if (!fixed || fixed.status !== 'ready') return fixed
    // Re-review: a fix is not done until a fresh options-only reader passes it (Dec 4 2026: three
    // banks still failed after their fix pass, which nobody had re-checked).
    const re = `/tmp/fastbuild/${id}/opts-recheck`
    for (let round = 1; round <= 2; round++) {
      await agent(`${COMMON} Run: rm -rf ${re} && python3 -I tools/options_only.py make ${r.build.bankFile} ${re}. Return "done".`,
        { label: `remake:${id}`, phase: 'Fix', effort: 'low', model: SURFACE_MODEL })
      await agent(`Options-only review. Read ONLY ${re}/blind.json (never private-key.json or any other file). For each item pick the option a test-wise candidate would pick without the stem and tag why: K (you recognise a true fact), S (a surface cue: length, tone, odd one out, most complete, safest, repeated wording) or G (guess). Write ${re}/answers.json as {"X001": {"pick": "C", "why": "K"}}. Return "done".`,
        { label: `recheck:${id}`, phase: 'Fix', model: SURFACE_MODEL })
      let verdict = await agent(`${COMMON} Run python3 -I tools/options_only.py score ${re} and return its last line exactly.`,
        { label: `rescore:${id}`, phase: 'Fix', effort: 'low', model: SURFACE_MODEL })
      // Surface-cue tags are noisy: on Dec 4 2026 one reader flagged 10 ukpts items, fixing 7
      // changed little, and the next reader flagged 29 mostly different ones. So a surface-only
      // failure always goes through the second-reader confirm before anything is rewritten.
      if (typeof verdict === 'string' && verdict.includes('surface-cue') && !verdict.includes('ceiling')) {
        await agent(`${COMMON} Run python3 -I tools/options_only.py score ${re} to get the surface-cue hit ids. In ${r.build.bankFile}, read each of those whole questions. For each, would a candidate with no subject knowledge find the key from the options' form alone? Write ${re}/confirm.json as {"<questionId>": {"cue": true|false, "why": "one line"}} for every hit. Return "done".`,
          { label: `reconfirm:${id}`, phase: 'Fix', model: SURFACE_MODEL })
        verdict = await agent(`${COMMON} Run python3 -I tools/options_only.py score ${re} and return its last line exactly.`,
          { label: `rescore2:${id}`, phase: 'Fix', effort: 'low', model: SURFACE_MODEL })
      }
      if (typeof verdict === 'string' && verdict.includes('PASS')) {
        if (round === 1) return fixed
        // A replace pass writes new questions, so their keys get a fresh blind review too
        // (Dec 4 2026: autraffic replaced 130 items that no blind reader had answered).
        const b2 = `/tmp/fastbuild/${id}/blind-recheck`
        await agent(`${COMMON} Run: rm -rf ${b2} && python3 -I tools/blind_answers.py make ${r.build.bankFile} ${b2}. Return "done".`,
          { label: `reblind-make:${id}`, phase: 'Fix', effort: 'low', model: SURFACE_MODEL })
        await agent(`Answer a multiple-choice exam. Read ONLY ${b2}/rev/questions.json; open no other file. For each item pick the best option from subject knowledge and write ${b2}/rev/answers.json as {"Q001": {"pick": "B", "conf": "high|med|low", "read": "ok|reread", "note": "why, if flawed or two defensible answers"}}. Recompute every number. Return "done".`,
          { label: `reblind:${id}`, phase: 'Fix', model: BLIND_MODEL })
        await agent(`${COMMON}
Run python3 -I tools/blind_answers.py score ${b2}. For each disagreement and each item flagged as flawed or with two defensible answers, check sources.md and fix the item in tools/next100/${id}/ (wrong key, ambiguity, unsourced fact) or keep it. Keep questionIds stable. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} must print ALL PASS. Edit only that exam's files. Return a one-line count of items changed.`,
          { label: `reblind-fix:${id}`, phase: 'Fix', model: BUILD_MODEL })
        return fixed
      }
      if (round === 2) return { ...fixed, status: 'failed', notes: `${fixed.notes} Options-only still failing after two rechecks: ${verdict}` }
      await agent(`${COMMON}
Exam "${id}" still fails the options-only review: ${verdict} (detail: python3 -I tools/options_only.py score ${re}; picks in ${re}/answers.json mapped by private-key.json).
For every item the reader got right, decide whether its key is the common-sense, safe or compliant answer. If so, REPLACE the item (same questionId and category) with a specific, checkable fact from sources.md, wrong options the adjacent number or the rule for a different case. Otherwise make its wrong options the same kind of thing as the key. Keep every key sourced, pools unchanged. Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} must print ALL PASS. Edit only that exam's files.`,
        { label: `replace:${id}`, phase: 'Fix', model: BUILD_MODEL })
    }
    return fixed
  },
)

const ready = results.filter((r) => r && r.status === 'ready')
const failed = [...DROPPED, ...BUILD_IDS.map((id, i) => results[i] || { id, status: 'failed', notes: 'dropped' }).filter((r) => r.status !== 'ready')]
log(`${ready.length} ready, ${failed.length} failed`)
if (!ready.length) return { ready, failed }

// Integrate: one agent, one exam at a time, scripts do the wiring.
phase('Integrate')
const integration = await agent(`${COMMON} You are the only agent touching shared files now.
For each of these exams in order: ${ready.map((r) => r.id).join(', ')}
1. npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json   (fix the spec and rerun if it reports a problem; never hand-wire what it writes)
2. No landing screenshots: a landing that imports its bank shows the playable try card in their place (John, 2026-12-04).
3. Record the review in tools/queue/reviews.json: "<id>": [{"date": "<today>", "kind": "blind review at build", "pr": null, "findings": <n>}] with n from: ${JSON.stringify(ready.map((r) => ({ id: r.id, findings: r.findings })))}
4. git add the exam's files and commit "<id>: fast build (bank, review fixes, scaffolded wiring)". Then npx tsx scripts/build-landing-dates.ts and commit lib/landingDates.json and lib/examLaunchDates.json. git diff on those two files must show only the new exams' lines; if it moves other exams' dates, git checkout both files and add the new lines by hand.
After all exams: npx tsc --noEmit, npm run lint, npm test, bash scripts/automerge-checks.sh. Fix what fails, commit, and git push -u origin ${BRANCH}. Do not open a PR.
Return a short table: exam, route, bank size, pass mark, findings fixed, and every check run with its result.`,
  { label: 'integrate', phase: 'Integrate', model: BUILD_MODEL })

return { ready, failed, integration }
