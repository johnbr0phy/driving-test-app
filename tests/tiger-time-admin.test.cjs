require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');
const { emptyTigerCounts } = require('../lib/tigerTimeEngagement.ts');
const partsPath = require.resolve('../components/admin/AdminTabParts.tsx');
const parts = require(partsPath);
let response;
require.cache[partsPath].exports = { ...parts, useAdminFetch: () => ({ ...response, reload: async () => null }) };
const { TigerTimeEngagementCard } = require('../components/admin/TigerTimeEngagementCard.tsx');
const render = () => renderToStaticMarkup(React.createElement(TigerTimeEngagementCard));

test('admin shows loading, recoverable errors and honest empty measurement state', () => {
  response = { loading: true };
  assert.match(render(), /Loading Tiger Time engagement/);
  response = { error: 'unavailable' };
  assert.match(render(), /Could not load Tiger Time engagement/);
  assert.match(render(), /Retry/);
  response = { data: { today: '2026-11-29', days: [] } };
  assert.match(render(), /Waiting for the first visible stats-page rank check/);
  assert.match(render(), /older visits cannot be backfilled/);
  assert.doesNotMatch(render(), /NaN|Infinity|undefined/);
});

test('admin excludes today and old days from seven-day rates, with explicit denominators', () => {
  const day = (date, counts) => ({ ...emptyTigerCounts(), day: date, startedAt: `${date}T12:00:00Z`, ...counts });
  response = { data: { today: '2026-11-29', days: [
    day('2026-11-29', { checkers: 999, resumed: 999 }),
    day('2026-11-28', { checkers: 10, repeatCheckers: 5, resumed: 4, loopCheckers: 2, nearTop: 2, nearTopResumed: 1, answers: 16, correct: 10 }),
    day('2026-11-22', { checkers: 10, resumed: 6 }),
    day('2026-11-21', { checkers: 999, resumed: 999 }),
  ] } };
  const html = render();
  assert.match(html, /50% \(10\/20\)/);
  assert.match(html, /25% \(5\/20\)/);
  assert.match(html, /10% \(2\/20\)/);
  assert.match(html, /16 first-attempt answers/);
  assert.match(html, /2026-11-29 \(partial\)/);
  assert.match(html, /learner-days, not unique people/);
  assert.match(html, /not proof that Tiger Time caused extra practice/);
});

test('admin handles zero denominators and long histories without an unbounded list', () => {
  response = { data: { today: '2026-11-29', days: Array.from({ length: 20 }, (_, i) => ({ ...emptyTigerCounts(), day: `2026-11-${String(28 - i).padStart(2, '0')}`, startedAt: '' })) } };
  const html = render();
  assert.match(html, /No eligible learners yet/);
  assert.doesNotMatch(html, /NaN|Infinity|undefined/);
  assert.equal((html.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/)?.[1].match(/<tr/g) || []).length, 10);
  assert.match(html, /more days/);
});
