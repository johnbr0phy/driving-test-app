// The /admin Money page and the Home scoreboard's costs (lib/money.ts):
// fixed bills, weeks and months, profit and incomplete sources. Made-up numbers.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const M = require('../lib/money.ts');
const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

// ─── Money ──────────────────────────────────────────────────────────────────

test('fixed bills: names and dollar amounts are checked and stored in cents', () => {
  const ok = M.validateFixedCosts({ costs: [{ name: '  Email   service ', monthlyUsd: '20' }, { id: 'domain', name: 'Domain', monthlyUsd: 1.25 }, { name: 'Tool', monthlyUsd: '$9.99' }] });
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.costs, [
    { id: 'bill-1', name: 'Email service', monthlyCents: 2000 },
    { id: 'domain', name: 'Domain', monthlyCents: 125 },
    { id: 'bill-3', name: 'Tool', monthlyCents: 999 },
  ]);
  assert.deepEqual(M.validateFixedCosts({ costs: [] }), { ok: true, costs: [] });
  const bad = (costs) => M.validateFixedCosts({ costs }).ok;
  assert.equal(M.validateFixedCosts(null).ok, false);
  assert.equal(M.validateFixedCosts({ costs: 'x' }).ok, false);
  assert.equal(bad([{ name: '', monthlyUsd: 1 }]), false);
  assert.equal(bad([{ name: 'A', monthlyUsd: -1 }]), false);
  assert.equal(bad([{ name: 'A', monthlyUsd: '1.234' }]), false);
  assert.equal(bad([{ name: 'A', monthlyUsd: 'ten' }]), false);
  assert.equal(bad([{ name: 'A', monthlyUsd: 100001 }]), false);
  assert.equal(bad([{ name: 'A', monthlyUsd: 1 }, { name: 'a', monthlyUsd: 2 }]), false);
  assert.equal(bad([{ name: '<script>', monthlyUsd: 1 }]), false);
  assert.equal(bad([{ name: 'x'.repeat(61), monthlyUsd: 1 }]), false);
  assert.equal(bad(Array.from({ length: 31 }, (_, i) => ({ name: `B${i}`, monthlyUsd: 1 }))), false);
  // Duplicate ids are replaced, never kept twice.
  const dup = M.validateFixedCosts({ costs: [{ id: 'a', name: 'A', monthlyUsd: 1 }, { id: 'a', name: 'B', monthlyUsd: 1 }] });
  assert.notEqual(dup.costs[0].id, dup.costs[1].id);
});

function data(over = {}) {
  const none = { vercel: [], firebase: [], claude: [], openai: [], stripe: [] };
  const ok = { state: 'ok' };
  return {
    builtAt: '2026-12-10T15:00:00Z',
    today: '2026-12-10',
    from: '2026-06-01',
    revenueByDay: { '2026-12-01': 5000, '2026-12-08': 2000, '2026-11-30': 1000 },
    purchasesByDay: { '2026-12-01': 5, '2026-12-08': 2, '2026-11-30': 1 },
    costByDay: {
      vercel: { '2026-12-01': 300, '2026-12-08': 100 },
      firebase: { '2026-12-08': 50 },
      claude: { '2026-12-09': 70 },
      openai: {},
      stripe: { '2026-12-01': 150 },
    },
    uncovered: none,
    sources: { vercel: ok, firebase: ok, claude: ok, openai: ok, stripe: ok },
    claudeMonths: { '2026-12': 400 },
    ...over,
  };
}

test('weeks run Monday to Sunday and months are calendar months, newest first', () => {
  const w = M.weekPeriods('2026-12-10', 3);
  assert.deepEqual(w.map((p) => [p.from, p.to, p.inProgress]), [['2026-12-07', '2026-12-13', true], ['2026-11-30', '2026-12-06', false], ['2026-11-23', '2026-11-29', false]]);
  const m = M.monthPeriods('2026-12-10', 3);
  assert.deepEqual(m.map((p) => [p.key, p.from, p.to]), [['2026-12', '2026-12-01', '2026-12-31'], ['2026-11', '2026-11-01', '2026-11-30'], ['2026-10', '2026-10-01', '2026-10-31']]);
  assert.equal(M.moneyFrom('2026-12-10'), '2026-07-01');
  const win = M.windowPeriods('2026-12-10');
  assert.deepEqual([win.cur7.from, win.cur7.to, win.prev7.from, win.prev7.to], ['2026-12-04', '2026-12-10', '2026-11-27', '2026-12-03']);
  assert.deepEqual([win.cur30.from, win.prev30.to], ['2026-11-11', '2026-11-10']);
});

test('profit is revenue minus variable costs minus fixed bills spread over the month', () => {
  const fixed = [{ id: 'a', name: 'A', monthlyCents: 3100 }]; // $31 in a 31-day month: $1 a day
  const [thisWeek, lastWeek] = M.weekPeriods('2026-12-10', 2).map((p) => M.profitRow(p, data(), fixed));
  // Dec 7 to Dec 10 so far: 4 days.
  assert.equal(thisWeek.revenue, 2000);
  assert.deepEqual(thisWeek.costs, { vercel: 100, firebase: 50, claude: 70, openai: 0, stripe: 0 });
  // Claude and OpenAI are covered by plan credits: shown, never a cost.
  assert.equal(thisWeek.variable, 150);
  assert.equal(thisWeek.covered, 70);
  assert.equal(thisWeek.fixed, 400);
  assert.equal(thisWeek.profit, 2000 - 150 - 400);
  // Nov 30 (a 30-day month: $31/30 a day) to Dec 6.
  assert.equal(lastWeek.revenue, 6000);
  assert.equal(lastWeek.fixed, Math.round(3100 / 30 + 6 * 100));
  assert.equal(lastWeek.profit, 6000 - 450 - lastWeek.fixed);
  // Without fixed bills the row is profit before fixed bills.
  const bare = M.profitRow(M.weekPeriods('2026-12-10', 1)[0], data(), []);
  assert.equal(bare.fixed, 0);
  assert.equal(bare.profit, 2000 - 150);
  // A whole month adds up to exactly the monthly bill.
  const nov = M.profitRow(M.monthPeriods('2026-12-10', 2)[1], data(), fixed);
  assert.equal(nov.fixed, 3100);
  // A month uses the Claude ledger's month total, which covers days before daily recording.
  const dec = M.profitRow(M.monthPeriods('2026-12-10', 1)[0], data(), []);
  assert.equal(dec.costs.claude, 400);
});

