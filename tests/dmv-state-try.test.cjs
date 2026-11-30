// Every DMV state landing asks one of its own questions in the hero try card
// (lib/dmvLandingTryQuestion.ts, components/DmvStateTry.tsx).
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
require('tsx/cjs');

const { states } = require('../data/states.ts');
const { dmvStateTryQuestion } = require('../lib/dmvLandingTryQuestion.ts');

test('every state has a state-specific try question from its own Set 1', () => {
  const qs = require('../data/questions.json');
  const byId = new Map(qs.map((q) => [q.questionId, q]));
  for (const s of states) {
    const q = dmvStateTryQuestion(s.code);
    assert.ok(q, `${s.code} has no try question`);
    const src = byId.get(q.questionId);
    assert.equal(src.type, 'State-Specific', s.code);
    assert.equal(src.state, s.code, s.code);
    assert.equal(q.setId, 1);
    assert.equal(q.options[q.correctIndex], [src.optionA, src.optionB, src.optionC, src.optionD][src.correctIndex], `${s.code} key`);
  }
});

test('the state card records only for this state or a visitor with no state', () => {
  const src = readFileSync('components/DmvStateTry.tsx', 'utf8');
  assert.match(src, /!selectedState \|\| selectedState === stateCode/);
  assert.match(src, /if \(!ours\) return false;/);
});
