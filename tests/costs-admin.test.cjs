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

test('Firebase breakdown separates services, preserves credits and rounds after summing', () => {
  const day = '2026-12-08';
  const next = '2026-12-09';
  const base = { service: 'Firestore', sku: 'Reads', currency: 'USD', day };
  const out = C.sumBillingExport([
    { ...base, usd: '0.104' },
    { ...base, usd: '0.104', day: next },
    { ...base, usd: '-0.02', day: next, sku: 'Adjustment' },
    { ...base, usd: '0.024', service: 'Storage' },
    { ...base, usd: '5', currency: 'EUR' },
  ]);
  assert.deepStrictEqual(out.byDay, { [day]: 13, [next]: 8 });
  assert.deepStrictEqual(C.firebaseCharges(out.skus), [
    { service: 'Firestore', sku: 'Reads', cents: 21 },
    { service: 'Storage', sku: 'Reads', cents: 2 },
    { service: 'Firestore', sku: 'Adjustment', cents: -2 },
  ]);
  assert.deepStrictEqual(C.firebaseCharges(out.skus, next).map(r => r.cents), [10, -2]);
  assert.deepStrictEqual(C.firebaseCharges(out.skus, '2026-12-07'), []);
  assert.equal(out.skipped, 1);
});

test('Firebase compares the previous two full seven-day windows without the latest two dates', () => {
  const dates = C.lastDays(31, new Date('2027-01-06T15:00:00Z'));
  const firebase = { '2026-12-22': 210, '2026-12-28': 30, '2026-12-29': 305, '2027-01-04': 40,
    '2027-01-05': 1500, '2027-01-06': 500 };
  const days = C.costDays(dates, { vercel: {}, stripe: {}, firebase, claude: {}, openai: {} });
  const skus = [
    { service: 'Storage', sku: 'Reads', cents: 999, byDay: { '2026-12-22': 50, '2027-01-04': 20 } },
    { service: 'Firestore', sku: 'Reads', cents: 999, byDay: { '2026-12-28': 30, '2026-12-29': 170 } },
    { service: 'Storage', sku: 'Egress', cents: 999, byDay: { '2027-01-04': 20, '2027-01-05': 1500 } },
    { service: 'Firestore', sku: 'Credit', cents: 999, byDay: { '2026-12-29': -25 } },
    { service: 'Storage', sku: 'Writes', cents: 999, byDay: { '2026-12-22': 160, '2026-12-29': 160 } },
    { service: 'Storage', sku: 'Late', cents: 500, byDay: { '2027-01-06': 500 } },
  ];
  const out = C.firebaseWeekChanges(skus, days);
  assert.deepStrictEqual(out.previous, { from: '2026-12-22', to: '2026-12-28', cents: 240 });
  assert.deepStrictEqual(out.recent, { from: '2026-12-29', to: '2027-01-04', cents: 345 });
  assert.deepStrictEqual(out.changes.map(r => [r.service, r.sku, r.delta]), [
    ['Firestore', 'Reads', 140], ['Storage', 'Egress', 20],
    ['Firestore', 'Credit', -25], ['Storage', 'Reads', -30],
  ]);
  assert.equal(C.firebaseWeekChanges(skus, days.slice(-15)), null);
  assert.equal(C.firebaseWeekChanges(skus, days.filter(d => d.day !== '2026-12-28')), null);
});

test('Firebase week totals use daily charges even if the SKU amounts round to zero', () => {
  const dates = C.lastDays(16, new Date('2026-12-20T00:00:00Z'));
  const days = C.costDays(dates, { vercel: {}, stripe: {}, firebase: { '2026-12-18': 1 }, claude: {}, openai: {} });
  const out = C.firebaseWeekChanges([{service: 'Storage', sku: 'Writes', cents: 0, byDay: {}}], days);
  assert.equal(out.recent.cents, 1);
  assert.deepStrictEqual(out.changes, []);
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

test('Costs uses one project-scoped billing query for the chart and SKU detail, Money keeps daily totals only', async (t) => {
  const { initializeApp, deleteApp } = require('firebase-admin/app');
  const app = initializeApp({
    projectId: 'example',
    credential: { getAccessToken: async () => ({ access_token: 'mock', expires_in: 3600 }) },
  }, 'billing-test');
  t.after(() => deleteApp(app));
  const { buildCostsAdmin, readCostSources } = require('../lib/server/costsAdmin.ts');
  const db = {
    doc: () => ({ get: async () => ({ exists: false }) }),
    collection: () => ({ get: async () => ({ docs: [] }) }),
  };
  for (const key of ['STRIPE_SECRET_KEY', 'VERCEL_BILLING_TOKEN']) {
    const previous = process.env[key];
    delete process.env[key];
    if (previous !== undefined) t.after(() => { process.env[key] = previous; });
  }
  const requests = [];
  t.mock.method(global, 'fetch', async (url, options) => {
    if (url.endsWith('/datasets')) return Response.json({ datasets: [{ datasetReference: { datasetId: 'billing' } }] });
    if (url.includes('/tables?')) return Response.json({ tables: [{ tableReference: { tableId: 'gcp_billing_export_v1_example' } }] });
    assert.ok(url.endsWith('/queries'));
    const body = JSON.parse(options.body);
    requests.push(body);
    const row = ['2026-12-01', 'USD', '0.15'];
    if (body.query.includes('sku.description')) row.push('Firestore', 'Document reads');
    return Response.json({ jobComplete: true, rows: [{ f: row.map(v => ({ v })) }] });
  });
  const report = await buildCostsAdmin(db, new Date('2026-12-01T12:00:00Z'));
  assert.equal(requests.length, 1);
  assert.match(requests[0].query, /GROUP BY day, currency, service_name, sku_name/);
  assert.match(requests[0].query, /UNNEST\(credits\)/);
  assert.deepEqual(requests[0].queryParameters.map(p => p.parameterValue.value), ['2026-11-01', '2026-12-01', 'example']);
  assert.equal(report.days.at(-1).firebase, 15);
  assert.deepEqual(C.firebaseCharges(report.firebaseSkus), [{ service: 'Firestore', sku: 'Document reads', cents: 15 }]);
  const money = await readCostSources(db, ['2026-12-01']);
  assert.doesNotMatch(requests[1].query, /sku.description/);
  assert.equal(money.bySource.firebase['2026-12-01'], 15);
});
