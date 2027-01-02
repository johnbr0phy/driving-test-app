// Run: node --test tests/indexnow.test.cjs
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const { recentUrls, cutoffDate } = require('../lib/indexNow.ts');

const now = new Date('2026-11-08T08:00:00Z');

test('cutoff is the UTC date N days back', () => {
  assert.equal(cutoffDate(2, now), '2026-11-06');
  assert.equal(cutoffDate(0, now), '2026-11-08');
});

test('only URLs changed on or after the cutoff are sent, once each', () => {
  const urls = recentUrls([
    { url: 'https://www.tigertest.io/a', lastModified: '2026-11-07' },
    { url: 'https://www.tigertest.io/b', lastModified: '2026-11-06' },
    { url: 'https://www.tigertest.io/c', lastModified: '2026-11-05' },
    { url: 'https://www.tigertest.io/a', lastModified: '2026-11-07' },
  ], 2, now);
  assert.deepEqual(urls, ['https://www.tigertest.io/a', 'https://www.tigertest.io/b']);
});

test('the nightly cron sends recent pages only, and a deploy workflow pings too', () => {
  const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  assert.ok(vercel.crons.some((c) => c.path === '/api/indexnow/ping?days=30'));
  const wf = fs.readFileSync('.github/workflows/indexnow.yml', 'utf8');
  assert.match(wf, /workflow_call:/);
  assert.match(wf, /scripts\/indexnow-recent\.mjs/);
  // CLI uploads post no deployment status, so the deploy must call the sender.
  const deploy = fs.readFileSync('.github/workflows/deploy-production.yml', 'utf8');
  assert.match(deploy, /uses: \.\/\.github\/workflows\/indexnow\.yml/);
  assert.equal(deploy.match(/echo "deployed=true"/g).length, 2, 'the normal and the fallback deploy both report');
});

test('a page that goes live days after its lastmod is still sent', () => {
  const live = new Date('2026-12-21T02:00:00Z');
  const days = Number(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).crons.find((c) => c.path.startsWith('/api/indexnow/ping')).path.split('days=')[1]);
  const page = { url: 'https://www.tigertest.io/late', lastModified: '2026-12-18' };
  assert.deepEqual(recentUrls([page], 2, live), []);
  assert.deepEqual(recentUrls([page], days, live), [page.url]);
});

test('the watchdog watches both senders, and a deploy with nothing to send still logs a run', async () => {
  const { readJobHeartbeats } = require('../lib/server/ownerWatch.ts');
  const lastRun = { nightly: { at: '2027-01-02T02:00:00Z' }, deploy: { at: '2027-01-01T12:00:00Z' } };
  const jobs = await readJobHeartbeats({
    doc: (p) => ({ get: async () => ({ data: () => (p === 'indexNow/sent' ? { lastRun } : undefined) }) }),
    collection: () => ({ orderBy: () => ({ limit: () => ({ get: async () => ({ docs: [] }) }) }) }),
  });
  assert.equal(jobs.find((j) => j.id === 'indexnow-nightly').lastAt, lastRun.nightly.at);
  assert.equal(jobs.find((j) => j.id === 'indexnow-deploy').lastAt, lastRun.deploy.at);
  assert.match(fs.readFileSync('scripts/indexnow-recent.mjs', 'utf8'), /await record\(\[\], 0, true\)/);
});

// The record the /admin New tests tab reads (lib/indexNowSent.mjs), written by
// both senders.
test('a page keeps its first-sent time, gets a new last-sent time and counts each send', async () => {
  const { mergeSent, sentKey, pathFromSentKey, pathOfUrl, runRecord } = await import('../lib/indexNowSent.mjs');
  assert.equal(pathOfUrl('https://www.tigertest.io/ap-calculus-ab-practice-test/'), '/ap-calculus-ab-practice-test');
  assert.equal(pathOfUrl('https://www.tigertest.io'), '/');
  const key = sentKey('/questions/cdl/air.brakes');
  assert.ok(!key.includes('/') && !key.includes('.'));
  assert.equal(pathFromSentKey(key), '/questions/cdl/air.brakes');

  const first = mergeSent({}, ['https://www.tigertest.io/a', 'https://www.tigertest.io/a/'], 't1');
  assert.deepEqual(first, { '|a': { first: 't1', last: 't1', n: 1 } });
  const again = mergeSent(first, ['https://www.tigertest.io/a', 'https://www.tigertest.io/b'], 't2');
  assert.deepEqual(again['|a'], { first: 't1', last: 't2', n: 2 });
  assert.deepEqual(again['|b'], { first: 't2', last: 't2', n: 1 });

  const run = runRecord({ source: 'deploy', urls: ['https://www.tigertest.io/a'], status: 200, ok: true, at: 't3', days: 2 });
  assert.equal(run.count, 1);
  assert.deepEqual(run.paths, ['/a']);
});

