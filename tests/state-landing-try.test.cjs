// Every state-version landing (real estate, life and health, P&C) asks a
// question on its own state's law in the hero try card, recorded in that
// state version's own sets (lib/landingTryQuestion.ts, StateExamLanding).
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
require('tsx/cjs');

require('../lib/banks/realEstateStates.ts');
require('../lib/banks/lifeHealthStates.ts');
require('../lib/banks/propertyCasualtyStates.ts');
require('../lib/banks/notaryStates.ts');
require('../lib/banks/cnaStates.ts');
require('../lib/banks/securityStates.ts');
const { EXAM_VARIANTS: ALL_VARIANTS } = require('../lib/exams.ts');
const { STATE_FAMILIES } = require('../lib/stateLandings.ts');
// Only families with state landings (notary states use the family landing).
const EXAM_VARIANTS = ALL_VARIANTS.filter((v) => STATE_FAMILIES.includes(v.variantOf));
const { getExamRoutes } = require('../lib/examRoutes.ts');
const { pickLandingTryQuestion } = require('../lib/landingTryQuestion.ts');

test('every state version gets a try question naming its state, from its own bank', () => {
  assert.ok(EXAM_VARIANTS.length >= 46);
  for (const v of EXAM_VARIANTS) {
    const state = v.jurisdiction.name;
    const q = pickLandingTryQuestion(getExamRoutes(v.id).dashboard, undefined, { examId: v.id, mention: state });
    assert.ok(q, `${v.id}: no try question`);
    assert.equal(q.examId, v.id, `${v.id}: recorded on another exam`);
    assert.ok(q.stem.includes(state), `${v.id}: "${q.stem}" does not name ${state}`);
    assert.ok(q.practiceHref.startsWith(getExamRoutes(v.id).dashboard.replace(/\/dashboard$/, '')), `${v.id}: ${q.practiceHref}`);
  }
});

test('the state landing turns the card on for its own state version', () => {
  const src = readFileSync('components/exam/StateExamLanding.tsx', 'utf8');
  assert.match(src, /tryFrom=\{\{ examId: variant\.id, mention: state \}\}/);
  assert.doesNotMatch(src, /tryQuestion=\{false\}/);
});
