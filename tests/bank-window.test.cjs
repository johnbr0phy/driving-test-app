require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createBankWindow } = require('../lib/bankWindow.ts');

const free = { bank: ['free'], fullAccess: false };
const paid = { bank: ['free', 'paid'], fullAccess: true, revision: 'v1' };
const minute = 60_000;

function clock(t) {
  let now = 0;
  t.mock.method(Date, 'now', () => now);
  return minutes => { now = minutes * minute; };
}

test('dashboard and rapid start share one download, free navigation reuses it', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  let calls = 0;
  const load = async () => { calls++; return free; };
  const time = clock(t);
  const first = cache.read('guest', load);
  assert.equal(cache.peek('guest'), undefined);
  const pending = cache.pendingFor('guest');
  assert.ok(pending);
  assert.equal(cache.pendingFor('guest'), pending);
  assert.equal(cache.pendingFor('other'), undefined);
  assert.equal(cache.read('guest', load), first);
  await pending;
  assert.equal(cache.pendingFor('guest'), undefined);
  assert.equal(await first, free);
  time(20);
  assert.equal(cache.peek('guest'), free);
  assert.equal(await cache.read('guest', load), free);
  assert.equal(calls, 1);
  time(30);
  assert.equal(cache.peek('guest'), undefined);
  await cache.read('guest', load);
  assert.equal(calls, 2);
});

test('a protected bank opens immediately between pages, then requires confirmation and respects a downgrade', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  const time = clock(t);
  await cache.read('user', async () => paid);
  time(14);
  assert.equal(cache.peek('user'), paid);
  assert.equal(cache.peek('other'), undefined);
  assert.equal(await cache.read('user', () => assert.fail('extra server check')), paid);
  time(15);
  assert.equal(cache.peek('user'), undefined);
  const confirmed = await cache.read('user', async revision => {
    assert.equal(revision, 'v1');
    return { unchanged: true };
  });
  assert.equal(confirmed, paid);
  time(30);
  assert.equal(await cache.read('user', async () => free), free);
});

test('access check failures never fall back to paid data or poison retries', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  const time = clock(t);
  await cache.read('user', async () => paid);
  time(15);
  await assert.rejects(cache.read('user', async () => { throw Error('offline'); }));
  await assert.rejects(cache.read('user', async () => ({ unchanged: true })));
  assert.equal(await cache.read('user', async () => free), free);
});

test('a tap during a failed preload can retry without reusing the rejection', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  const first = cache.read('guest', async () => { throw Error('interrupted'); });
  const waiting = cache.pendingFor('guest');
  assert.ok(waiting);
  await assert.rejects(first);
  await waiting;
  assert.equal(cache.pendingFor('guest'), undefined);
  assert.equal(await cache.read('guest', async () => free), free);
  cache.clear();
  assert.equal(cache.peek('guest'), undefined);
});

test('a stale preload cannot replace the new viewer or exam', async t => {
  const cache = createBankWindow();
  t.after(cache.clear);
  let resolve;
  const first = cache.read('old', () => new Promise(done => { resolve = done; }));
  await cache.read('new', async () => free);
  resolve(paid);
  await first;
  assert.equal(cache.peek('old'), undefined);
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
  let fetchQuestionBank, peekQuestionBank;
  try {
    Module._load = function (name, parent, main) {
      if (name === '@/lib/firebase') return { auth };
      if (name === '@/lib/classProgress') return { getMemberships: () => memberships };
      if (name === '@/lib/quizzes') return { CLASS_PROOF_HEADER: 'x-tigertest-classes' };
      return original.call(this, name, parent, main);
    };
    ({ fetchQuestionBank, peekQuestionBank } = require('../lib/fetchQuestionBank.ts'));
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
    if (ms === 30 * minute) expire = callback;
  });
  const ca = { kind: 'dmv', id: 'dmv', state: 'CA', language: 'en' };
  await fetchQuestionBank(ca);
  await fetchQuestionBank({ ...ca });
  assert.equal(requests.length, 1);
  auth.currentUser = { uid: 'a', getIdToken: async () => 'alpha' };
  await fetchQuestionBank(ca);
  assert.equal(requests[1].headers.get('Authorization'), 'Bearer alpha');
  await fetchQuestionBank(ca, true);
  assert.deepEqual(peekQuestionBank(ca, true), free);
  assert.equal(peekQuestionBank(ca, false), undefined);
  memberships.push({ examId: 'dmv', code: 'ABCDE', memberId: 'member' });
  assert.equal(peekQuestionBank(ca, true), undefined);
  await fetchQuestionBank(ca, true);
  assert.equal(requests[3].headers.get('x-tigertest-classes'), 'ABCDE:member');
  memberships.length = 0;
  assert.equal(peekQuestionBank(ca, true), undefined);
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
