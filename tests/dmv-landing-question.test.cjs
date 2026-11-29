require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { dmvLandingTryQuestions } = require('../lib/dmvLandingTryQuestion.ts');
const { getTrainingSetQuestions } = require('../lib/testGenerator.ts');
const { states } = require('../data/states.ts');

test('the DMV landing answer maps to the real Set 1 question in every state and language', () => {
  const questions = dmvLandingTryQuestions();
  assert.deepEqual(Object.keys(questions), ['en', 'es', 'vi', 'ko', 'zh']);
  for (const [lang, q] of Object.entries(questions)) {
    assert.equal(q.questionId, questions.en.questionId);
    assert.equal(q.setId, 1);
    assert.equal(q.examId, 'dmv');
    assert.equal(q.practiceHref, '/dmv/dashboard');
    for (const state of states) {
      const bank = getTrainingSetQuestions(1, state.code, lang).find(x => x.questionId === q.questionId);
      assert.ok(bank, `${lang}/${state.code}: sample belongs to Set 1`);
      assert.equal(bank.type, 'Universal');
      assert.equal(q.stem, bank.question);
      assert.equal(q.explanation, bank.explanation);
      assert.equal(q.options[q.correctIndex], bank[`option${bank.correctAnswer}`]);
      q.options.forEach((option, i) => assert.equal(option, bank[`option${q.optionOrder[i]}`]));
    }
  }
});
