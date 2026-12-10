// Renders the /admin Costs tab with sample data (admin needs a login, so this
// stands in for a browser check): tiles, notes for a missing key, the table.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');
const C = require('../lib/costs.ts');
const partsPath = require.resolve('../components/admin/AdminTabParts.tsx');
const parts = require(partsPath);
let response;
require.cache[partsPath].exports = { ...parts, useAdminFetch: () => ({ refreshing: false, updating: false, ...response, reload: async () => null }) };
const { CostsTab } = require('../components/admin/CostsTab.tsx');
const render = () => renderToStaticMarkup(React.createElement(CostsTab));

function payload(vercelState) {
  const days = C.lastDays(31, new Date('2026-12-09T15:00:00Z'));
  const vercel = vercelState === 'ok' ? Object.fromEntries(days.map((d) => [d, 250])) : {};
  return {
    days: C.costDays(days, { vercel, firebase: {}, claude: { '2026-12-09': 120 }, openai: {}, stripe: { '2026-12-08': 59 } }),
    sources: {
      vercel: vercelState === 'ok' ? { state: 'ok' } : { state: 'off', note: 'Add VERCEL_BILLING_TOKEN to show Vercel charges.' },
      firebase: { state: 'off', note: 'Turn on the Cloud Billing export to BigQuery.' },
      claude: { state: 'ok', note: 'Recorded by day since 2026-12-09.' },
      openai: { state: 'ok', note: 'Recorded by day since 2026-12-09.' },
      stripe: { state: 'ok' },
    },
    vercelServices: vercelState === 'ok' ? [{ name: 'Fluid Active CPU', cents: 5000 }, { name: 'Function Storage', cents: 2750 }] : [],
    monthToDate: { vercel: vercelState === 'ok' ? 2250 : 0, firebase: 0, claude: 4210, openai: 0, stripe: 59 },
    apiDailySince: '2026-12-09',
    builtAt: '2026-12-09T15:00:00Z',
  };
}

test('loading and errors', () => {
  response = { loading: true };
  assert.doesNotThrow(render);
  response = { error: 'Forbidden' };
  assert.match(render(), /Forbidden/);
});

test('without the Vercel token the tab still shows the other sources and says what is missing', () => {
  response = { data: payload('off') };
  const html = render();
  assert.match(html, /Vercel:<\/span> not set up\. Add VERCEL_BILLING_TOKEN/);
  assert.match(html, /Claude and OpenAI API:<\/span> Recorded by day since 2026-12-09/);
  assert.match(html, /This month so far/);
  assert.match(html, /\$42\.69/); // 42.10 Claude + 0.59 Stripe
  assert.doesNotMatch(html, /Vercel by service/);
  assert.doesNotMatch(html, /NaN|undefined/);
});

test('with Vercel: totals, by-day rows newest first, services', () => {
  response = { data: payload('ok') };
  const html = render();
  assert.match(html, /Last 7 days/);
  assert.match(html, /\$19\.29/); // 7 days of $2.50 Vercel + $1.20 Claude + $0.59 Stripe
  assert.match(html, /Vercel by service, last 31 days/);
  assert.match(html, /Fluid Active CPU/);
  assert.ok(html.indexOf('9 Dec') < html.indexOf('8 Dec'), 'newest day first');
  assert.match(html, /Show 21 more days/);
});
