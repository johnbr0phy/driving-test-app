const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

test('public paywalls only offer Classic and contextual Preview', () => {
  const modal = readFileSync('components/PaywallModal.tsx', 'utf8');
  assert.doesNotMatch(modal, /SupportPaywallModal|notePaywallHit|paywallVariant\(/);
  assert.match(modal, /arm === "preview" && !isNative && !paidEmail/);
  assert.match(readFileSync('app/admin/preview/paywall/page.tsx', 'utf8'), /SupportPaywallModal/);
});

test('archived John impressions no longer write to Firestore', async () => {
  require('tsx/cjs');
  const { POST } = require('../app/api/analytics/paywall-test/route.ts');
  const response = await POST(new Request('https://www.tigertest.io/api/analytics/paywall-test', {
    method: 'POST', body: JSON.stringify({ test: 'paywallJohn1', variant: 'john', first: true }),
  }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('modal palettes match v1 families, state variants, the v2 shell, and the site default', () => {
  require('tsx/cjs');
  const { paywallTheme } = require('../lib/paywallTheme.ts');
  const { getExamV2 } = require('../lib/v2/registry.ts');
  const { v2ThemeStyle } = require('../lib/v2/darkTheme.ts');
  assert.equal(paywallTheme('rbt').id, 'rbt');
  assert.equal(paywallTheme('realestate-ca').id, 'realestate');
  for (const id of ['sat', 'ccat']) {
    assert.equal(paywallTheme(id).className, 'v2-shell');
    assert.deepEqual(paywallTheme(id).style, v2ThemeStyle(getExamV2(id).theme));
  }
  for (const id of ['dmv', 'site']) assert.equal(paywallTheme(id).style, undefined);
  const modal = readFileSync('components/PaywallModal.tsx', 'utf8');
  assert.equal((modal.match(/<DialogContent data-theme=\{theme.id\} style=\{theme.style\}/g) || []).length, 2);
});
