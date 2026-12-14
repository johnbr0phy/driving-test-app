require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { computeMissSummary, testMissNote } = require('../lib/missedQuestions.ts');

// "Perfect record" showed beside a 36% best on an RBT full-length mock (Dec 14
// 2026): the mock shares questions with the practice tests, so its misses were
// counted on whichever test saw the question first, and attempts whose question
// text the size budget had dropped were not counted at all.

const q = (id) => ({ questionId: id, question: `Q ${id}`, optionA: 'a', optionB: 'b', optionC: 'c', optionD: 'd', correctAnswer: 'A', category: 'x' });
let clock = 0;
function attempt(testNumber, ids, rightIds, { keepText = true } = {}) {
  const right = new Set(rightIds);
  const questions = ids.map(q);
  return {
    id: `t-${testNumber}-${++clock}`,
    testNumber,
    state: 'RBT',
    questions: keepText ? questions : [],
    answers: ids.map((id) => ({ questionId: id, userAnswer: right.has(id) ? 'A' : 'B', isCorrect: right.has(id) })),
    startedAt: new Date(clock * 1000),
    completedAt: new Date(clock * 1000 + 500),
    score: right.size,
    totalQuestions: ids.length,
  };
}
const ids = (from, n) => Array.from({ length: n }, (_, i) => `RBT-${from + i}`);
const TESTS = [10801, 10802, 10806];

test('a mock that shares questions with an earlier test keeps its own misses', () => {
  const pool = ids(1, 50);
  const sessions = [
    attempt(10801, pool, []), // all wrong on the practice test first
    attempt(10806, pool, pool.slice(0, 18)), // 36% on the mock
    attempt(10806, pool, pool.slice(0, 10)),
  ];
  const s = computeMissSummary(sessions, 'RBT', TESTS);
  const mock = s.perTest.get(10806);
  assert.equal(mock.attempts, 2);
  assert.equal(mock.everMissed, 40);
  assert.equal(mock.stillMissed, 40);
  assert.equal(mock.drillable, 40);
  assert.equal(mock.perfect, false);
  assert.equal(testMissNote(mock), null);
  assert.equal(s.stillMissedByTest.get(10806).length, 40);
  assert.ok(s.stillMissedByTest.get(10806).every((e) => e.testNumber === 10806));
});

test('attempts whose question text was trimmed still count their misses', () => {
  const pool = ids(100, 50);
  const sessions = [attempt(10806, pool, pool.slice(0, 18), { keepText: false })];
  const mock = computeMissSummary(sessions, 'RBT', TESTS).perTest.get(10806);
  assert.equal(mock.stillMissed, 32);
  assert.equal(mock.drillable, 0, 'nothing to drill without text');
  assert.equal(testMissNote(mock), null);
});

test('trimmed text is borrowed from another attempt that kept it', () => {
  const pool = ids(200, 5);
  const sessions = [attempt(10806, pool, [], { keepText: false }), attempt(10801, pool, pool)];
  const s = computeMissSummary(sessions, 'RBT', TESTS);
  assert.equal(s.perTest.get(10806).drillable, 5);
  assert.equal(s.stillMissedByTest.get(10806)[0].question.question, 'Q RBT-200');
});

test('"Perfect record" only when every attempt was all right', () => {
  const pool = ids(300, 10);
  const s = computeMissSummary([attempt(10801, pool, pool), attempt(10801, pool, pool)], 'RBT', TESTS);
  assert.equal(testMissNote(s.perTest.get(10801)), 'perfect');

  const noAnswers = { ...attempt(10802, pool, pool.slice(0, 3)), answers: [] };
  assert.equal(testMissNote(computeMissSummary([noAnswers], 'RBT', TESTS).perTest.get(10802)), null);
});

test('"All misses fixed" once the latest attempt gets every miss right', () => {
  const pool = ids(400, 10);
  const s = computeMissSummary([attempt(10801, pool, pool.slice(0, 7)), attempt(10801, pool, pool)], 'RBT', TESTS);
  const t1 = s.perTest.get(10801);
  assert.equal(t1.everMissed, 3);
  assert.equal(t1.stillMissed, 0);
  assert.equal(testMissNote(t1), 'fixed');
});

test('both dashboards pick the note from testMissNote, and the drill uses the per-test list', () => {
  const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  for (const f of ['components/exam/ExamDashboard.tsx', 'app/dmv/dashboard/page.tsx']) {
    const src = read(f);
    assert.match(src, /testMissNote\(testMisses\)/, f);
    assert.doesNotMatch(src, /everMissed > 0\s*\?\s*t\("dashboard\.allMissesFixed"\)/, f);
  }
  assert.match(read('components/MissDrill.tsx'), /stillMissedByTest\.get\(testFilter\)/);
});