test('a source with no figures marks the period incomplete instead of counting zero', () => {
  const d = data({
    uncovered: { vercel: [], firebase: ['2026-12-01', '2026-12-02'], claude: ['2026-12-01'], openai: [], stripe: [] },
  });
  const [thisWeek, lastWeek] = M.weekPeriods('2026-12-10', 2).map((p) => M.profitRow(p, d, []));
  assert.deepEqual(thisWeek.missing, []);
  // Claude is covered by plan credits, so its missing day never makes the period incomplete.
  assert.deepEqual(lastWeek.missing, ['firebase']);
  assert.equal(M.missingLabel(['firebase', 'claude']), 'Firebase and Claude API');
  // The month row is complete for Claude (ledger month total) but not for Firebase.
  assert.deepEqual(M.profitRow(M.monthPeriods('2026-12-10', 1)[0], d, []).missing, ['firebase']);
  // Days before the data starts are unknown too (Claude's month total still covers its month).
  assert.deepEqual(M.profitRow(M.monthPeriods('2026-12-10', 1)[0], data({ from: '2026-12-05' }), []).missing, ['vercel', 'firebase', 'stripe']);
  assert.deepEqual(M.profitRow(M.weekPeriods('2026-12-10', 2)[1], data({ from: '2026-12-05' }), []).missing, ['vercel', 'firebase', 'stripe']);
  // A source that is off or failed is missing everywhere.
  const days = M.dayRange('2026-12-01', '2026-12-10');
  const un = M.uncoveredDays({
    days,
    sources: { vercel: { state: 'off' }, firebase: { state: 'ok' }, claude: { state: 'ok' }, openai: { state: 'ok' }, stripe: { state: 'ok' } },
    costByDay: { vercel: {}, firebase: { '2026-12-04': 10 }, claude: { '2026-12-09': 70 }, openai: {}, stripe: {} },
    vercelFailedDays: [],
    apiDailySince: '2026-12-09',
    claudeMonths: { '2026-12': 400 },
    openaiUndatedCents: 0,
  });
  assert.equal(un.vercel.length, 10);
  assert.deepEqual(un.firebase, ['2026-12-01', '2026-12-02', '2026-12-03']);
  // Claude's month total holds spend with no day, so days before daily recording are unknown.
  assert.deepEqual(un.claude, days.filter((x) => x < '2026-12-09'));
  assert.deepEqual(un.openai, []);
  assert.deepEqual(un.stripe, []);
});

test('the Home scoreboard cost windows match the Today windows', () => {
  const w = M.costWindows(data(), []);
  assert.equal(w.cur7.from, '2026-12-04');
  assert.equal(w.cur7.variable, 150);
  assert.equal(w.prev7.variable, 450);
  assert.equal(w.cur30.variable, 600);
  assert.equal(w.cur30.covered, 70);
});

test('Claude and OpenAI API use is covered by plan credits: shown, not a cost, never incomplete', () => {
  assert.deepEqual([...M.CREDIT_COVERED], ['claude', 'openai']);
  assert.deepEqual([...M.PAID_SOURCES], ['vercel', 'firebase', 'stripe']);
  const d = data({
    costByDay: { vercel: {}, firebase: {}, claude: { '2026-12-09': 500 }, openai: { '2026-12-10': 300 }, stripe: {} },
    uncovered: { vercel: [], firebase: [], claude: ['2026-12-07', '2026-12-08'], openai: ['2026-12-07'], stripe: [] },
  });
  const row = M.profitRow(M.weekPeriods('2026-12-10', 1)[0], d, []);
  assert.equal(row.costs.claude, 500);
  assert.equal(row.costs.openai, 300);
  assert.equal(row.covered, 800);
  assert.equal(row.variable, 0);
  assert.equal(row.profit, row.revenue);
  assert.deepEqual(row.missing, []);
  // A whole month keeps the Claude ledger's month total for showing, still outside profit.
  const dec = M.profitRow(M.monthPeriods('2026-12-10', 1)[0], data(), []);
  assert.equal(dec.costs.claude, 400);
  assert.equal(dec.covered, 400);
  assert.equal(dec.variable, 300 + 100 + 50 + 150);
});

// ─── Wiring ─────────────────────────────────────────────────────────────────

test('the money routes are admin-only, the GET cached, and new lists use the top 10', () => {
  const route = read('app/api/admin/money/route.ts');
  assert.match(route, /await requireAdmin\(request\)/);
  assert.match(route, /cachedAdminPayload\(/);
  const post = read('app/api/admin/fixed-costs/route.ts');
  assert.match(post, /export async function POST/);
  assert.match(post, /await requireAdmin\(request\)/);
  assert.match(post, /validateFixedCosts\(body\)/);
  assert.equal(M.FIXED_COSTS_DOC, 'adminSettings/fixedCosts');
  const page = read('components/admin/MoneyPage.tsx');
  assert.match(page, /useTopN\(/);
  assert.match(page, /<ShowAllButton/);
});
