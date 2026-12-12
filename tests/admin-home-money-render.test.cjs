// Renders the /admin Home and Money pages with made-up data (admin needs a
// login, so this stands in for a browser check): the calm line, the needs-you
// list, the scoreboard with a missing cost source named, the profit table and
// the fixed bills card.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');

const authPath = require.resolve('../contexts/AuthContext.tsx');
require.cache[authPath] = { id: authPath, filename: authPath, loaded: true, exports: { useAuth: () => ({ user: null }) } };
const partsPath = require.resolve('../components/admin/AdminTabParts.tsx');
const parts = require(partsPath);
let responses;
require.cache[partsPath].exports = {
  ...parts,
  useAdminFetch: (url) => ({ refreshing: false, updating: false, loading: false, error: null, data: null, setData: () => {}, reload: async () => null, ...responses[url.split('?')[0]] }),
};
const { HomePage } = require('../components/admin/HomePage.tsx');
const { MoneyPage } = require('../components/admin/MoneyPage.tsx');

const win = (cur7, prev7, cur30, prev30) => ({ cur7, prev7, cur30, prev30, since: null });
const today = new Date().toISOString().slice(0, 10);
const opp = {
  generatedAt: new Date().toISOString(),
  scoreboard: { revenue: win(5000, 4000, 20000, 15000), purchases: win(5, 4, 20, 15), signups: win(50, 40, 200, 150), visits: win(0, 0, 0, 0), answers: win(0, 0, 0, 0) },
  brief: { date: today, headline: 'A made-up headline', bullets: ['One'], generatedAt: new Date().toISOString(), model: 'x', numbers: {} },
  briefPaused: false,
};
function money(over = {}) {
  const ok = { state: 'ok' };
  return {
    builtAt: new Date().toISOString(),
    today,
    from: '2026-01-01',
    revenueByDay: { [today]: 3000 },
    purchasesByDay: { [today]: 3 },
    costByDay: { vercel: { [today]: 200 }, firebase: {}, claude: {}, openai: {}, stripe: { [today]: 90 } },
    uncovered: { vercel: [], firebase: [], claude: [], openai: [], stripe: [] },
    sources: { vercel: ok, firebase: ok, claude: ok, openai: ok, stripe: ok },
    claudeMonths: {},
    fixedCosts: [],
    fixedCostsUpdatedAt: null,
    ...over,
  };
}
const home = () => renderToStaticMarkup(React.createElement(HomePage));
const moneyPage = () => renderToStaticMarkup(React.createElement(MoneyPage));

test('Home: nothing needs you, scoreboard and brief', () => {
  responses = {
    '/api/admin/needs-you': { data: { generatedAt: new Date().toISOString(), items: [] } },
    '/api/admin/opportunities': { data: opp },
    '/api/admin/money': { data: money() },
  };
  const html = home();
  assert.match(html, /Nothing needs you right now/);
  assert.match(html, /Profit before fixed bills/);
  assert.match(html, /\$50/); // revenue, 7 days
  assert.match(html, /\$3/); // variable costs $2.90
  assert.match(html, /A made-up headline/);
  assert.doesNotMatch(html, /NaN|undefined/);
});

test('Home: items are listed and a missing cost source is named, never a silent zero', () => {
  responses = {
    '/api/admin/needs-you': { data: { generatedAt: new Date().toISOString(), items: [{ id: 'refunds', tone: 'warn', text: '1 refund in the last 7 days ($9.99)', href: '/admin?tab=money' }] } },
    '/api/admin/opportunities': { data: opp },
    '/api/admin/money': { data: money({ uncovered: { vercel: [today], firebase: [], claude: [], openai: [], stripe: [] }, fixedCosts: [{ id: 'a', name: 'Mail', monthlyCents: 2000 }] }) },
  };
  const html = home();
  assert.match(html, /1 refund in the last 7 days/);
  assert.doesNotMatch(html, /Nothing needs you/);
  assert.match(html, /Missing Vercel for some days/);
  assert.match(html, />Profit</);
});

test('Money: profit table, incomplete marks and the fixed bills card', () => {
  responses = { '/api/admin/money': { data: money({ sources: { vercel: { state: 'off', note: 'Add VERCEL_BILLING_TOKEN.' }, firebase: { state: 'ok' }, claude: { state: 'ok' }, openai: { state: 'ok' }, stripe: { state: 'ok' } }, uncovered: { vercel: [today], firebase: [], claude: [], openai: [], stripe: [] } }) } };
  const html = moneyPage();
  assert.match(html, /Profit before fixed bills by week/);
  assert.match(html, /incomplete: Vercel/);
  assert.match(html, /Vercel is not set up: Add VERCEL_BILLING_TOKEN/);
  assert.match(html, /Show 2 older/); // 12 weeks, top 10 shown
  assert.match(html, /Fixed monthly bills/);
  assert.match(html, /None entered yet/);
  assert.doesNotMatch(html, /NaN|undefined/);
});
