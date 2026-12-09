export const meta = {
  name: 'scan-exam-changes',
  description: 'Scan each exam on the web for changes coming next season (outline, law, format, fee, retirement) and write one checked result per exam',
  whenToUse: 'The /scan-changes skill runs this on a chunk of exams whose briefs scripts/exam-changes.ts next wrote. Args {dir, ids, season, today, perAgent, model}.',
  phases: [
    { title: 'Scan', detail: 'one agent per group of exams (DMV states apart): official pages and 2 to 3 searches each, a result file per exam' },
    { title: 'Confirm', detail: 'a second reader opens the source of every change found and marks it confirmed or not' },
  ],
}

const A = args || {}
const DIR = A.dir
const IDS = A.ids || []
const SEASON = A.season
const TODAY = A.today
const PER = A.perAgent || 5
const MODEL = A.model || 'sonnet'
if (!DIR || !IDS.length || !SEASON || !TODAY) throw new Error('args: {dir, ids, season, today}')
if (IDS.length > 60) throw new Error('at most 60 exams a run: web searches are capped at 200 a turn for the whole run')

// DMV states ("dmv-ca") are grouped apart from other exams: their prompt and search budget differ.
const isState = (x) => x.startsWith('dmv-')
const groups = []
for (const list of [IDS.filter(isState), IDS.filter((x) => !isState(x))]) {
  for (let i = 0; i < list.length; i += PER) groups.push(list.slice(i, i + PER))
}
log(`${IDS.length} exams in ${groups.length} groups`)

const RESULT = `{"verdict": "change" | "none" | "unclear",
 "summary": "one or two sentences: what you checked and what you found",
 "checked": ["https URLs of the official pages you read"],
 "changes": [{"date": "YYYY-MM-DD it takes effect (the 1st when only a month is published)",
              "kind": "outline" | "law" | "format" | "fee" | "notice" | "sunset",
              "what": "the change, one sentence",
              "affects": "what on the practice test it touches: topics, facts, fees, pass mark, kinds of question",
              "source": "https URL of the official page that says it",
              "confidence": "high" | "medium"}]}`

const SCAN_RULES = `Today is ${TODAY}. You are finding what changes in ${SEASON} for real exams that Tigertest offers practice tests for. This is research only: do not edit any repository file; write only the result files named below.

What counts as a change:
- outline: a new content outline, syllabus, blueprint, exam guide, handbook or standard edition, or new or removed topics or domains.
- law: a statute, regulation or rule the exam tests that changes (for driving tests, new traffic laws or handbook rules).
- format: number of questions, time, pass mark, question types, delivery (computer, online, language).
- fee: the exam fee.
- notice: another policy change a candidate must know (eligibility, ID, retakes).
- sunset: the exam is retired, renamed or replaced.
Count a change that takes effect in ${SEASON}, or one announced for ${SEASON}, and one that took effect in the last 12 months when what Tigertest states (in the brief) still describes the old version.

How to look, for each exam:
1. Read its brief. The official pages there were fetched today but may be cut or unreadable.
2. WebFetch the official pages that matter (the brief's URLs, the exam owner's news, updates or "changes for ${SEASON}" page).
3. WebSearch at most SEARCHES times for this exam, e.g. "<exam name> ${SEASON} changes", "<exam name> new exam outline ${SEASON}", "<exam name> fee ${SEASON}". Web searches are shared by the whole run: never go over.
   If an official site blocks you (403, an empty or JavaScript-only page), you may use one more search: a search result on the official domain itself (its snippet) counts as reading that page; say so in the summary and give such a change confidence "medium". Try the owner's other official pages (news, FAQ, handbook, a government gazette or legislation site) before giving up.
4. Only official sources count as the source of a change: the exam owner's, the government's or the regulator's own pages, or the primary law. News, prep sites and forums may point you to the official page but are never the source. A change you saw only unofficially goes in the summary, not in changes.
5. confidence "high" when an official page states it as decided; "medium" when official but not final (draft, consultation, "planned", "expected").

Verdicts: "change" when you list at least one change; "none" when you read the official pages and they announce nothing for ${SEASON}; "unclear" when no official page could be read. Spend no more than a few minutes on one exam; an honest "unclear" is better than a guess.`

