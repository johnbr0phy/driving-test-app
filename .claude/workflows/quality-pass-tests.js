export const meta = {
  name: 'quality-pass-tests',
  description: 'Quality pass on live fast-built tests: judge every question against the official outline, replace weak ones from better sources, source-check, and re-read every change until clean',
  whenToUse: 'A live v1 test built by the fast build whose questions are accurate but not close enough to the real exam (relevance), or that never had the source check (sourceOnly). Args {relevance: [ids], sourceOnly: [ids], branch, repo, buildModel, blindModel}.',
  phases: [
    { title: 'Audit', detail: 'one reader per test judges every question against the owner outline: keep, reword, replace or repeat' },
    { title: 'Replace', detail: 'new facts from better sources, gated, then new questions under the same ids' },
    { title: 'Source check', detail: 'every key and explanation against the fact sheet and sources' },
    { title: 'Re-read', detail: 'fresh options-only and blind reads of every changed question until a read is clean' },
  ],
}

const A = args || {}
const REL = A.relevance || []
const SRC_ONLY = A.sourceOnly || []
const REPO = A.repo
const BUILD = A.buildModel || 'fable'
const BLIND = A.blindModel || 'fable'
const SURFACE = 'sonnet' // the options-only scale is calibrated on this reader
if (!REPO || !A.branch || !(REL.length + SRC_ONLY.length)) throw new Error('args: {relevance: [...], sourceOnly: [...], branch, repo}')
if (REL.length > 4) throw new Error('at most 4 relevance tests a run: web searches are capped at 200 a turn')
const ROUNDS = 3

const COMMON = `Repo ${REPO}, branch ${A.branch}. Several agents work in this checkout at once, each on its own exam. John asked for this quality pass. Never commit, push, switch branches or run the scaffolder, a dev server or a build.`
const ONLY = (id) => `Edit only tools/next100/${id}/ and that exam's bank file, and the bank only by running tools/fastbuild/build_bank.py or check_bank.py.`
const FETCH = (n) => `Use at most ${n} WebSearch calls within the shared budget. Open the official index and follow links to the full documents. Leave unverifiable work blocked.`
const CURRENT = `Follow docs/current-exam-sources.md. Start at the owner's live exam directory this run. Verify the exam code, current outline and bulletin. For the exam and each changing authority or topic, open the controlling text and a separate official change source. Check the tested edition, jurisdiction, amendments, effective dates, errata and replacements. For penalties read the applicable law directly and check its effective date. Keep future changes separate. Treat stored sources and snippets only as leads.`
const RECORD = `Record the actual dated references in sources.md and maintain the source-review block for the exam version and each distinct changing authority or topic (law, standard, guidance or product). If a source or edition changes, include every affected question in changedIds for fresh independent review, even if the wording stays the same.`
const PASS = (id) => `Then python3 -I tools/fastbuild/check_bank.py tools/next100/${id} --require-facts must print ALL PASS.`

