require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { getTigerAsset, hasTigerSet } = require('../lib/tigerAssets.ts');
const { getTigerFace } = require('../lib/resultsCopy.ts');
const { shareImageUrl } = require('../lib/shareImageUrl.ts');

test('OTR and COTA use one complete occupational therapy mascot set', () => {
  const images = [];
  for (let i = 1; i <= 8; i++) {
    const asset = '/tigers/otr/tiger_face_0' + i + '.png';
    assert.equal(getTigerAsset('otr', i), asset);
    assert.equal(getTigerAsset('cota', i), asset);
    const png = readFileSync(path.join(__dirname, '..', 'public', asset));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 512);
    assert.equal(png.readUInt32BE(20), 512);
    assert.equal(png[25], 6, 'PNG must be RGBA');
    images.push(png.toString('base64'));
  }
  assert.equal(new Set(images).size, 8);
  for (const id of ['otr', 'cota']) {
    assert.equal(hasTigerSet(id), true);
    assert.equal(getTigerAsset(id), '/tigers/otr/tiger_face_03.png');
    for (const [score, expression] of [[100,1],[99,2],[85,2],[84,3],[70,3],[69,4],[55,4],[54,5],[40,5],[39,6],[25,6],[24,7],[10,7],[9,8],[0,8]]) {
      assert.equal(getTigerFace(score, id), getTigerAsset(id, expression));
    }
    assert.equal(shareImageUrl(id), '/og/' + id + '?v=occupational-therapy-mascot-1');
  }
  assert.equal(getTigerAsset('nptept'), '/tigers/nptepta/tiger_face_03.png');
  assert.equal(getTigerAsset('nptepta'), '/tigers/nptepta/tiger_face_03.png');
});
