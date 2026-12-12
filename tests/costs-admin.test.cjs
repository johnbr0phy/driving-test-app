// The /admin Costs tab: lib/costs.ts sums, and the wiring rules every admin
// tab follows (docs/claude/admin.md, "Costs").
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../lib/costs.ts');

const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

test('Vercel charge rows sum by billing day and by service, in cents', () => {
  const rows = [
    { BilledCost: '1.234', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Build CPU Minutes' },
    { BilledCost: '0.50', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Function Storage' },
    { BilledCost: '2', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-02T08:00:00.000Z', ServiceName: 'Build CPU Minutes' },
    { BilledCost: '9', BillingCurrency: 'EUR', ChargePeriodStart: '2026-12-02T08:00:00.000Z', ServiceName: 'X' },
  ];
  const jsonl = rows.map((r) => JSON.stringify(r)).join('\n') + '\nnot json\n\n';
  const out = C.sumVercelCharges(jsonl);
  assert.deepEqual(out.byDay, { '2026-12-01': 173, '2026-12-02': 200 });
  assert.deepEqual(out.byService, { 'Build CPU Minutes': 323, 'Function Storage': 50 });
  assert.equal(out.skipped, 2);
});

test('The Vercel Pro and Flat Rate CDN 10M fees are left out of Vercel costs (they are fixed bills)', () => {
  const rows = [
    { BilledCost: '0.6667', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Pro' },
    { BilledCost: '0.6667', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Flat Rate CDN 10M' },
    { BilledCost: '3.3333', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Flat Rate CDN 50M' },
    { BilledCost: '1.00', BillingCurrency: 'USD', ChargePeriodStart: '2026-12-01T08:00:00.000Z', ServiceName: 'Build CPU Minutes' },
  ];
  const out = C.sumVercelCharges(rows.map((r) => JSON.stringify(r)).join('\n'));
  // Another CDN tier is not a known fixed bill, so it still counts.
  assert.deepEqual(out.byDay, { '2026-12-01': 433 });
  assert.deepEqual(out.byService, { 'Flat Rate CDN 50M': 333, 'Build CPU Minutes': 100 });
  assert.equal(out.skipped, 0);
  assert.ok(C.VERCEL_FIXED_SERVICES.has('Pro'));
  assert.ok(C.VERCEL_FIXED_SERVICES.has('Flat Rate CDN 10M'));
});

test('Google billing export rows sum by day, in cents, USD only', () => {
  const out = C.sumBillingExport([
    { day: '2026-12-08', currency: 'USD', usd: '1.004' },
    { day: '2026-12-08', currency: 'USD', usd: -0.5 },
    { day: '2026-12-09', currency: 'USD', usd: 0.25 },
    { day: '2026-12-09', currency: 'EUR', usd: 9 },
    { day: 'bad', currency: 'USD', usd: 1 },
  ]);
  assert.deepEqual(out.byDay, { '2026-12-08': 50, '2026-12-09': 25 });
  assert.equal(out.skipped, 2);
});

test('Firebase costs come from the billing export with the service account, never a key in the code', () => {
  const server = read('lib/server/costsAdmin.ts');
  assert.match(server, /gcp_billing_export_v1_/);
  assert.match(server, /credential\.getAccessToken\(\)/);
  assert.match(server, /project\.id = @project/);
});

test('days fill every source, with totals', () => {
  const days = C.lastDays(3, new Date('2026-12-09T15:00:00Z'));
  assert.deepEqual(days, ['2026-12-07', '2026-12-08', '2026-12-09']);
  const claude = C.addDailyUsd({}, { '2026-12-08': 1.256, '2026-12-09': 0.1 });
  const rows = C.costDays(days, { vercel: { '2026-12-07': 300 }, firebase: {}, claude, openai: {}, stripe: { '2026-12-09': 59 } });
  assert.deepEqual(rows.map((r) => r.total), [300, 126, 69]);
  assert.equal(C.sumRows(rows, 'stripe'), 59);
});

test('Claude and OpenAI spend is also recorded by day', () => {
  assert.match(read('lib/server/apiBudget.ts'), /days: \{ \[new Date\(\)\.toISOString\(\)\.slice\(0, 10\)\]: FieldValue\.increment\(usd\) \}/);
  const ledger = read('lib/server/aiBudget.ts');
  assert.match(ledger, /days: \{ \[day\]: \(data\.days\?\.\[day\] \?\? 0\) \+ usd \}/);
  assert.match(ledger, /days: \{ \[day\]: data\.days\[day\] - refund \}/);
});

test('the costs route is admin-only and cached, and the tab is wired', () => {
  const route = read('app/api/admin/costs/route.ts');
  assert.match(route, /await requireAdmin\(request\)/);
  assert.match(route, /cachedAdminPayload\(/);
  const tab = read('components/admin/CostsTab.tsx');
  assert.match(tab, /useTopN\(newestFirst\)/);
  assert.match(tab, /<ShowAllButton/);
  // Since Dec 2026 Costs is a section of the Money page (lib/adminTabs.ts).
  assert.match(read('lib/adminTabs.ts'), /\{ id: "costs", label: "Costs" \}/);
  assert.match(read('app/admin/page.tsx'), /case "money\/costs": return <CostsTab \/>/);
  // The Vercel key is read from the environment, never written in the code.
  const server = read('lib/server/costsAdmin.ts');
  assert.match(server, /process\.env\.VERCEL_BILLING_TOKEN/);
});