test('a test counts as sent when any of its pages was, and says whether its landing was', () => {
  const { bingSentFor, testPages } = require('../lib/newTests.ts');
  const pages = testPages(['/cdl-practice-test'], '/cdl', 'cdl');
  const sent = [
    { path: '/questions/cdl/air-brakes', first: '2026-11-17T01:00:00Z', last: '2026-11-19T09:00:00Z' },
    { path: '/cdl-practice-test', first: '2026-11-18T01:00:00Z', last: '2026-11-18T01:00:00Z' },
    { path: '/cdl-endorsement-practice-test', first: '2026-11-01T00:00:00Z', last: '2026-11-01T00:00:00Z' },
  ];
  assert.deepEqual(bingSentFor(sent, pages, '/cdl-practice-test'), {
    first: '2026-11-17T01:00:00Z', last: '2026-11-19T09:00:00Z', pages: 2, landing: true,
  });
  assert.equal(bingSentFor(sent.slice(2), pages, '/cdl-practice-test'), null);
  assert.equal(bingSentFor(sent.slice(0, 1), pages, '/cdl-practice-test').landing, false);
});

test('both senders record their runs for /admin', () => {
  const script = fs.readFileSync('scripts/indexnow-recent.mjs', 'utf8');
  const route = fs.readFileSync('app/api/indexnow/ping/route.ts', 'utf8');
  const wf = fs.readFileSync('.github/workflows/indexnow.yml', 'utf8');
  assert.match(script, /lib\/indexNowSent\.mjs/);
  assert.match(route, /recordIndexNowRun/);
  assert.match(wf, /lib\/indexNowSent\.mjs/, 'the sparse checkout must include the shared record module');
  assert.match(wf, /FIREBASE_SERVICE_ACCOUNT_KEY/);
});

// Deploys land many times a day; each change goes to Bing once, not on every
// deploy (lib/indexNowSent.mjs unsentUrls, used by both senders).
test('unsentUrls drops pages already sent since their lastmod', async () => {
  const { unsentUrls, sentKey } = await import('../lib/indexNowSent.mjs');
  const sent = {
    [sentKey('/a')]: { first: '2026-11-19T01:00:00Z', last: '2026-11-19T09:00:00Z', n: 5 },
    [sentKey('/b')]: { first: '2026-11-18T01:00:00Z', last: '2026-11-18T09:00:00Z', n: 1 },
  };
  const S = 'https://www.tigertest.io';
  const entries = [
    { url: `${S}/a`, lastmod: '2026-11-19' }, // sent on its lastmod day: skip
    { url: `${S}/b`, lastmod: '2026-11-19' }, // changed after the last send: send
    { url: `${S}/c`, lastmod: '2026-11-18' }, // never sent: send
    { url: `${S}/c`, lastmod: '2026-11-18' }, // duplicate
  ];
  assert.deepEqual(unsentUrls(entries, sent), [`${S}/b`, `${S}/c`]);
  assert.equal(unsentUrls(entries, {}).length, 3);
});

