require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');

// Exercise the registered tools, real DMV question selection and progress code offline.
const users = new Map();
const db = {
  collection: () => ({ doc: uid => ({ id: uid, get: async () => ({ exists: true, data: () => users.get(uid) }) }) }),
  doc: () => ({ set: async () => {} }), // Best-effort analytics counter.
  runTransaction: fn => fn({
    get: ref => ref.get(),
    update(ref, fields) {
      const user = users.get(ref.id);
      for (const [key, value] of Object.entries(fields)) {
        if (key.startsWith('trainingSets.')) user.trainingSets[key.split('.')[1]] = value;
      }
    },
  }),
};
const path = require.resolve('../lib/firebase-admin.ts');
require.cache[path] = { id: path, filename: path, loaded: true, exports: { getAdminDb: () => db } };

const { registerTools } = require('../lib/server/mcp-tools.ts');
const { getTrainingSetQuestions } = require('../lib/testGenerator.ts');
const questions = set => getTrainingSetQuestions(set, 'CA');
const mastered = set => ({ masteredIds: questions(set).map(q => q.questionId), wrongQueue: [] });

function learner(uid, extraSets = {}, isPremium = false) {
  users.set(uid, {
    selectedState: 'CA', subscription: { isPremium },
    trainingSets: { 1: mastered(1), 2: mastered(2), ...extraSets },
  });
  const handlers = {};
  registerTools({ registerTool(name, _, handler) { handlers[name] = handler; }, registerPrompt() {} }, { userId: uid });
  return async (tool, args = {}) => {
    const result = await handlers[tool]({ quiz: 'dmv', ...args });
    assert.ok(!result.isError, result.content[0].text);
    return JSON.parse(result.content[0].text);
  };
}

test('the last free answer is graded and reports the same lock as quiz_me', async () => {
  const set = mastered(2);
  const questionId = set.masteredIds.pop();
  const call = learner('free', { 2: set });
  const { question } = await call('quiz_me');
  assert.equal(question.questionId, questionId);
  const answer = questions(2).find(q => q.questionId === questionId).correctAnswer;
  const grade = await call('answer', { questionId, answer });
  assert.equal(grade.isCorrect, true);
  assert.equal(grade.progress.complete, true);
  assert.equal(grade.next, null);
  const lock = await call('quiz_me');
  assert.equal(lock.question, undefined);
  assert.equal(lock.locked, true);
  assert.equal(lock.complete, false);
  assert.match(lock.message, /set 3/i);
  assert.match(lock.premium.url, /\/upgrade$/);
  for (const key of ['locked', 'complete', 'message', 'premium']) assert.deepEqual(grade[key], lock[key]);
});

test('free users can resume Set 4 behind a locked Set 3', async () => {
  const call = learner('resume', { 4: { masteredIds: [], wrongQueue: [questions(4)[0].questionId] } });
  const result = await call('quiz_me');
  assert.equal(result.progress.set, 4);
  assert.ok(questions(4).some(q => q.questionId === result.question.questionId));
});

test('Premium users start Set 3 after mastering Sets 1 and 2', async () => {
  const result = await learner('paid', {}, true)('quiz_me');
  assert.equal(result.progress.set, 3);
  assert.ok(questions(3).some(q => q.questionId === result.question.questionId));
});

test('a reset needs fresh access before it can clear DMV progress', async () => {
  const { resetTrainingSet } = require('../lib/server/progress.ts');
  for (const id of [1, 2, 3, 4]) {
    for (const paid of [false, true]) {
      const uid = `reset-${id}-${paid}`;
      const progress = mastered(id);
      learner(uid, { [id]: progress }, paid);
      const result = await resetTrainingSet(uid, id);
      const sets = users.get(uid).trainingSets;
      if (id >= 3 && !paid) {
        assert.equal(result.ok, false);
        assert.equal(result.code, 'PREMIUM_REQUIRED');
        assert.deepEqual(sets[id], mastered(id));
      } else {
        assert.deepEqual(result, { ok: true, data: { setId: id } });
        assert.deepEqual(sets[id], { masteredIds: [], wrongQueue: [] });
      }
    }
  }
});
