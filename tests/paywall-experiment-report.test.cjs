require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { paywallExperimentReport } = require('../lib/server/paywallExperimentReport.ts');
const { APPLE_PAY_PAYWALL_TEST_ID: active, PAYWALL_PREVIEW_TEST_ID: archived, PAYWALL_PREVIEW_WINDOW_MS: week } = require('../lib/paywallPreviewTestIds.ts');

const now = Date.parse('2026-05-12T12:00:00Z');
const iso = ms => new Date(ms).toISOString();
const exposure = (id, arm, age, fields = {}) => ({ id, arm, test: archived, exposedAt: iso(now - age), ...fields });
const payment = (id, arm, paid, status = 'succeeded') => ({
  paywallPreviewTest: archived, paywallPreviewId: id, paywallPreviewArm: arm, paywallPreviewPaidAt: iso(paid), status,
});

test('open windows contribute to enrollment and checkout diagnostics, then mature together', () => {
  const exposures = [
    exposure('first', 'classic', week, { checkoutAt: iso(now - 1) }),
    exposure('second', 'classic', week - 1, { checkoutAt: iso(now), continuedAt: iso(now) }),
    exposure('third', 'preview', week + 1, { checkoutAt: iso(now), continuedAt: iso(now - week - 2) }),
    exposure('future', 'preview', -1000),
  ];
  const receipts = [payment('first', 'classic', now - 1), payment('second', 'classic', now), payment('third', 'preview', now)];
  const report = paywallExperimentReport(archived, exposures, receipts, now);
  assert.equal(report.since, iso(now - week - 1));
  assert.deepEqual(report.variants[0], { arm: 'classic', exposed: 2, checkouts: 2, continued: 1, mature: 1, buyers: 1, refunded: 0 });
  assert.deepEqual(report.variants[1], { arm: 'preview', exposed: 1, checkouts: 0, continued: 0, mature: 1, buyers: 0, refunded: 0 });
  assert.equal(paywallExperimentReport(archived, exposures, receipts, now + 1).variants[0].buyers, 2);
});

test('counts a buyer once, excludes fully refunded sales and ignores mismatched or stale attributions', () => {
  const exposures = ['once', 'refund', 'wrong', 'early', 'late', 'invalid'].map(id => exposure(id, 'preview', week + 1));
  const receipts = [
    payment('once', 'preview', now - 3), payment('once', 'preview', now - 2, 'partially_refunded'),
    payment('refund', 'preview', now - 2, 'refunded'), payment('refund', 'preview', now - 2, 'refunded'),
    payment('wrong', 'classic', now - 1), payment('early', 'preview', now - week - 2),
    payment('late', 'preview', now), payment('orphan', 'preview', now - 1),
    { paywallPreviewTest: archived, paywallPreviewId: 'invalid', paywallPreviewArm: 'preview', paywallPreviewPaidAt: 'invalid', status: 'succeeded' },
  ];
  const row = paywallExperimentReport(archived, exposures, receipts, now).variants[1];
  assert.equal(row.buyers, 1);
  assert.equal(row.refunded, 1);
  assert.equal(row.mature, 6);
});

test('an empty report is distinct from one eligible browser with no purchase', () => {
  const { since, variants } = paywallExperimentReport(archived, [], [], now);
  assert.equal(since, null);
  assert.deepEqual(variants.map(row => [row.arm, row.exposed, row.mature, row.buyers]), [['classic', 0, 0, 0], ['preview', 0, 0, 0]]);
});

test('a checkout or payment at the exact seven-day boundary is outside the experiment', () => {
  const exposures = [exposure('boundary', 'classic', week, { checkoutAt: iso(now), continuedAt: iso(now) })];
  const result = paywallExperimentReport(archived, exposures, [payment('boundary', 'classic', now)], now);
  assert.deepEqual(result.variants[0], { arm: 'classic', exposed: 1, checkouts: 0, continued: 0, mature: 1, buyers: 0, refunded: 0 });
});

test('the new run and the archive have independent denominators and receipts, even for the same browser and arm', () => {
  const exposures = [
    exposure('shared', 'classic', week),
    exposure('shared', 'classic', week, { test: active, checkoutAt: iso(now - 2) }),
    exposure('current', 'john', week, { test: active }),
    exposure('old', 'preview', week),
    exposure('unexpected', 'preview', week, { test: active }),
  ];
  const receipts = [
    payment('shared', 'classic', now - 1),
    { ...payment('current', 'john', now - 1), paywallPreviewTest: active },
    { ...payment('old', 'preview', now - 1), paywallPreviewTest: active },
  ];
  const restarted = paywallExperimentReport(active, exposures, receipts, now);
  assert.equal(restarted.test, active);
  assert.deepEqual(restarted.variants.map(v => [v.arm, v.exposed, v.checkouts, v.buyers]), [
    ['classic', 1, 1, 0], ['john', 1, 0, 1],
  ]);
  const original = paywallExperimentReport(archived, exposures, receipts, now);
  assert.equal(original.test, archived);
  assert.deepEqual(original.variants.map(v => [v.arm, v.exposed, v.checkouts, v.buyers]), [
    ['classic', 1, 0, 1], ['preview', 1, 0, 0],
  ]);
});

test('the ended John vs Classic report is frozen at its end, so later beacons and payments cannot move it', () => {
  const { APPLE_PAY_PAYWALL_ENDED_AT: end, paywallReportTime } = require('../lib/paywallPreviewTestIds.ts');
  assert.equal(end, Date.parse('2026-12-12T09:39:45Z'));
  assert.equal(paywallReportTime(active, end + 30 * 86_400_000), end);
  assert.equal(paywallReportTime(active, end - 1), end - 1);
  assert.equal(paywallReportTime(archived, end + 1), end + 1);
  const at = ms => new Date(ms).toISOString();
  const exposures = [
    { id: 'done', arm: 'john', test: active, exposedAt: at(end - week - 1), checkoutAt: at(end - week) },
    { id: 'open', arm: 'classic', test: active, exposedAt: at(end - 1000) },
    { id: 'after', arm: 'classic', test: active, exposedAt: at(end + 1000) },
  ];
  const receipts = [
    { paywallPreviewTest: active, paywallPreviewId: 'done', paywallPreviewArm: 'john', paywallPreviewPaidAt: at(end - week), status: 'succeeded' },
    { paywallPreviewTest: active, paywallPreviewId: 'open', paywallPreviewArm: 'classic', paywallPreviewPaidAt: at(end + 1000), status: 'succeeded' },
  ];
  const frozen = paywallExperimentReport(active, exposures, receipts, paywallReportTime(active, end + 30 * 86_400_000));
  assert.deepEqual(frozen.variants.map(v => [v.arm, v.exposed, v.mature, v.buyers]), [['classic', 1, 0, 0], ['john', 1, 1, 1]]);
});
