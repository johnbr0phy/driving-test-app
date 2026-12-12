// The ID register for state versions (lib/stateIdBands.ts) must stay true: no other
// exam may take ids inside the free state bands, and every state version must sit in
// a legacy state range or on a block of 50 inside a band.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ALL_EXAMS, EXAM_VARIANTS, examSetBase, examTestTotal } = require('../lib/exams.ts');
const { STATE_ID_BANDS, STATE_ID_BLOCK, inStateBand, isStateBlockBase, nextStateIdBase } = require('../lib/stateIdBands.ts');

/** Every test and training set id an exam uses. */
function idsOf(e) {
  const ids = [];
  for (let i = 1; i <= examTestTotal(e); i++) ids.push(e.idBase + i);
  const setBase = examSetBase(e);
  for (let i = 1; i <= e.trainingSets.length; i++) ids.push(setBase + i);
  return ids;
}

test('no exam except a state version uses an id inside the state bands', () => {
  for (const e of ALL_EXAMS) {
    if (e.variantOf) continue;
    const hit = idsOf(e).find(inStateBand);
    assert.equal(hit, undefined, `${e.id} uses id ${hit}, which is reserved for state versions in lib/stateIdBands.ts`);
  }
});

test('every state version sits in a legacy state range or on a block inside a band', () => {
  assert.ok(EXAM_VARIANTS.length > 0);
  for (const v of EXAM_VARIANTS) {
    assert.ok(isStateBlockBase(v.idBase), `${v.id} idBase ${v.idBase} is outside lib/stateIdBands.ts`);
    assert.ok(idsOf(v).every((id) => id > v.idBase && id < v.idBase + STATE_ID_BLOCK), `${v.id} spills out of its block of ${STATE_ID_BLOCK}`);
  }
});

test('the bands hold whole blocks and nextStateIdBase picks a free one', () => {
  for (const b of STATE_ID_BANDS) {
    assert.equal(b.from % STATE_ID_BLOCK, 0);
    assert.equal((b.to + 1) % STATE_ID_BLOCK, 0);
  }
  const taken = EXAM_VARIANTS.map((v) => v.idBase);
  const next = nextStateIdBase(taken);
  assert.ok(inStateBand(next) && isStateBlockBase(next));
  assert.ok(!taken.includes(next));
  assert.equal(nextStateIdBase([35200]), 35250);
  assert.equal(nextStateIdBase([]), 35200);
});
