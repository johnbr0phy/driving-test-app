require('tsx/cjs');
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { EXAM_VARIANTS } = require('../lib/exams.ts');
const { STATE_FAMILIES } = require('../lib/stateFamilies.ts');
const { getSiteTigerAsset, getTigerAsset, hasTigerSet } = require('../lib/tigerAssets.ts');

test('all registered state variants have family artwork for every progress expression', () => {
  // A new family is merged before its first state row, so every family is checked here itself.
  for (const { variantOf } of EXAM_VARIANTS) assert.ok(STATE_FAMILIES.includes(variantOf), variantOf);
  for (const family of STATE_FAMILIES) {
    for (const id of [family, `${family}-ga`]) assert.equal(hasTigerSet(id), true, id);
  }
  for (const { id, variantOf, jurisdiction } of EXAM_VARIANTS) {
    assert.equal(id, `${variantOf}-${jurisdiction.code.toLowerCase()}`);
    assert.equal(hasTigerSet(id), true, id);
    for (const face of [undefined, 1, 2, 3, 4, 5, 6, 7, 8]) {
      const asset = getTigerAsset(id, face);
      assert.equal(asset, getTigerAsset(variantOf, face), id);
      assert.ok(existsSync(path.join(__dirname, '..', 'public', asset)), asset);
    }
  }
});

test('borrowed family artwork, the existing real estate tiger, and generic fallback stay correct', () => {
  assert.equal(getTigerAsset('barber-ca', 8), '/tigers/barber/tiger_face_08.png');
  assert.equal(getTigerAsset('esthetician-tx', 3), '/tigers/esthetics/tiger_face_03.png');
  assert.equal(getTigerAsset('realestate-ca', 3), '/tigers/realestate-lean/tiger_face_03.png');
  assert.equal(getTigerAsset('dmv', 1), '/tigers/driving/tiger_face_01.png');
  assert.equal(hasTigerSet('unknown-ca'), false);
  assert.equal(getTigerAsset('unknown-ca', 8), getSiteTigerAsset(8));
});
