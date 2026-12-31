// The ChatGPT crawling card: one row a day since counting began, including
// days with no fetches, beside that day's ChatGPT visitors.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
global.React = React;
const auth = require.resolve('../contexts/AuthContext.tsx');
require.cache[auth] = { id: auth, filename: auth, loaded: true, exports: { useAuth: () => ({ user: null }) } };
const partsPath = require.resolve('../components/admin/AdminTabParts.tsx');
const parts = require(partsPath);
let response;
require.cache[partsPath].exports = { ...parts, useAdminFetch: () => ({ data: null, loading: false, error: null, ...response }) };
const { OpenAiBotsCard } = require('../components/admin/OpenAiBotsCard.tsx');

const day = (back) => new Date(Date.now() - back * 86400000).toISOString().slice(0, 10);
const render = (visits = {}) => renderToStaticMarkup(React.createElement(OpenAiBotsCard, { visits }));

test('shows every day since counting began, errors and visitors', () => {
  response = {
    data: {
      daily: { [day(2)]: { search: 1234, user: 56, searchErrors: 1, userErrors: 2 } },
      recentErrors: [{ path: '/gone-page', status: 404, bot: 'user', at: day(2) + 'T01:00:00.000Z' }],
    },
  };
  const html = render({ [day(2)]: 78 });
  for (const d of [day(0), day(1), day(2)]) assert.ok(html.includes(d), d);
  const row = html.split('<tr').find((r) => r.includes(day(2)));
  assert.deepEqual([...row.matchAll(/>([\d,]+)<\/td>/g)].map((m) => m[1]), ['1,234', '56', '3', '78']);
  assert.ok(html.includes('/gone-page'));
});

test('says so before anything is counted, and when loading fails', () => {
  response = { data: { daily: {}, recentErrors: [] } };
  assert.match(render(), /No fetches counted yet/);
  response = { data: null, error: 'x' };
  assert.match(render(), /Could not load/);
});
