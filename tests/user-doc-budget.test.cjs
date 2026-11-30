require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { fitUserDocPayload, firestoreSize, USER_DOC_BUDGET, FIRESTORE_DOC_LIMIT } = require('../lib/userDocBudget.ts');
const { compactCompletedTests, expandCompletedTests } = require('../lib/testHistoryCompact.ts');
const cdl = require('../data/cdl-questions.json');

let clock = 1_700_000_000_000;
function attempt(testNumber, state, offset = 0) {
  const at = (clock += 60_000);
  const questions = cdl.slice(offset, offset + 50).map((q) => ({ ...q }));
  return {
    id: `test-${state}-${testNumber}-${at}`,
    testNumber,
    state,
    questions,
    answers: questions.map((q) => ({ questionId: q.questionId, userAnswer: 'A', isCorrect: q.correctAnswer === 'A' })),
    startedAt: new Date(at - 600_000).toISOString(),
    completedAt: new Date(at).toISOString(),
    score: 30,
    totalQuestions: 50,
  };
}
const history = (n) =>
  Array.from({ length: n }, (_, i) => ({ questionId: `Q${i}`, isCorrect: i % 2 === 0, answeredAt: new Date(clock + i).toISOString() }));

test('a payload under the budget goes out untouched', () => {
  const payload = { completedTests: [attempt(1, 'CA')], trainingAnswerHistory: history(10), selectedState: 'CA' };
  const r = fitUserDocPayload(payload);
  assert.equal(r.payload, payload);
  assert.equal(r.testsTrimmed, 0);
  assert.equal(r.historyDropped, 0);
});

test('an account with many different tests fits, oldest question text first, answers kept', () => {
  const tests = [];
  for (let s = 0; s < 60; s++) tests.push(attempt(1, `X${s}`, (s * 50) % 300));
  const payload = { completedTests: tests, trainingAnswerHistory: history(100) };
  assert.ok(firestoreSize(payload) > FIRESTORE_DOC_LIMIT, 'fixture must be over the limit');
  const r = fitUserDocPayload(payload);
  assert.ok(r.after <= USER_DOC_BUDGET);
  assert.ok(r.testsTrimmed > 0);
  assert.equal(r.historyDropped, 0, 'history is only cut once old tests are not enough');
  const out = r.payload.completedTests;
  assert.equal(out.length, 60, 'no test is dropped');
  out.forEach((s, i) => assert.equal(s.answers.length, 50, `answers kept on test ${i}`));
  assert.equal(out[0].questions.length, 0, 'the oldest loses its question text');
  assert.equal(out[59].questions.length, 50, 'the newest keeps it');
  assert.equal(payload.completedTests[0].questions.length, 50, 'input not changed');
});

test('a pointer never outlives the attempt it points at', () => {
  const tests = [];
  // Retakes of the same test compact into pointers at the newest attempt.
  for (let i = 0; i < 3; i++) tests.push(attempt(1, 'CA'));
  for (let s = 0; s < 60; s++) tests.push(attempt(1, `X${s}`, (s * 50) % 300));
  const stored = compactCompletedTests(tests);
  assert.ok(stored.some((s) => s.qref), 'fixture has pointers');
  const r = fitUserDocPayload({ completedTests: stored });
  const out = r.payload.completedTests;
  const ids = new Map(out.map((s) => [s.id, s]));
  for (const s of out) {
    if (typeof s.qref === 'string') assert.ok(ids.get(s.qref).questions.length > 0, 'target still whole');
  }
  // And it loads back without errors.
  expandCompletedTests(JSON.parse(JSON.stringify(out)));
});

test('a long training history is cut oldest first when tests are not enough', () => {
  const payload = { completedTests: [attempt(1, 'CA')], trainingAnswerHistory: history(20_000) };
  assert.ok(firestoreSize(payload) > FIRESTORE_DOC_LIMIT);
  const r = fitUserDocPayload(payload);
  assert.ok(r.after <= USER_DOC_BUDGET);
  assert.ok(r.historyDropped > 0);
  const h = r.payload.trainingAnswerHistory;
  assert.equal(h[h.length - 1].questionId, 'Q19999', 'newest answers kept');
  assert.equal(h[0].questionId, `Q${r.historyDropped}`);
});

test('firestoreSize follows Firestore rules', () => {
  assert.equal(firestoreSize('abc'), 4);
  assert.equal(firestoreSize(1), 8);
  assert.equal(firestoreSize(true), 1);
  assert.equal(firestoreSize({ ab: 'c' }), 3 + 2);
  assert.equal(firestoreSize(['é']), 3);
});
