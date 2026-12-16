require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { Timestamp } = require('firebase/firestore');

const uid = 'signed-in';
const user = { uid, getIdToken: async () => 'test-token' };
const auth = { currentUser: user };
const name = `projects/test-project/databases/(default)/documents/users/${uid}`;
const fields = {
  training: { mapValue: { fields: { correctCount: { integerValue: '5' } } } },
  answers: { arrayValue: { values: [
    { stringValue: 'A' }, { booleanValue: false }, { nullValue: null }, { doubleValue: 1.5 },
    { timestampValue: '1970-01-01T00:00:01.123456Z' }, { mapValue: {} }, { arrayValue: {} },
  ] } },
};
const stalled = () => new Promise(() => {});
const settle = () => new Promise((resolve) => setImmediate(resolve));
let read, POST, readAccount, ACCOUNT_LOAD_FALLBACK_MS;
const load = Module._load;
try {
  Module._load = function (request, ...args) {
    if (request === '@/lib/firebase') return { auth };
    if (request === 'firebase/firestore/lite') return { doc: () => ({}), getDoc: () => read() };
    if (request === '@/lib/firebase-admin') return {
      getAdminAuth: () => ({
        verifyIdToken: async (token) => {
          if (token !== 'test-token') throw new Error('invalid');
          return { uid, aud: 'test-project' };
        },
      }),
    };
    return load.call(this, request, ...args);
  };
  ({ POST } = require('../app/api/account/load/route.ts'));
  ({ readAccount, ACCOUNT_LOAD_FALLBACK_MS } = require('../lib/accountLoad.ts'));
} finally { Module._load = load; }

function setup(t, relay) {
  auth.currentUser = user;
  read = stalled;
  t.mock.timers.enable({ apis: ['setTimeout'] });
  return t.mock.method(global, 'fetch', relay);
}

test('a stalled SDK read can finish through the site with the original user permissions and types', async (t) => {
  const fetch = setup(t, async (url, options) => {
    if (url === '/api/account/load') {
      return POST(new Request('https://example.org' + url, options));
    }
    return Response.json({ name, fields });
  });
  const result = readAccount(uid);
  t.mock.timers.tick(ACCOUNT_LOAD_FALLBACK_MS - 1);
  await settle();
  assert.equal(fetch.mock.callCount(), 0);
  t.mock.timers.tick(1);
  const snap = await result;
  assert.equal(snap.exists(), true);
  assert.deepEqual(snap.data(), {
    training: { correctCount: 5 },
    answers: ['A', false, null, 1.5, new Timestamp(1, 123456000), {}, []],
  });
  const [url, options] = fetch.mock.calls[1].arguments;
  assert.equal(url, 'https://firestore.googleapis.com/v1/' + name);
  assert.equal(options.headers.authorization, 'Bearer test-token');
  assert.equal(options.cache, 'no-store');
  const response = await fetch.mock.calls[0].result;
  assert.match(response.headers.get('cache-control'), /no-store/);
});

test('quick reads skip the relay, and a slow successful SDK read cancels it', async (t) => {
  const fetch = setup(t, stalled);
  const snap = { exists: () => true, data: () => ({ value: 1 }) };
  read = async () => snap;
  await readAccount(uid);
  t.mock.timers.tick(ACCOUNT_LOAD_FALLBACK_MS);
  await settle();
  assert.equal(fetch.mock.callCount(), 0);

  let finish;
  read = () => new Promise((resolve) => { finish = resolve; });
  const result = readAccount(uid);
  t.mock.timers.tick(ACCOUNT_LOAD_FALLBACK_MS);
  await settle();
  finish(snap);
  assert.deepEqual((await result).data(), { value: 1 });
  assert.equal(fetch.mock.calls[0].arguments[1].signal.aborted, true);
});

test('two blocked direct attempts can recover immediately through the site', async (t) => {
  const fetch = setup(t, async () => Response.json({ uid, fields }));
  let attempts = 0;
  read = async () => { attempts++; throw new TypeError('Failed to fetch'); };
  const result = readAccount(uid);
  await settle();
  t.mock.timers.tick(1_500);
  assert.equal((await result).data().training.correctCount, 5);
  assert.equal(attempts, 2);
  assert.equal(fetch.mock.callCount(), 1);
});

test('a failed relay, wrong account or unsupported field never fabricates empty progress', async (t) => {
  let response;
  setup(t, async () => response);
  for (response of [
    new Response(null, { status: 404 }),
    Response.json({ uid, fields: undefined }),
    Response.json({ uid: 'other', fields }),
    Response.json({ uid, fields: { unknown: {} } }),
  ]) {
    const result = readAccount(uid, ACCOUNT_LOAD_FALLBACK_MS + 1_000);
    t.mock.timers.tick(ACCOUNT_LOAD_FALLBACK_MS);
    await settle();
    t.mock.timers.tick(1_000);
    await assert.rejects(result, /Account load timed out/);
  }
});

test('switching account before or during a relay prevents it from loading stale data', async (t) => {
  let finish;
  const fetch = setup(t, () => new Promise((resolve) => { finish = resolve; }));
  const first = readAccount(uid, 10_000);
  auth.currentUser = null;
  t.mock.timers.tick(10_000);
  await assert.rejects(first, /timed out/);
  assert.equal(fetch.mock.callCount(), 0);
  auth.currentUser = user;
  const second = readAccount(uid, 10_000);
  t.mock.timers.tick(ACCOUNT_LOAD_FALLBACK_MS);
  await settle();
  auth.currentUser = { uid: 'another' };
  finish(Response.json({ uid, fields }));
  await settle();
  t.mock.timers.tick(10_000);
  await assert.rejects(second, /timed out/);
});

test('the account relay requires a verified ID token and only returns the matching document', async (t) => {
  const fetch = t.mock.method(global, 'fetch', async () => Response.json({ name: name + '-other', fields }));
  const request = (authorization) => new Request('https://example.org/api/account/load?uid=other', {
    method: 'POST', headers: { authorization },
  });
  assert.equal((await POST(request(''))).status, 401);
  assert.equal((await POST(request('Bearer unverified'))).status, 401);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal((await POST(request('Bearer test-token'))).status, 503);
  assert.equal(fetch.mock.calls[0].arguments[0], 'https://firestore.googleapis.com/v1/' + name);
});