const SCAN = {
  type: 'object',
  properties: {
    exams: {
      type: 'array',
      items: {
        type: 'object',
        properties: { id: { type: 'string' }, verdict: { type: 'string', enum: ['change', 'none', 'unclear', 'not done'] }, changes: { type: 'integer' } },
        required: ['id', 'verdict', 'changes'],
      },
    },
  },
  required: ['exams'],
}
const CONFIRM = {
  type: 'object',
  properties: { confirmed: { type: 'integer' }, notConfirmed: { type: 'integer' } },
  required: ['confirmed', 'notConfirmed'],
}

const results = await pipeline(
  groups,
  (group, _item, i) => {
    const searches = isState(group[0]) ? 3 : 2
    const dmv = isState(group[0])
      ? `\nThese are US states' written permit (knowledge) tests. For each state look for: traffic laws taking effect in ${SEASON} (or since early ${SEASON - 1}) that a permit test asks about (phone and distraction rules, move-over, speed limits, school buses, right of way, impaired driving and BAC, seat belts and child seats, new offenses and points); teen permit and graduated licensing changes (ages, holding periods, supervised hours, driver education, passenger and night limits); a new edition of the state's driver handbook; and changes to the knowledge test itself (number of questions, pass mark, languages, online testing). Use the state legislature's or the DMV's own pages as sources; search e.g. "<state> new traffic laws ${SEASON}", "<state> DMV new laws January 1 ${SEASON}". Name the state first in "what".`
      : ''
    return agent(`${SCAN_RULES.replace('SEARCHES', String(searches))}${dmv}

Your exams, one at a time, in order: ${group.join(', ')}. The brief for each is ${DIR}/<id>.md. When you finish an exam, write ${DIR}/results/<id>.json with exactly this JSON and nothing else:
${RESULT}
Write each file as soon as that exam is done, so a stop loses nothing. Return each exam's id, verdict and number of changes ("not done" for any you could not reach).`,
      { label: `scan:${group.join(',')}`, phase: 'Scan', schema: SCAN, model: MODEL })
  },
  (scan, group) => {
    if (!scan) return null
    const withChanges = scan.exams.filter((e) => e.verdict === 'change' && e.changes > 0).map((e) => e.id)
    if (!withChanges.length) return { scan, confirm: { confirmed: 0, notConfirmed: 0 } }
    return agent(`Today is ${TODAY}. Second reader for an exam change scan (research only; edit nothing but the files named here). For each of ${withChanges.join(', ')}, read ${DIR}/results/<id>.json. For every item in "changes", WebFetch its "source" yourself (no web search) and check that the page is official (the exam owner's, government's or regulator's own) and says what "what" claims, with that date or one consistent with it. Set "confirmed": true on the change when it does, false when it does not or the page cannot be read; fix "date" or "kind" when the page clearly says otherwise, and set "confidence" to "medium" when the page shows it is not final. Change nothing else, and write the file back as the same JSON. Return the counts.`,
      { label: `confirm:${withChanges.join(',')}`, phase: 'Confirm', schema: CONFIRM, model: MODEL, effort: 'low' })
      .then((confirm) => ({ scan, confirm }))
  },
)

const done = results.filter(Boolean)
const exams = done.flatMap((r) => r.scan.exams)
const notDone = IDS.filter((id) => !exams.some((e) => e.id === id && e.verdict !== 'not done'))
if (notDone.length) log(`not done this run (left for the next): ${notDone.join(', ')}`)
return {
  scanned: exams.filter((e) => e.verdict !== 'not done').length,
  withChanges: exams.filter((e) => e.verdict === 'change').length,
  changes: exams.reduce((s, e) => s + (e.changes || 0), 0),
  confirmed: done.reduce((s, r) => s + ((r.confirm && r.confirm.confirmed) || 0), 0),
  notConfirmed: done.reduce((s, r) => s + ((r.confirm && r.confirm.notConfirmed) || 0), 0),
  notDone,
}
