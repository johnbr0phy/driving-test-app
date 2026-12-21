// Each state landing asks a question that names its state, recorded in that
// state version's own sets (lib/landingTryQuestion.ts, StateExamLanding).
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
require('tsx/cjs');

const { STATE_FAMILY_REGISTRY } = require('../lib/stateFamilies.ts');
for (const family of STATE_FAMILY_REGISTRY) require(`../lib/banks/${family.bankModule}.ts`);
const { EXAM_VARIANTS: ALL_VARIANTS } = require('../lib/exams.ts');
const { STATE_FAMILIES } = require('../lib/stateLandings.ts');
// Only families with state landings.
const EXAM_VARIANTS = ALL_VARIANTS.filter((v) => STATE_FAMILIES.includes(v.variantOf));
const { getExamRoutes } = require('../lib/examRoutes.ts');
const { pickLandingTryQuestion } = require('../lib/landingTryQuestion.ts');
const { landingPracticePlan } = require('../lib/landingPracticePlan.ts');

test('every state version gets a try question naming its state, from its own bank', () => {
  assert.ok(EXAM_VARIANTS.length >= 46);
  for (const v of EXAM_VARIANTS) {
    const state = v.jurisdiction.name;
    const q = pickLandingTryQuestion(getExamRoutes(v.id).dashboard, undefined, { examId: v.id, mention: state });
    assert.ok(q, `${v.id}: no try question`);
    assert.equal(q.examId, v.id, `${v.id}: recorded on another exam`);
    const plan = landingPracticePlan(q);
    assert.equal(plan.dashboard, getExamRoutes(v.id).dashboard);
    assert.equal(plan.current.href, q.practiceHref);
    assert.ok(plan.more.every(s => s.href.startsWith(v.slug + '/')));
    assert.ok(q.stem.includes(state), `${v.id}: "${q.stem}" does not name ${state}`);
    assert.ok(q.practiceHref.startsWith(getExamRoutes(v.id).dashboard.replace(/\/dashboard$/, '')), `${v.id}: ${q.practiceHref}`);
  }
});

test('the state landing turns the card on for its own state version', () => {
  const src = readFileSync('components/exam/StateExamLanding.tsx', 'utf8');
  assert.match(src, /tryFrom=\{\{ examId: variant\.id, mention: state \}\}/);
  assert.doesNotMatch(src, /tryQuestion=\{false\}/);
});
