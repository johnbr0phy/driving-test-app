// The "Needs you" list on the /admin Home page (lib/needsYou.ts). Made-up data.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const N = require('../lib/needsYou.ts');
const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

// ─── Needs you ──────────────────────────────────────────────────────────────

const NOW = Date.parse('2026-12-10T15:00:00Z');
const calm = {
  now: NOW,
  paymentWatch: { checkedAt: '2026-12-10T14:50:00Z', problems: [] },
  watchdog: { checkedAt: '2026-12-10T09:00:00Z', problems: [] },
  refunds: [],
  disputes: [],
  tigerTime: { day: '2026-12-09', status: 'winner', passedOver: 0 },
  newClasses: [],
  newSchools: [],
};

test('nothing to report gives an empty list (the page then says nothing needs you)', () => {
  assert.deepEqual(N.buildNeedsYou(calm), []);
  assert.deepEqual(N.buildNeedsYou({ ...calm, paymentWatch: null, watchdog: null, tigerTime: null }), []);
});

test('problems come first, then warnings, then good news, each one line with a link where there is a page', () => {
  const items = N.buildNeedsYou({
    ...calm,
    newClasses: [{ at: '2026-12-08T10:00:00Z', exam: 'Example permit test', school: 'Example High' }],
    newSchools: [{ at: '2026-12-09T10:00:00Z', host: 'lms.example.edu', kind: 'Canvas' }],
    refunds: [{ at: '2026-12-09T10:00:00Z', usdCents: 999, partial: false }, { at: '2026-12-09T11:00:00Z', usdCents: 500, partial: true }],
    disputes: [{ at: '2026-12-08T10:00:00Z', amount: 999, currency: 'usd', status: 'needs_response', reason: 'fraudulent' }],
    tigerTime: { day: '2026-12-09', status: 'winner', passedOver: 2 },
    paymentWatch: { checkedAt: '2026-12-10T14:50:00Z', problems: [{ id: 'not-unlocked', title: '1 paid checkout has not unlocked Premium', detail: 'x' }] },
    watchdog: { checkedAt: '2026-12-10T09:00:00Z', problems: [{ id: 'gifts', title: 'Gift delivery', detail: 'It last finished 3 days ago.' }] },
  });
  assert.deepEqual(items.map((i) => i.tone), ['bad', 'bad', 'bad', 'warn', 'warn', 'good', 'good']);
  const byId = Object.fromEntries(items.map((i) => [i.id, i]));
  assert.equal(byId['payment-not-unlocked'].href, '/admin?tab=money');
  assert.equal(byId['job-gifts'].text, 'Stopped: Gift delivery');
  assert.equal(byId.refunds.text, '2 refunds in the last 7 days ($14.99)');
  assert.equal(byId.refunds.detail, '1 was partial.');
  assert.match(byId['dispute-2026-12-08T10:00:00Z'].text, /disputed \(\$9\.99, fraudulent\)/);
  assert.equal(byId['dispute-2026-12-08T10:00:00Z'].external, true);
  assert.equal(byId['tiger-time'].text, 'Tiger Time 2026-12-09: 2 accounts passed over by the cheat check');
  assert.equal(byId['new-classes'].text, '1 new class in the last 7 days');
  assert.equal(byId['new-classes'].detail, 'Example permit test at Example High');
  assert.equal(byId['new-classes'].href, '/admin?tab=growth&view=teachers');
  assert.equal(byId['new-schools'].text, '1 new school links to Tigertest');
  // One line each: no line breaks in the headline.
  for (const i of items) assert.doesNotMatch(i.text, /\n/);
});

test('a stopped watchdog, an unreadable Stripe and a failed read are said out loud, never shown as calm', () => {
  const items = N.buildNeedsYou({
    ...calm,
    watchdog: { checkedAt: '2026-12-07T09:00:00Z', problems: [] },
    disputes: null,
    disputesError: 'Stripe is not configured.',
    readErrors: ['new classes'],
  });
  assert.deepEqual(items.map((i) => i.id), ['watchdog-stale', 'disputes-unread', 'unread-new classes']);
  assert.match(items[0].text, /3 days ago/);
});

test('the daily brief is flagged when paused or missing on a weekday after its run', () => {
  // Thursday 15:00 UTC: today's brief (10:00 UTC) is due.
  assert.equal(N.expectedBriefDate(NOW), '2026-12-10');
  assert.deepEqual(N.briefNeedsYou({ date: '2026-12-10' }, false, NOW), []);
  assert.deepEqual(N.briefNeedsYou({ date: '2026-12-09' }, false, NOW).map((i) => i.id), ['brief-missing']);
  assert.deepEqual(N.briefNeedsYou(null, false, NOW).map((i) => i.text), ['No daily brief has been written yet']);
  assert.deepEqual(N.briefNeedsYou({ date: '2026-12-10' }, true, NOW).map((i) => i.id), ['brief-paused']);
  // Before 11:00 UTC Thursday, Wednesday's is the one due; on a Sunday, Friday's.
  assert.equal(N.expectedBriefDate(Date.parse('2026-12-10T10:30:00Z')), '2026-12-09');
  assert.equal(N.expectedBriefDate(Date.parse('2026-12-13T20:00:00Z')), '2026-12-11');
});

// ─── Wiring ─────────────────────────────────────────────────────────────────

test('the needs-you route is admin-only and cached for five minutes, and leaves pull requests out', () => {
  const route = read('app/api/admin/needs-you/route.ts');
  assert.match(route, /await requireAdmin\(request\)/);
  assert.match(route, /cachedAdminPayload\(/);
  assert.match(route, /ttlMs: 5 \* 60_000/);
  // Open pull requests are left to the review dashboard.
  assert.doesNotMatch(read('lib/server/needsYouAdmin.ts'), /readOpenPrs/);
});