test('both senders skip pages already sent', () => {
  assert.match(fs.readFileSync('scripts/indexnow-recent.mjs', 'utf8'), /unsentUrls\(/);
  assert.match(fs.readFileSync('app/api/indexnow/ping/route.ts', 'utf8'), /unsentUrls\(/);
});

test('timestamps allow a later change on the same UTC day, date-only entries keep day precision', async () => {
  const { unsentUrls } = await import('../lib/indexNowSent.mjs');
  const sent = { '|a': { last: '2026-11-08T09:00:00.000Z' } };
  const a = 'https://www.tigertest.io/a';
  const entries = (...times) => times.map(lastmod => ({ url: a, lastmod }));
  assert.deepEqual(unsentUrls(entries('2026-11-08', '2026-11-08T10:00:00+01:00'), sent), []);
  assert.deepEqual(unsentUrls(entries('2026-11-08', '2026-11-08T09:00:00.001Z', '2026-11-08T11:00:00Z'), sent), [a]);
  assert.deepEqual(unsentUrls(entries('bad-date'), {}), []);
  assert.throws(() => unsentUrls(entries('2026-11-08'), null), /send log/);
  assert.throws(() => unsentUrls(entries('2026-11-08'), { '|a': {} }), /send time/);
  assert.deepEqual(recentUrls([
    { url: a, lastModified: '2026-11-05T23:30:00-01:00' },
    { url: 'https://www.tigertest.io/b', lastModified: '2026-11-06T00:30:00+01:00' },
  ], 2, now), [a]);
});

test('cron fails safely on a log read error and only an intentional POST can resubmit everything', async (t) => {
  const { NextRequest } = require('next/server');
  const Module = require('node:module');
  const originalLoad = Module._load;
  const env = { CRON_SECRET: process.env.CRON_SECRET, INDEXNOW_KEY: process.env.INDEXNOW_KEY };
  const path = require.resolve('../app/api/indexnow/ping/route.ts');
  const today = new Date().toISOString().slice(0, 10);
  const url = 'https://www.tigertest.io/a';
  const oldUrl = 'https://www.tigertest.io/old';
  let fail = true, reads = 0;
  const posted = [];
  t.after(() => {
    delete require.cache[path];
    for (const [name, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  process.env.CRON_SECRET = 'test-credentials';
  process.env.INDEXNOW_KEY = '12345678';
  t.mock.method(global, 'fetch', async (_url, init) => {
    posted.push(JSON.parse(init.body).urlList);
    return new Response('', { status: 202 });
  });
  t.mock.method(console, 'log', () => {});
  const errors = t.mock.method(console, 'error', () => {});
  const request = (method, query, token = 'test-credentials') => new NextRequest('https://example.test/api/indexnow/ping' + query, {
    method, headers: { authorization: 'Bearer ' + token },
  });
  let route;
  try {
    Module._load = function (name, ...args) {
      if (name === '@/lib/firebase-admin') return { getAdminDb: () => ({}) };
      if (name === '@/lib/server/indexNowLog') return {
        async readSentMap() {
          reads++;
          if (fail) throw new Error('read failed');
          return { '|a': { last: today + 'T01:00:00Z' } };
        },
        async recordIndexNowRun() {},
      };
      if (name === '@/lib/sitemaps') return {
        SITEMAP_SEGMENTS: ['exams'],
        buildSegment: async () => [{ url, lastModified: today + 'T02:00:00Z' }, { url: oldUrl, lastModified: '2000-01-01' }],
      };
      return originalLoad.call(this, name, ...args);
    };
    route = require(path);
  } finally { Module._load = originalLoad; }

  assert.equal((await route.POST(request('POST', '', 'wrong-secret'))).status, 401);
  assert.equal((await route.GET(request('GET', ''))).status, 400);
  for (const query of ['?days=', '?days=bad', '?days=-1', '?days=1.5']) {
    assert.equal((await route.POST(request('POST', query))).status, 400);
  }
  const denied = await route.GET(request('GET', '?days=2'));
  assert.equal(denied.status, 503);
  assert.equal((await denied.json()).submitted, 0);
  assert.equal(errors.mock.callCount(), 1);
  assert.deepEqual(posted, []);
  assert.equal((await route.POST(request('POST', ''))).status, 200);
  assert.equal(reads, 1);
  fail = false;
  assert.equal((await route.GET(request('GET', '?days=2'))).status, 200);
  assert.deepEqual(posted, [[url, oldUrl], [url]]);
});

test('deploy script without a send log stops before key lookup or submission, dry run remains usable', () => {
  const { spawnSync } = require('node:child_process');
  const run = (dry) => spawnSync(process.execPath, ['--input-type=module', '-e', `
    if (${dry}) process.argv.push('indexnow-recent.mjs', '--dry-run');
    globalThis.fetch = async url => {
      if (url === 'https://example.test/sitemap.xml') return new Response('<loc>https://example.test/exams.xml</loc>');
      if (url === 'https://example.test/exams.xml') return new Response(
        '<url><loc>https://example.test/a</loc><lastmod>' + new Date().toISOString() + '</lastmod></url>'
      );
      throw new Error('Unexpected fetch: ' + url);
    };
    await import('./scripts/indexnow-recent.mjs');
  `], { env: { SITE_URL: 'https://example.test' }, encoding: 'utf8' });
  const blocked = run(false);
  assert.equal(blocked.status, 1);
  assert.match(blocked.stderr + blocked.stdout, /No URLs submitted/);
  const preview = run(true);
  assert.equal(preview.status, 0);
  assert.match(preview.stdout, /dry-run candidates: 1 .*unfiltered/);
});
