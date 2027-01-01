// The /admin Questions tab as a sheet (John, Dec 30 2026): one row per student
// report and audit finding, in the columns of the spreadsheet he liked.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { reportRow, findingRow, reportAction, sortSheet, SHEET_ACTIONS } = require('../lib/questionSheet.ts');

const base = { id: 'r1', examId: 'dmv', examName: 'DMV permit test', questionId: 'U-056' };
const q = { question: 'What does it mean?', options: ['No passing', 'Passing', 'Two-way traffic'], answer: 'No passing' };
const rep = { status: 'dismissed', outcome: 'right', reason: 'two_answers', note: ' both  fit ', picked: 2, createdAt: '2026-12-04T10:00:00Z', hasEmail: true, page: '/practice/2', closedReason: 'The key matches.' };

test('a report row carries the sheet columns', () => {
  const r = reportRow(base, rep, undefined, q);
  assert.equal(r.action, 'keep');
  assert.equal(r.answer, 'A) No passing');
  assert.equal(r.picked, 'C) Two-way traffic');
  assert.equal(r.reason, 'More than one answer is right');
  assert.equal(r.words, 'both fit');
  assert.equal(r.who, 'Our answer');
  assert.equal(r.why, 'The key matches.');
  assert.match(r.happened, /waiting for your okay/);
  assert.equal(r.page, '/practice/2');
  assert.equal(reportRow(base, { ...rep, page: 'https://evil.example' }, undefined, q).page, '');
  assert.equal(reportRow(base, { ...rep, picked: null }, undefined, undefined).picked, 'Not recorded');
});

test('the best course of action follows the report, its finding and a note, in that order', () => {
  const open = { status: 'open', verdict: 'wrong_key', createdAt: '2026-12-05T00:00:00Z' };
  assert.equal(reportAction({ ...rep, outcome: null }, undefined), 'checking');
  assert.equal(reportAction({ ...rep, outcome: null }, open), 'change');
  assert.equal(reportAction({ ...rep, outcome: 'kept' }, { status: 'dismissed', gaveUp: true, verdict: 'ambiguous' }), 'reword');
  assert.equal(reportAction({ ...rep, outcome: 'kept' }, undefined), 'look');
  assert.equal(reportAction({ ...rep, outcome: 'removed' }, open), 'removed');
  // A note says the audit was wrong; a later fix settles it for good.
  const note = { action: 'change', who: 'Student', why: 'The guideline says so.' };
  assert.equal(reportAction({ ...rep, sheetNote: note }, undefined), 'change');
  assert.equal(reportRow(base, { ...rep, sheetNote: note }, undefined, q).why, 'The guideline says so.');
  assert.equal(reportAction({ ...rep, sheetNote: note }, { status: 'fixed', closedAt: '2026-12-20T00:00:00Z' }), 'fixed');
  // The pick is a position, so it is not shown against options that changed since.
  assert.equal(reportRow(base, { ...rep, outcome: 'fixed' }, undefined, q).picked, 'Changed since');
  // A fix from before the report does not answer it.
  assert.equal(reportAction(rep, { status: 'fixed', closedAt: '2026-11-01T00:00:00Z' }), 'keep');
  assert.equal(reportAction({ ...rep, sheetNote: { action: 'nonsense' } }, undefined), 'keep');
});

test('no row ever says an unapproved email is on its way', () => {
  for (const outcome of ['fixed', 'right', 'kept', 'removed']) {
    assert.match(reportRow(base, { ...rep, outcome }, undefined, q).happened, /not emailed: waiting for your okay/);
  }
  assert.match(reportRow(base, { ...rep, hasEmail: false }, undefined, q).happened, /left no email/);
  assert.match(reportRow(base, { ...rep, ownerDecision: 'none' }, undefined, q).happened, /closed it with no email/);
});

test('finding rows and the order: waiting for John, then urgency, then newest', () => {
  const f = findingRow({ ...base, id: 'f1' }, { status: 'open', verdict: 'wrong_key', reason: 'Key is off.', correctAnswer: ['B'], attempts: 1, createdAt: '2026-12-05T00:00:00Z' }, q);
  assert.equal(f.action, 'change');
  assert.equal(f.change, 'Change the answer to B) Passing');
  assert.match(f.happened, /tried 1 of 3 times/);
  const row = (id, action, at) => ({ id, action, at });
  const rows = [row('a', 'keep', '1'), row('b', 'change', '1'), row('c', 'fixed', '1'), row('d', 'change', '2')];
  assert.deepEqual(sortSheet(rows, new Set(['c'])).map((r) => r.id), ['c', 'd', 'b', 'a']);
  assert.equal(new Set(SHEET_ACTIONS.map((a) => a.value)).size, 8);
});

test('the tab shows the email before it is sent, and the preview needs an admin', () => {
  const dialog = readFileSync('components/admin/ReplyDialog.tsx', 'utf8');
  assert.match(dialog, /preview=/);
  assert.match(dialog, /sandbox=""/);
  assert.match(dialog, /\(!emails \|\| mail !== null\)/);
  const route = readFileSync('app/api/admin/questions/route.ts', 'utf8');
  assert.ok(route.indexOf('requireAdmin(request)') < route.indexOf('previewReply(getAdminDb()'));
  assert.ok(!/email: r\.email/.test(readFileSync('lib/server/questionSheet.ts', 'utf8')), 'no address in the sheet payload');
});

test('See question returns the exact question of a row, for every engine', async () => {
  const { wholeQuestion } = require('../lib/server/classQuestions.ts');
  const dmv = wholeQuestion('dmv', 'U-034').question;
  assert.equal(dmv.id, 'U-034');
  assert.equal(dmv.format, 'single');
  const raw = require('../data/questions.json').find((x) => x.questionId === 'U-034');
  assert.equal(dmv.stem, raw.question);
  assert.equal(dmv.options[dmv.correct[0]], raw[`option${raw.correctAnswer}`]);
  assert.equal(wholeQuestion('dmv', 'nope'), undefined);
  require('../lib/v2/banks/ks2.ts');
  const { getBank } = require('../lib/v2/bank.ts');
  const v2 = getBank('ks2').questions[5];
  assert.equal(wholeQuestion('ks2', v2.id).question, v2);
});

test('the Questions section alone is full width, and its sheet scrolls inside the screen', () => {
  assert.match(readFileSync('app/admin/page.tsx', 'utf8'), /FULL_WIDTH = new Set\(\["ops\/questions"\]\)/);
  assert.match(readFileSync('components/admin/QuestionSheet.tsx', 'utf8'), /admin-sheet-scroll [^"]*overflow-auto max-h-/);
});
