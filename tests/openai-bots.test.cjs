// ChatGPT crawling on /admin Growth (lib/openaiBots.ts, middleware.ts): only
// OpenAI's search bots are counted, people's page views never run the extra
// middleware rule, and the bot gets the same page as before.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { NextRequest } = require('next/server');
const { unstable_doesMiddlewareMatch: matches } = require('next/experimental/testing/server');
const { config, middleware } = require('../middleware.ts');
const { SITE_URL } = require('../lib/siteUrl.ts');
const { botPagePath, mergeOpenAiBotShards, openAiBot, openAiBotShards, OPENAI_BOT_BEACON } = require('../lib/openaiBots.ts');

const UA = {
  search: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot',
  user: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot',
  gptbot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
  person: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  check: 'Tigertest page status check',
};

function run(url, ua, method = 'GET') {
  const sent = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (to, init) => { sent.push([to, init]); return new Response('{}'); };
  try {
    const res = middleware(new NextRequest(url, { method, headers: { 'user-agent': ua } }), { waitUntil() {} });
    return { res, sent };
  } finally {
    globalThis.fetch = real;
  }
}

test('only the two bots behind ChatGPT links are recognized', () => {
  assert.equal(openAiBot(UA.search), 'search');
  assert.equal(openAiBot(UA.user), 'user');
  for (const ua of [UA.gptbot, UA.person, UA.check, '', null]) assert.equal(openAiBot(ua), null);
});

test('the extra middleware rule runs on ordinary pages for those bots alone', () => {
  const hit = (url, ua) => matches({ config, nextConfig: {}, url, headers: { 'user-agent': ua } });
  for (const url of ['/ccna-practice-test', '/fr/code-moto-test', '/real-estate-practice-test/michigan']) {
    assert.equal(hit(url, UA.search), true, url);
    assert.equal(hit(url, UA.user), true, url);
    for (const ua of [UA.person, UA.gptbot, UA.check]) assert.equal(hit(url, ua), false, url + ' ' + ua);
  }
  for (const url of [OPENAI_BOT_BEACON, '/_next/static/chunks/a.js', '/llms.txt', '/logo.png']) assert.equal(hit(url, UA.search), false, url);
  assert.equal(hit('/', UA.person), true);
});

test('a bot fetch is counted once and gets the page unchanged', () => {
  const { res, sent } = run(SITE_URL + '/ccna-practice-test?utm_source=chatgpt.com', UA.search);
  assert.equal(res.headers.get('x-middleware-next'), '1');
  assert.equal(res.headers.get('location'), null);
  assert.equal(res.headers.get('set-cookie'), null);
  assert.equal(sent.length, 1);
  assert.equal(sent[0][0], SITE_URL + OPENAI_BOT_BEACON);
  assert.equal(sent[0][1].headers['user-agent'], UA.search);
  assert.deepEqual(JSON.parse(sent[0][1].body), { path: '/ccna-practice-test' });
});

test('people, HEAD checks and other hosts are not counted', () => {
  assert.equal(run(SITE_URL + '/', UA.person).sent.length, 0);
  assert.equal(run(SITE_URL + '/ccna-practice-test', UA.search, 'HEAD').sent.length, 0);
  assert.equal(run('http://localhost:3000/ccna-practice-test', UA.search).sent.length, 0);
});

test('the status check can only ask for a page on this site', () => {
  assert.equal(botPagePath('/fr/code-moto-test'), '/fr/code-moto-test');
  for (const bad of ['//evil.example', '/\\evil.example', '@evil.example', 'https://evil.example', '/api/cron/new-tests', '/a?b=1', '/a b', 5, null]) {
    assert.equal(botPagePath(bad), null, String(bad));
  }
});

test('shards add up by day and the newest error comes first', () => {
  assert.equal(new Set(openAiBotShards()).size, 10);
  const a = { path: '/a', status: 404, bot: 'user', at: '2027-01-01T01:00:00.000Z' };
  const b = { path: '/b', status: 500, bot: 'search', at: '2027-01-02T01:00:00.000Z' };
  const r = mergeOpenAiBotShards([
    { daily: { '2027-01-01': { search: 2, user: 1, userErrors: 1 } }, lastError: a },
    undefined,
    { daily: { '2027-01-01': { search: 3 }, '2027-01-02': { search: 1, searchErrors: 1 } }, lastError: b },
  ]);
  assert.deepEqual(r.daily, {
    '2027-01-01': { search: 5, user: 1, searchErrors: 0, userErrors: 1 },
    '2027-01-02': { search: 1, user: 0, searchErrors: 1, userErrors: 0 },
  });
  assert.deepEqual(r.recentErrors, [b, a]);
});
