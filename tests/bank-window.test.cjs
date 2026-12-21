require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createBankWindow } = require('../lib/bankWindow.ts');

const free = { bank: ['free'], fullAccess: false };
const paid = { bank: ['free', 'paid'], fullAccess: true, revision: 'v1' };

test('dashboard and rapid start share one download, free navigation reuses it', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  let calls = 0;
  const load = async () => { calls++; return free; };
  const first = cache.read('guest', load);
  assert.equal(cache.read('guest', load), first);
  await first;
  assert.equal(await cache.read('guest', load), free);
  assert.equal(calls, 1);
  cache.clear();
  await cache.read('guest', load);
  assert.equal(calls, 2);
});

test('protected reuse requires confirmation and respects a downgrade', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  await cache.read('user', async () => paid);
  const confirmed = await cache.read('user', async revision => {
    assert.equal(revision, 'v1');
    return { unchanged: true };
  });
  assert.equal(confirmed, paid);
  assert.equal(await cache.read('user', async () => free), free);
});

test('access check failures never fall back to paid data or poison retries', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  await cache.read('user', async () => paid);
  await assert.rejects(cache.read('user', async () => { throw Error('offline'); }));
  await assert.rejects(cache.read('user', async () => ({ unchanged: true })));
  assert.equal(await cache.read('user', async () => free), free);
});

test('a stale preload cannot replace the new viewer or exam', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  let resolve;
  const first = cache.read('old', () => new Promise(done => { resolve = done; }));
  await cache.read('new', async () => free);
  resolve(paid);
  await first;
  assert.equal(await cache.read('new', async () => assert.fail()), free);
  assert.equal(await cache.read('old', async revision => {
    assert.equal(revision, undefined);
    return free;
  }), free);
});

test('real request keys isolate users, upgrades, class proofs, states and languages', async t => {
  const Module = require('node:module');
  const original = Module._load;
  const auth = { currentUser: null };
  const memberships = [];
  let fetchQuestionBank;
  try {
    Module._load = function (name, parent, main) {
      if (name === '@/lib/firebase') return { auth };
      if (name === '@/lib/classProgress') return { getMemberships: () => memberships };
      if (name === '@/lib/quizzes') return { CLASS_PROOF_HEADER: 'x-tigertest-classes' };
      return original.call(this, name, parent, main);
    };
    ({ fetchQuestionBank } = require('../lib/fetchQuestionBank.ts'));
  } finally { Module._load = original; }

  const requests = [];
  t.mock.method(global, 'fetch', async (url, init) => {
    assert.equal(url, '/api/question-bank');
    assert.equal(init.cache, 'no-store');
    requests.push(init);
    return Response.json(free);
  });
  // Expire the last entry without leaving a real minute-long timer running.
  let expire;
  t.mock.method(global, 'setTimeout', (callback, ms) => {
    if (ms === 60000) expire = callback;
  });
  const ca = { kind: 'dmv', id: 'dmv', state: 'CA', language: 'en' };
  await fetchQuestionBank(ca);
  await fetchQuestionBank({ ...ca });
  assert.equal(requests.length, 1);
  auth.currentUser = { uid: 'a', getIdToken: async () => 'alpha' };
  await fetchQuestionBank(ca);
  assert.equal(requests[1].headers.get('Authorization'), 'Bearer alpha');
  await fetchQuestionBank(ca, true);
  memberships.push({ examId: 'dmv', code: 'ABCDE', memberId: 'member' });
  await fetchQuestionBank(ca, true);
  assert.equal(requests[3].headers.get('x-tigertest-classes'), 'ABCDE:member');
  memberships.length = 0;
  await fetchQuestionBank(ca, true);
  await fetchQuestionBank({ ...ca, language: 'es' }, true);
  await fetchQuestionBank({ ...ca, state: 'NY', language: 'es' }, true);
  auth.currentUser = null;
  await fetchQuestionBank({ ...ca, state: 'NY', language: 'es' }, true);
  assert.equal(requests.length, 8);
  assert.equal(requests.at(-1).headers.has('Authorization'), false);
  expire();
  await fetchQuestionBank({ ...ca, state: 'NY', language: 'es' }, true);
  assert.equal(requests.length, 9);
  expire();
});
