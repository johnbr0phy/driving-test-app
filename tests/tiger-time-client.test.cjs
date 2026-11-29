require('tsx/cjs');
const { test, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const auth = { currentUser: { uid: 'sample', email: 'sample@example.org', getIdToken: async () => 'token' } };
let quiet = false;
const put = (file, exports) => { const filename = require.resolve(file); require.cache[filename] = { id: filename, filename, loaded: true, exports }; };
put('../lib/firebase.ts', { auth });
put('../lib/enrollment.ts', { getBrowserId: () => 'sample-browser' });
put('../lib/internal.ts', { isTestBrowser: () => false, isInternalBrowser: () => quiet });
global.window = new EventTarget();
global.document = new EventTarget();
document.visibilityState = 'visible';
const storage = new Map();
global.localStorage = { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) };
const C = require('../lib/dailyRankClient.ts');
const { rankStatus } = require('../lib/dailyRank.ts');
const calls = [];
const ok = () => new Response(JSON.stringify(rankStatus(C.today(), { 1: 1 }, 1)), { status: 200 });

afterEach(() => {
  C.resetRankOnSignOut(); calls.length = 0; quiet = false; document.visibilityState = 'visible';
});

test('pre-check answers flush before the check request', async () => {
  global.fetch = async (url, options) => { calls.push({ url, body: JSON.parse(options.body) }); return ok(); };
  C.noteRankAnswer('sample', 'q1', true);
  assert.equal(await C.noteTigerTimeCheck(), true);
  assert.deepEqual(calls.map(x => x.url), ['/api/rank/today', '/api/analytics/tiger-time']);
  assert.equal(calls[0].body.measureEngagement, true);
  assert.equal(calls[1].body.day, C.today());
});

test('background, internal and declined browsers never send checks', async () => {
  global.fetch = async url => { calls.push(url); return ok(); };
  document.visibilityState = 'hidden';
  assert.equal(await C.noteTigerTimeCheck(), true);
  document.visibilityState = 'visible'; quiet = true;
  assert.equal(await C.noteTigerTimeCheck(), true);
  assert.equal(calls.length, 0);
});

test('internal answers still rank, with engagement disabled', async () => {
  quiet = true;
  global.fetch = async (url, options) => { calls.push({ url, body: JSON.parse(options.body) }); return ok(); };
  C.noteRankAnswer('sample', 'q2', true);
  await C.flushRank();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, '/api/rank/today');
  assert.equal(calls[0].body.measureEngagement, false);
});

test('failed answer saves postpone the check instead of attributing earlier answers to it', async () => {
  global.fetch = async url => { calls.push(url); return new Response('{}', { status: 500 }); };
  C.noteRankAnswer('sample', 'q3', true);
  assert.equal(await C.noteTigerTimeCheck(), false);
  assert.deepEqual(calls, ['/api/rank/today']);
});

test('a concurrent answer save postpones the check until it is finished', async () => {
  let release;
  global.fetch = async url => { calls.push(url); return new Promise(resolve => { release = resolve; }); };
  C.noteRankAnswer('sample', 'q4', true);
  const saving = C.flushRank();
  // headers() awaits the Firebase token before fetch starts.
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(await C.noteTigerTimeCheck(), false);
  assert.deepEqual(calls, ['/api/rank/today']);
  release(ok());
  await saving;
});
