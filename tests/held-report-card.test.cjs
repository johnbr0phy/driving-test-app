// Student reports the audit could not settle wait for John (Dec 12 2026), laid
// out as one decision card (John, Dec 14 2026: "Question said this. Answer is
// this, student said "xxxxx". I've researched and found this out but I still
// don't know. Should we do this, this or this?"). The audit keeps what every
// fix run found, so no card says "No note recorded".
require('tsx/cjs');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { buildHeldReportCard, answerText } = require('../lib/heldReportCard.ts');
const { parseResolutions, settlesAny, gaveUpNote, withFixNote, MAX_FIX_NOTES } = require('../lib/auditFixNotes.ts');

const report = { id: 'r1', examId: 'cdl', questionId: 'CDL-001', reason: 'wrong_answer', note: '  The handbook says 4 seconds ', checked: 'Not settled after 3 fix runs: no official source confirmed a change, so the question is kept as it is.', hasEmail: true, lang: 'en', at: '2026-12-10T05:00:00Z', createdAt: '2026-12-01T10:00:00Z' };
const question = { question: 'How many seconds of following distance?', options: ['2 seconds', '3 seconds', '4 seconds', '6 seconds'], answer: '3 seconds', explanation: 'Keep 3 seconds.' };

test('the card reads: question, marked answer, the student in quotes, what we found, what is unclear', () => {
  const c = buildHeldReportCard({
    report,
    examName: 'CDL',
    question,
    finding: {
      verdict: 'wrong_key',
      reason: 'Two state handbooks give different distances.',
      modelAnswer: 'C',
      correctAnswer: ['C'],
      fix: 'Ask for the minimum distance at under 40 mph.',
      gaveUp: true,
      fixNotes: [{ at: '2026-12-08T05:00:00Z', status: 'unsettled', note: 'x', found: 'The FMCSA manual says one second per 10 feet of length.', unclear: 'Which state handbook the exam follows.', sources: ['https://www.fmcsa.dot.gov/x'] }],
    },
    fixMerged: false,
  });
  assert.equal(c.question, question.question);
  assert.equal(c.markedAnswer, '3 seconds');
  assert.equal(c.studentSaid.reason, 'The marked answer is wrong');
  assert.equal(c.studentSaid.words, 'The handbook says 4 seconds');
  assert.match(c.found[0], /Two state handbooks/);
  assert.ok(c.found.some((l) => /without seeing the key, it picked C\) 4 seconds/.test(l)));
  assert.ok(c.found.some((l) => /FMCSA manual/.test(l) && /fmcsa\.dot\.gov/.test(l)));
  assert.equal(c.unclear, 'Which state handbook the exam follows.');
  const by = Object.fromEntries(c.choices.map((ch) => [ch.decision, ch]));
  assert.deepEqual(Object.keys(by), ['kept', 'right', 'change', 'reword', 'none']);
  assert.equal(by.change.label, 'Change the answer to C) 4 seconds');
  assert.equal(by.change.detail, 'Change the answer to C) 4 seconds');
  assert.match(by.change.email, /Once the change merges you are asked to okay/);
  assert.equal(by.reword.detail, 'Ask for the minimum distance at under 40 mph.');
  assert.match(by.kept.email, /^Emails the student now/);
  assert.equal(by.none.email, 'No email.');
  for (const ch of c.choices) assert.ok(ch.email && ch.question, ch.decision);
  assert.ok(!/—/.test(JSON.stringify(c)), 'no em dashes');
});

test('"fixed" is offered only once a fix has merged, and a guest gets no email from any choice', () => {
  const base = { report: { ...report, hasEmail: false }, examName: 'CDL', question, fixMerged: false };
  assert.ok(!buildHeldReportCard(base).choices.some((c) => c.decision === 'fixed'));
  const merged = buildHeldReportCard({ ...base, fixMerged: true });
  assert.ok(merged.choices.some((c) => c.decision === 'fixed'));
  for (const c of merged.choices) assert.ok(!/Emails the student/.test(c.email), c.decision);
});

test('a settled report offers its own reply first, and says only the okay is left', () => {
  const pick = (outcome, over = {}) => buildHeldReportCard({ report: { ...report, outcome }, examName: 'CDL', question, fixMerged: false, ...over });
  assert.deepEqual(pick('right').choices.map((c) => c.decision), ['right', 'change', 'reword', 'none']);
  // Fixed offers "fixed" even though the finding closed a moment before the report did.
  assert.deepEqual(pick('fixed').choices.map((c) => c.decision), ['fixed', 'none']);
  assert.deepEqual(pick('removed', { question: undefined }).choices.map((c) => c.decision), ['removed', 'none']);
  for (const o of ['right', 'fixed', 'removed']) assert.match(pick(o).unclear, /only emailed if you okay it/);
});

