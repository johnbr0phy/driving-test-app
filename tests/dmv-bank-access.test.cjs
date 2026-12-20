require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { states } = require('../data/states.ts');
const { dmvLanguagesFor } = require('../lib/testLanguage.ts');
const { getDmvBank } = require('../lib/server/dmvBank.ts');
const { dmvStepQuestions, nextDmvQuestion } = require('../lib/dmvQuestions.ts');
const { getTrainingSetQuestions } = require('../lib/testGenerator.ts');

test('DMV returns only steps 1 and 2 for free in every supported translation and state', () => {
  for (const { code } of states) {
    for (const language of dmvLanguagesFor(code)) {
      const free = getDmvBank(code, language, false);
      const full = getDmvBank(code, language, true);
      assert.equal(free.length, 100);
      assert.equal(full.length, 200);
      const publicIds = new Set(free.map(q => q.questionId));
      for (let step = 1; step <= 4; step++) {
        const expected = getTrainingSetQuestions(step, code, language);
        assert.deepEqual(dmvStepQuestions(full, step), expected);
        assert.deepEqual(dmvStepQuestions(free, step), step <= 2 ? expected : []);
        assert.equal(expected.filter(q => q.state === code).length, 10);
        assert.equal(expected.filter(q => q.state === "ALL").length, 40);
        if (step > 2) assert.ok(!expected.some(q => publicIds.has(q.questionId)));
      }
    }
  }
});

test('DMV rejects unrecognized states and unoffered languages even with Premium', () => {
  for (const [state, language] of [['ALL', 'en'], ['ZZ', 'en'], ['CA', 'hu'], ['CA', ''], ['', 'es']]) {
    for (const paid of [false, true]) assert.deepEqual(getDmvBank(state, language, paid), []);
  }
});

test('an existing local attempt can resume only its own DMV state and step', () => {
  const free = getDmvBank('CA', 'en', false);
  const questions = getTrainingSetQuestions(4, 'CA');
  const prior = { selectedState: 'CA', currentTests: {}, completedTests: [{ testNumber: 4, state: 'CA', questions }] };
  assert.deepEqual(dmvStepQuestions(free, 4, prior), questions);
  assert.deepEqual(dmvStepQuestions(free, 3, prior), []);
  assert.deepEqual(dmvStepQuestions(free, 4, { ...prior, selectedState: 'NY' }), []);
  const saved = { ...prior, completedTests: [], currentTests: { 4: { questions } } };
  assert.deepEqual(dmvStepQuestions(free, 4, saved), questions);
  assert.deepEqual(dmvStepQuestions(free, 4, { ...saved, selectedState: 'NY' }), []);
  const ids = questions.map(q => q.questionId);
  assert.equal(nextDmvQuestion(questions, ids.slice(0, -1), [ids.at(-1)]).questionId, ids.at(-1));
  assert.equal(nextDmvQuestion(questions, ids), null);
});

test('DMV client routes import neither the full question generator nor bank data', () => {
  for (const file of ['app/stats/page.tsx', 'app/test/[id]/page.tsx', 'app/training/page.tsx',
    'hooks/useDmvBank.ts', 'lib/dmvQuestions.ts']) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /from ["'][^"']*(?:testGenerator|data\/questions|server\/dmvBank)/, file);
  }
});

test('public community stats never serialize the question payload from old nightly documents', async () => {
  const rate = { questionId: 'U-123', wrong: 7, total: 10, errorRate: 70 };
  const data = () => ({ totalUsers: 42, questions: [{
    ...rate, question: 'withheld', correctAnswer: 'withheld', options: ['withheld'], explanation: 'withheld',
  }] });
  const db = { collection: () => ({ doc: () => ({ get: async () => ({ exists: true, data }) }) }) };
  const moduleId = require.resolve('../lib/firebase-admin.ts');
  require.cache[moduleId] = { id: moduleId, filename: moduleId, loaded: true, exports: { getAdminDb: () => db } };
  const { GET } = require('../app/api/community-stats/route.ts');
  const response = await GET({ nextUrl: new URL('https://example.org/?lang=es') });
  assert.deepEqual(await response.json(), { questions: [rate], totalUsers: 42, updatedAt: null });
});
