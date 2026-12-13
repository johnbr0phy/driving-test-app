// State landings of real estate and insurance (lib/stateLandings.ts): every
// state version of those families has one indexable page under its family landing.
const test = require('node:test');
const assert = require('node:assert/strict');
require('tsx/cjs');

const { EXAM_VARIANTS } = require('../lib/exams.ts');
const { STATE_FAMILIES, allStateLandings, stateVariantBySlug, stateExamFacts } = require('../lib/stateLandings.ts');

// Every state version of a family has a landing, notary included (Dec 2026).
const LANDED = EXAM_VARIANTS.filter((e) => STATE_FAMILIES.includes(e.variantOf));

test('every state version has a unique landing that resolves back to it', () => {
  const pages = allStateLandings();
  assert.equal(pages.length, LANDED.length);
  assert.deepEqual(EXAM_VARIANTS.filter((e) => !LANDED.includes(e)).map((e) => e.id), []);
  assert.ok(pages.some((p) => p.path === '/notary-practice-test/california'));
  assert.ok(pages.some((p) => p.path === '/notary-practice-test/new-york'));
  assert.equal(new Set(pages.map((p) => p.path)).size, pages.length);
  for (const { variant, path } of pages) {
    assert.match(path, /^\/[a-z-]+-practice-test\/[a-z-]+$/);
    assert.equal(stateVariantBySlug(variant.variantOf, path.split('/').pop()).id, variant.id);
  }
});

test('state facts are short rows keyed by a real state version', () => {
  const ids = new Set(EXAM_VARIANTS.map((e) => e.id));
  const facts = require('../lib/stateExamFacts.json');
  for (const [id, f] of Object.entries(facts)) {
    assert.ok(ids.has(id), id);
    assert.ok(f.rows.length > 0 && f.rows.every((r) => r.label && r.value.length <= 200), id);
  }
  assert.ok(stateExamFacts('realestate-tx').rows.length > 3);
  assert.ok(stateExamFacts('notary-ca').rows.length > 3);
  assert.ok(stateExamFacts('notary-ny').rows.length > 3);
});

test('insurance state cards include every registered landing even without a custom summary', () => {
  const { insuranceStatePractice } = require('../lib/stateLandings.ts');
  for (const family of ['insurance', 'pnc']) {
    const cards = insuranceStatePractice(family, { Texas: 'Local summary', Unknown: 'Ignore me' });
    const paths = allStateLandings().filter(p => p.variant.variantOf === family).map(p => p.path);
    assert.deepEqual(cards.map(c => c.href), paths);
    assert.equal(cards.find(c => c.name === 'Texas').body, 'Local summary');
    assert.match(cards.find(c => c.name === 'Arkansas').body, /150 practice questions.*Arkansas law/);
  }
});