test('an old report with nothing recorded says so plainly, never "No note recorded"', () => {
  const c = buildHeldReportCard({ report: { ...report, checked: '' }, examName: 'CDL', question, fixMerged: false });
  assert.equal(c.found.length, 1);
  assert.match(c.found[0], /kept no note/);
  assert.doesNotMatch(JSON.stringify(c), /No note recorded/);
  // A question gone from the bank can't be changed or reworded.
  const gone = buildHeldReportCard({ report, examName: 'CDL', fixMerged: false });
  assert.equal(gone.question, null);
  assert.ok(!gone.choices.some((c) => c.decision === 'change' || c.decision === 'reword'));
});

test('answer letters read as the option text', () => {
  assert.equal(answerText('A, C', ['x', 'y', 'z']), 'A) x; C) z');
  assert.equal(answerText(['B'], []), 'B');
  assert.equal(answerText(undefined, ['x']), '');
});

test('fix runs record every finding: fixed, dismissed or unsettled with what they found', () => {
  const rows = parseResolutions([
    { id: 'cdl__CDL-001', status: 'unsettled', note: 'n', found: ' read  it ', unclear: 'u', sources: ['https://a.gov/x', 'not a url'] },
    { id: 'cdl__CDL-002', status: 'fixed', note: 'changed' },
  ]);
  assert.deepEqual(rows[0], { id: 'cdl__CDL-001', status: 'unsettled', note: 'n', found: 'read it', unclear: 'u', sources: ['https://a.gov/x'] });
  assert.equal(settlesAny(rows), true);
  assert.equal(settlesAny([rows[0]]), false);
  assert.throws(() => parseResolutions([{ id: 'cdl__X', status: 'maybe' }]));
  assert.throws(() => parseResolutions([{ id: '../x', status: 'fixed' }]));
  let notes;
  for (let i = 0; i < MAX_FIX_NOTES + 2; i++) notes = withFixNote(notes, { at: String(i), status: 'unsettled', note: String(i) });
  assert.equal(notes.length, MAX_FIX_NOTES);
  assert.equal(notes.at(-1).note, String(MAX_FIX_NOTES + 1));
});

test('a finding given up on closes its reports with what the last run found', () => {
  assert.match(gaveUpNote(3, undefined), /No fix run recorded/);
  const n = gaveUpNote(3, [{ at: 'x', status: 'unsettled', note: 'n', found: 'The manual says 3 seconds.', unclear: 'Which edition applies.' }]);
  assert.match(n, /^Not settled after 3 fix runs/);
  assert.match(n, /Last run found: The manual says 3 seconds\. Still unclear: Which edition applies\./);
});

test('the audit keeps fix notes, leaves unsettled findings open and never dismisses John\'s call', () => {
  const audit = readFileSync('scripts/question-audit.ts', 'utf8');
  assert.match(audit, /if \(r\.status === "unsettled"\) continue;/);
  assert.match(audit, /r\.status === "dismissed" && snap\.data\(\)!\.ownerAsk/);
  assert.match(audit, /gaveUpNote\(attempts, f\.fixNotes\)/);
  assert.match(audit, /if \(r\.ownerAsk\) continue;/);
  const wf = readFileSync('.github/workflows/question-audit.yml', 'utf8');
  assert.match(wf, /--notes "\$RUNNER_TEMP\/resolutions\.json"/);
  assert.match(wf, /"unsettled"/);
  assert.match(wf, /John decided/);
});

test('a call to change the question drops its old dashboard card, so the later email is asked about again', () => {
  const src = readFileSync('lib/server/heldReportDecision.ts', 'utf8');
  for (const f of ['dashQuestionId', 'dashButtons', 'ownerNotifiedAt']) assert.match(src, new RegExp(`${f}: FieldValue\\.delete\\(\\)`));
});

test('a decision from the Ops tab is checked before it is used', async () => {
  const { parseDecision } = require('../lib/server/heldReportDecision.ts');
  assert.equal(parseDecision({ id: 'abc', decision: 'maybe' }), null);
  assert.equal(parseDecision({ id: 'a/b', decision: 'kept' }), null);
  assert.deepEqual(parseDecision({ id: 'abc', decision: 'change', detail: '  B  ' }), { id: 'abc', decision: 'change', detail: 'B' });
});