const IDS = { type: 'array', items: { type: 'string' } }
const AUDIT = {
  type: 'object',
  properties: {
    bankFile: { type: 'string' },
    read: { type: 'integer' },
    items: { type: 'array', items: { type: 'object', properties: { questionId: { type: 'string' }, verdict: { type: 'string', enum: ['reword', 'replace', 'repeat'] }, why: { type: 'string' } }, required: ['questionId', 'verdict', 'why'] } },
    gaps: { type: 'array', items: { type: 'string' }, description: 'topics in the outline the bank covers thinly or not at all, most important first, each with its category' },
  },
  required: ['bankFile', 'read', 'items', 'gaps'],
}
const FIXED = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['ok', 'failed'] },
    changedIds: { ...IDS, description: 'every questionId whose wording, answer, explanation, applicable source or edition changed' },
    addedFacts: IDS,
    kept: { type: 'array', items: { type: 'string' }, description: 'ids left as they were although listed, each with the reason' },
    notes: { type: 'string' },
  },
  required: ['status', 'changedIds', 'notes'],
}
const CUT = { type: 'object', properties: { cut: { type: 'array', items: { type: 'object', properties: { fact: { type: 'string' }, why: { type: 'string' } }, required: ['fact', 'why'] } } }, required: ['cut'] }
const SRC = { type: 'object', properties: { blocked: { type: 'string', description: 'Missing current evidence or incomplete review, empty when complete' }, read: { type: 'integer' }, findings: { type: 'array', items: { type: 'object', properties: { questionId: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['questionId', 'problem'] } } }, required: ['read', 'findings', 'blocked'] }
const OPTS = { type: 'object', properties: { complete: { type: 'boolean' }, confirmedCues: IDS, overall: { type: 'string' } }, required: ['complete', 'confirmedCues'] }
const BL = { type: 'object', properties: { complete: { type: 'boolean' }, agreement: { type: 'number' }, disagreements: IDS, flagged: IDS, reread: IDS }, required: ['complete', 'agreement', 'disagreements'] }
const uniq = (a) => [...new Set(a)]

async function sourceCheck(id, bankFile, which, label, searches = 3) {
  return agent(`${COMMON} Change no files. ${FETCH(searches)} ${CURRENT}
You are an independent source reader. Repeat the search from the official index, check the format and landing claims and reopen each applicable authority and change notice independently of the writer. Set blocked if you cannot establish the controlling version or complete the review.
Source check of exam "${id}". Read tools/next100/${id}/sources.md and tools/next100/${id}/facts.py, then ${which} of ${bankFile}. For every question check the tagged fact (q_*.py) and item against the current official passages: 1. the key states that fact exactly; 2. the stem gives every condition the key depends on; 3. no wrong option is also true or defensible; 4. the explanation says nothing false, outdated or stronger than the source. Recompute every number. Return one finding per faulty question with the problem and the fix. A suspicion with nothing against the item is not a finding.`,
    { label, phase: 'Source check', schema: SRC, model: BLIND })
}

// Fresh reads of the changed questions, then a fix, until a read is clean.
async function rereadUntilClean(id, bankFile, first, needsSourceRead = true) {
  let changed = uniq(first)
  const all = new Set(changed)
  // A blind read alone cannot approve a changed source or explanation.
  const finish = async (rounds, note) => {
    if (needsSourceRead && all.size) {
      const check = await sourceCheck(id, bankFile, `the final questions with these ids: ${JSON.stringify([...all])}`, `source-reread:${id}`, 0)
      if (!check || check.blocked || check.read !== all.size || check.findings.length) {
        return { clean: false, all: [...all], left: [...all], rounds, why: check?.blocked || 'final source read incomplete or disputed', findings: check?.findings }
      }
    }
    return { clean: true, all: [...all], left: [], rounds, note }
  }
  for (let round = 1; changed.length; round++) {
    const dir = `/tmp/fastbuild/${id}/qp-${round}`
    await agent(`${COMMON} Run: rm -rf ${dir} && mkdir -p ${dir}. Write ${dir}/changed.json: the rows of ${bankFile} whose questionId is in ${JSON.stringify(changed)}, as a JSON list (python3 -I). Then run python3 -I tools/options_only.py make ${dir}/changed.json ${dir}/opts and python3 -I tools/blind_answers.py make ${dir}/changed.json ${dir}/blind. Return "done".`,
      { label: `make:${id}:${round}`, phase: 'Re-read', model: SURFACE, effort: 'low' })
    const readOpts = async () => {
      await agent(`Options-only review. Read ONLY ${dir}/opts/blind.json (never private-key.json or any other file). Do not use web tools. For each item pick the option a test-wise candidate would pick without the stem and tag why: K (you recognise a true fact), S (a surface cue: length, tone, odd one out, most complete, safest, repeated wording) or G (guess). Write ${dir}/opts/answers.json as {"X001": {"pick": "C", "why": "K"}}. Return "done".`,
        { label: `opts-read:${id}:${round}`, phase: 'Re-read', model: SURFACE })
      return agent(`${COMMON} Check that ${dir}/opts/answers.json exists with one pick for every item in ${dir}/opts/blind.json: report that as complete. Run python3 -I tools/options_only.py score ${dir}/opts for the surface-cue hits. For each hit read the whole question in ${bankFile} and decide strictly whether a candidate with no subject knowledge would find the key from the options' form alone; if a guesser would still have to choose between two or more plausible options, it is not a cue. Return the questionIds that are cues as confirmedCues, and the overall line.`,
        { label: `opts-confirm:${id}:${round}`, phase: 'Re-read', schema: OPTS, model: SURFACE })
    }
    const readBlind = async () => {
      await agent(`Answer a multiple-choice exam. Read ONLY ${dir}/blind/rev/questions.json; open no other file. Do not use web tools. For each item pick the best option from subject knowledge and write ${dir}/blind/rev/answers.json as {"Q001": {"pick": "B", "conf": "high|med|low", "read": "ok|reread", "note": "why, if the item looks flawed, has two defensible answers or needed a reread"}}. Recompute every number. Return "done".`,
        { label: `blind-read:${id}:${round}`, phase: 'Re-read', model: BLIND })
      return agent(`${COMMON} Check that ${dir}/blind/rev/answers.json exists with one pick for every item in ${dir}/blind/rev/questions.json: report that as complete. Run python3 -I tools/blind_answers.py score ${dir}/blind. Report agreement as a share, the disagreeing questionIds, the questionIds whose note says flawed or two defensible answers, and the reread questionIds.`,
        { label: `blind-score:${id}:${round}`, phase: 'Re-read', schema: BL, model: SURFACE, effort: 'low' })
    }
    const [o, b] = await parallel([readOpts, readBlind])
    if (!o || !b || !o.complete || !b.complete) return { clean: false, all: [...all], left: changed, why: `round ${round}: a reader died or wrote no complete answers` }
    const dis = uniq([...b.disagreements, ...(b.flagged || [])])
    const cues = o.confirmedCues || []
    const reread = round === 1 ? b.reread || [] : []
    log(`${id} re-read ${round}: ${changed.length} questions, agreement ${b.agreement}, ${dis.length} to settle, ${cues.length} giveaways`)
    if (!dis.length && !cues.length && !reread.length) return finish(round)
    const fx = await agent(`${COMMON} ${ONLY(id)} ${FETCH(2)}
${CURRENT} ${RECORD}
A fresh read of changed questions in exam "${id}" (detail: python3 -I tools/blind_answers.py score ${dir}/blind). Disagreements and flagged items: ${JSON.stringify(dis)}: check each against its fact and source; fix a wrong key, make the item single-answer, add the missing condition, or move it to another approved fact. Keep a key the source confirms and that is fair as asked, and leave that item unchanged. Form giveaways: ${JSON.stringify(cues)}: rewrite all four options to one shape, same fact and key. Needed a reread: ${JSON.stringify(reread)}: rewrite in plain words, same fact and key. Edit the q_*.py files. ${PASS(id)} Return the affected ids for this round, including changes to sources.`,
      { label: `fix:${id}:${round}`, phase: 'Re-read', schema: FIXED, model: BUILD })
    if (!fx || fx.status !== 'ok') return { clean: false, all: [...all], left: changed, why: fx?.notes || 'fixer died' }
    if (!fx.changedIds.length) return finish(round, `every open item was checked against its source and kept: ${fx.notes}`)
    needsSourceRead = true
    if (round >= ROUNDS) return { clean: false, all: uniq([...all, ...fx.changedIds]), left: fx.changedIds, why: `still changing after ${ROUNDS} rounds; the last edits are unread` }
    changed = uniq(fx.changedIds)
    changed.forEach((c) => all.add(c))
  }
  return { clean: true, all: [...all], left: [], rounds: 0 }
}

async function relevance(id) {
  const audit = await agent(`${COMMON} Change no files. ${FETCH(2)} ${CURRENT}
Audit the live practice test "${id}" for closeness to the real exam. Read tools/next100/${id}/spec.json (blueprintComment and categories), topics.json, sources.md, facts.py, docs/exams/${id}.md and then every question in the bank file the spec names. Check against the live outline. Flag any stale rule or edition for replacement, including inherited facts. List every question using it.
Judge every question as a person who teaches for this exam. List only those that should change:
- replace: the real exam would not ask it. It tests a side document (patient leaflets, an agency's general advice, how a guideline was written), an employer's or regulator's duty outside the candidate's work, or trivia.
- repeat: it asks the same thing as another question, or its mirror image. List the weaker one and name the other.
- reword: sound exam content, but the stem asks what a named body says when the point is the field's settled rule. Keep the name where the exam itself tests that law or standard, or where sources differ.
Do not list a question only because it names a regulator. Also list the gaps: topics the outline and the job give weight to that the bank covers thinly. Be candid about the number; do not aim for one.`,
    { label: `audit:${id}`, phase: 'Audit', schema: AUDIT, model: BLIND })
  if (!audit) return { id, status: 'failed', notes: 'audit died' }
  const weak = audit.items.filter((i) => i.verdict !== 'reword')
  const reword = audit.items.filter((i) => i.verdict === 'reword')
  log(`${id} audit: read ${audit.read}, ${weak.length} to replace, ${reword.length} to reword`)

  // New facts first, gated, then questions.
  const facts = await agent(`${COMMON} ${ONLY(id)} ${FETCH(16)} ${CURRENT} ${RECORD}
Exam "${id}" is live and needs better questions. These are to be replaced: ${JSON.stringify(weak)}. Gaps in coverage: ${JSON.stringify(audit.gaps)}.
Read tools/fastbuild/BUILDER.md sections 1 and 2, then the exam's sources.md and facts.py. Use current public primary sources for the practical core of the job. Never substitute a general textbook or an unrelated agency's manual for a rule controlled by the exam owner, statute or standard. Never prep sites, question banks or a pirated copy of a paid book. Record each, dated, in sources.md as you read it.
Add facts to facts.py (and TOPICS) for the gaps, in the same categories as the questions being replaced, with about a fifth to spare. Every fact passes the level test. Leave existing facts in place for now. Write no questions. python3 -I tools/fastbuild/check_facts.py tools/next100/${id} must print PASS. Return the new fact ids in addedFacts, the ids affected by source changes in changedIds, and in notes which gaps no free source covers.`,
    { label: `facts:${id}`, phase: 'Replace', schema: FIXED, model: BUILD })
  if (!facts || facts.status !== 'ok') return { id, status: 'failed', notes: facts?.notes || 'fact research died', audit }
  const added = facts.addedFacts || []
  const gate = added.length ? await agent(`${COMMON} Change no files. ${FETCH(0)} ${CURRENT} Independently check each new fact against the applicable texts and cut unsupported facts. Read tools/fastbuild/BUILDER.md section 2 ("The level test"), then tools/next100/${id}/sources.md and, in facts.py, ONLY these facts: ${JSON.stringify(added)}. Return every one that fails any of the five tests, repeats another fact on the sheet, or that the real exam would not ask.`,
    { label: `fact-gate:${id}`, phase: 'Replace', schema: CUT, model: BLIND }) : { cut: [] }
  if (!gate) return { id, status: 'failed', notes: 'fact gate died', audit }

  const w = await agent(`${COMMON} ${ONLY(id)}
Rewrite questions of the live exam "${id}" under tools/fastbuild/BUILDER.md sections 4 and 5.
First remove these new facts, which the gate cut: ${JSON.stringify(gate.cut)}.
Replace: ${JSON.stringify(weak)}. Each gets a new question from an approved fact, the newly added ones first, in the same category and the same slot, so it keeps its questionId. If approved facts run out in a category, keep only listed questions still supported by current sources and name them in kept. Return failed if coverage cannot be maintained.
Reword: ${JSON.stringify(reword)}. Ask the settled rule directly, same fact and key, and only where the statement is true without the body's name; otherwise leave it and say so in kept.
No question may repeat another. Drop facts no question uses any more. ${PASS(id)} Return every changed questionId.`,
    { label: `write:${id}`, phase: 'Replace', schema: FIXED, model: BUILD })
  if (!w || w.status !== 'ok') return { id, status: 'failed', notes: w?.notes || 'writer died', audit }

  let changed = uniq([...w.changedIds, ...(facts.changedIds || [])])
  const sc = await sourceCheck(id, audit.bankFile, `the questions with these ids: ${JSON.stringify(changed)}`, `source-check:${id}`)
  if (!sc || sc.blocked || sc.read !== changed.length) return { id, status: 'failed', notes: sc?.blocked || 'source check incomplete', audit }
  if (sc.findings.length) {
    const fx = await agent(`${COMMON} ${ONLY(id)} ${FETCH(2)} ${CURRENT} ${RECORD} The source check of exam "${id}" found: ${JSON.stringify(sc.findings)}. Settle each against the current official text and fix the fact, stem, options or explanation in the q_*.py and facts.py files; leave alone a finding the source does not support and say so. ${PASS(id)} Return the ids you changed.`,
      { label: `source-fix:${id}`, phase: 'Source check', schema: FIXED, model: BUILD })
    if (!fx || fx.status !== 'ok') return { id, status: 'failed', notes: fx?.notes || 'source fix died', audit }
    changed = uniq([...changed, ...fx.changedIds])
  }
  const rr = await rereadUntilClean(id, audit.bankFile, changed, sc.findings.length > 0)
  return { id, status: rr.clean ? 'ready' : 'unfinished', replaced: weak.length, reworded: reword.length, changed: rr.all, sourceFindings: sc.findings.length, reread: rr, kept: w.kept || [], uncovered: facts.notes, gaps: audit.gaps, notes: w.notes }
}

async function sourceOnly(id) {
  const spec = await agent(`${COMMON} Read tools/next100/${id}/spec.json and return only the value of bankFile.`,
    { label: `bank:${id}`, phase: 'Source check', model: SURFACE, effort: 'low' })
  const bankFile = (spec || '').match(/data\/[\w.-]+\.json/)?.[0]
  if (!bankFile) return { id, status: 'failed', notes: 'no bank file' }
  const halves = (await parallel([0, 1].map((h) => () => sourceCheck(id, bankFile, `the ${h ? 'second' : 'first'} half of the rows by position (include the middle row in the first half if odd)`, `source-check:${id}:${h + 1}`)))).filter(Boolean)
  if (halves.length < 2 || halves.some(h => h.blocked || !h.read)) return { id, status: 'failed', notes: halves.find(h => h.blocked)?.blocked || 'source read incomplete' }
  const findings = halves.flatMap((h) => h.findings)
  log(`${id} source check: ${findings.length} findings from ${halves.reduce((n, h) => n + h.read, 0)} questions`)
  if (!findings.length) return { id, status: 'ready', changed: [], sourceFindings: 0, reread: { clean: true } }
  const fx = await agent(`${COMMON} ${ONLY(id)} ${FETCH(4)} ${CURRENT} ${RECORD} The source check of exam "${id}" found: ${JSON.stringify(findings)}. Settle each against the current official text and fix the fact, stem, options or explanation in the q_*.py and facts.py files. Leave alone a finding the source does not support and say so in kept. Record any source you re-read, dated. ${PASS(id)} Return the ids you changed.`,
    { label: `source-fix:${id}`, phase: 'Source check', schema: FIXED, model: BUILD })
  if (!fx || fx.status !== 'ok') return { id, status: 'failed', notes: fx?.notes || 'source fix died', findings }
  const rr = await rereadUntilClean(id, bankFile, fx.changedIds)
  return { id, status: rr.clean ? 'ready' : 'unfinished', changed: rr.all, sourceFindings: findings.length, findings, reread: rr, kept: fx.kept || [], notes: fx.notes }
}

const results = await parallel([...REL.map((id) => () => relevance(id)), ...SRC_ONLY.map((id) => () => sourceOnly(id))])
return { results: results.map((r, i) => r || { id: [...REL, ...SRC_ONLY][i], status: 'failed', notes: 'died' }) }
