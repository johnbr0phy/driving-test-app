require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { paywallPreviewReport } = require('../lib/server/paywallPreviewReport.ts');
const { PAYWALL_PREVIEW_WINDOW_MS: week } = require('../lib/paywallPreviewTestIds.ts');

const now = Date.parse('2026-05-12T12:00:00Z');
const iso = ms => new Date(ms).toISOString();
const exposure = (id, arm, age, fields = {}) => ({ id, arm, exposedAt: iso(now - age), ...fields });
const payment = (id, arm, paid, status = 'succeeded') => ({
  paywallPreviewId: id, paywallPreviewArm: arm, paywallPreviewPaidAt: iso(paid), status,
});

test('open windows contribute to enrollment and checkout diagnostics, then mature together', () => {
  const exposures = [
    exposure('first', 'classic', week, { checkoutAt: iso(now - 1) }),
    exposure('second', 'classic', week - 1, { checkoutAt: iso(now), continuedAt: iso(now) }),
    exposure('third', 'preview', week + 1, { checkoutAt: iso(now), continuedAt: iso(now - week - 2) }),
    exposure('future', 'preview', -1000),
  ];
  const receipts = [payment('first', 'classic', now - 1), payment('second', 'classic', now), payment('third', 'preview', now)];
  const report = paywallPreviewReport(exposures, receipts, now);
  assert.equal(report.since, iso(now - week - 1));
  assert.deepEqual(report.variants[0], { arm: 'classic', exposed: 2, checkouts: 2, continued: 1, mature: 1, buyers: 1, refunded: 0 });
  assert.deepEqual(report.variants[1], { arm: 'preview', exposed: 1, checkouts: 0, continued: 0, mature: 1, buyers: 0, refunded: 0 });
  assert.equal(paywallPreviewReport(exposures, receipts, now + 1).variants[0].buyers, 2);
});

test('counts a buyer once, excludes fully refunded sales and ignores mismatched or stale attributions', () => {
  const exposures = ['once', 'refund', 'wrong', 'early', 'late', 'invalid'].map(id => exposure(id, 'preview', week + 1));
  const receipts = [
    payment('once', 'preview', now - 3), payment('once', 'preview', now - 2, 'partially_refunded'),
    payment('refund', 'preview', now - 2, 'refunded'), payment('refund', 'preview', now - 2, 'refunded'),
    payment('wrong', 'classic', now - 1), payment('early', 'preview', now - week - 2),
    payment('late', 'preview', now), payment('orphan', 'preview', now - 1),
    { paywallPreviewId: 'invalid', paywallPreviewArm: 'preview', paywallPreviewPaidAt: 'invalid', status: 'succeeded' },
  ];
  const row = paywallPreviewReport(exposures, receipts, now).variants[1];
  assert.equal(row.buyers, 1);
  assert.equal(row.refunded, 1);
  assert.equal(row.mature, 6);
});

test('an empty report is distinct from one eligible browser with no purchase', () => {
  const { since, variants } = paywallPreviewReport([], [], now);
  assert.equal(since, null);
  assert.deepEqual(variants.map(row => [row.arm, row.exposed, row.mature, row.buyers]), [['classic', 0, 0, 0], ['preview', 0, 0, 0]]);
});

test('a checkout or payment at the exact seven-day boundary is outside the experiment', () => {
  const exposures = [exposure('boundary', 'classic', week, { checkoutAt: iso(now), continuedAt: iso(now) })];
  const result = paywallPreviewReport(exposures, [payment('boundary', 'classic', now)], now);
  assert.deepEqual(result.variants[0], { arm: 'classic', exposed: 1, checkouts: 0, continued: 0, mature: 1, buyers: 0, refunded: 0 });
});
