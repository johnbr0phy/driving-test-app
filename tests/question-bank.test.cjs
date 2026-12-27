require('tsx/cjs');
require('tsx/esm/api').register();
const assert = require('node:assert/strict');
const { test } = require('node:test');
const Module = require('node:module');

// Use real route, entitlement checks, exam registries and question generators.
// Only Firebase is replaced. An arbitrary submitted uid must never select a user.
const member = 'a'.repeat(32);
const docs = {
  'users/subscriber': { subscription: { isPremium: true } },
  'users/free': { subscription: { isPremium: false } },
  'classes/ABCDE': { examId: 'huhorgasz' },
  ['classes/ABCDE/members/' + member]: {},
};
const db = (path = '') => ({
  collection: name => ({ doc: id => db(path + (path ? '/' : '') + name + '/' + id) }),
  get: async () => ({ exists: !!docs[path], data: () => docs[path] }),
});
const original = Module._load;
let POST;
try {
  Module._load = function (name, parent, main) {
    if (name === '@/lib/firebase-admin') return {
      getAdminDb: db,
      getAdminAuth: () => ({ verifyIdToken: async (token, checkRevoked) => {
        assert.equal(checkRevoked, true);
        if (token === 'valid') return { uid: 'subscriber' };
        if (token === 'free') return { uid: 'free' };
        throw Error('Invalid token');
      }}),
    };
    return original.call(this, name, parent, main);
  };
  ({ POST } = require('../app/api/question-bank/route.ts'));
} finally { Module._load = original; }

async function read(body, headers = {}, status = 200) {
  const response = await POST(new Request('https://example.test/api/question-bank', {
    method: 'POST', headers, body: JSON.stringify(body),
  }));
  assert.equal(response.status, status);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  return response.json();
}

test('only a verified subscription or membership for the requested exam unlocks paid rows', async () => {
  const request = { kind: 'v1', id: 'huhorgasz' };
  const paid = await read(request, { authorization: 'Bearer valid' });
  assert.ok(paid.fullAccess);
  assert.equal(paid.bank.questions.length, 200);
  const guest = await read({ ...request, uid: 'subscriber', fullAccess: true, isPremium: true, family: 'dmv', completedTests: [66704] });
  assert.equal(guest.fullAccess, false);
  const hidden = guest.bank.questions.filter(q => !q.question);
  assert.ok(hidden.length && hidden.length < paid.bank.questions.length);
  for (const q of hidden) assert.deepEqual(Object.keys(q).sort(), ['category','questionId','state','type']);
  assert.deepEqual(await read(request, { authorization: 'Bearer free' }), guest);
  const proof = { 'x-tigertest-classes': 'ABCDE:' + member };
  assert.deepEqual(await read(request, proof), paid);
  assert.deepEqual(await read(request, { 'x-tigertest-classes': 'ABCDE:' + 'b'.repeat(32) }), guest);
  assert.equal((await read({ ...request, id: 'moto', family: 'huhorgasz' }, proof)).fullAccess, false);
  assert.equal((await read({ ...request, id: 'realestate-ca' })).fullAccess, false);
  await read(request, { authorization: 'Bearer invalid' }, 503);
});

test('validates registry ids and uses the same authorization across engines', async () => {
  for (const body of [null, {}, { kind: 'v1', id: 'all' }, { kind: 'v2', id: '../banks/all' }, { kind: 'v2', id: 'huhorgasz' }]) {
    await read(body, {}, 400);
  }
  const dmv = { kind: 'dmv', id: 'dmv', state: 'CA', language: 'en' };
  assert.equal((await read(dmv)).bank.length, 100);
  assert.equal((await read(dmv, { authorization: 'Bearer valid' })).bank.length, 200);
  await read({ ...dmv, state: 'bogus' }, {}, 400);
  const v2 = { kind: 'v2', id: 'awssaa' };
  assert.ok((await read(v2)).bank.questions.some(q => q.redacted));
  assert.ok((await read(v2, { authorization: 'Bearer valid' })).bank.questions.every(q => !q.redacted));
  assert.ok((await read({ kind: 'v2', id: 'sat' })).fullAccess);
});

test('v2 Spanish requests require a supported exam, preserve access and use a separate revision', async () => {
  const request = { kind: 'v2', id: 'netplus' };
  const spanish = { ...request, language: 'es' };
  await read({ ...spanish, id: 'sat' }, {}, 400);
  await read({ ...request, language: 'unknown' }, {}, 400);
  const paid = { authorization: 'Bearer valid' };
  const en = await read(request, paid);
  const es = await read({ ...spanish, revision: en.revision }, paid);
  assert.notEqual(es.revision, en.revision);
  assert.ok(es.bank.spanishCopy);
  assert.equal(en.bank.spanishCopy, undefined);
  assert.notEqual(es.bank.questions[0].stem, en.bank.questions[0].stem);
  const repeat = { ...spanish, revision: es.revision };
  assert.deepEqual(await read(repeat, paid), { unchanged: true });
  const restricted = await read(repeat);
  assert.equal(restricted.fullAccess, false);
  assert.ok(restricted.bank.questions.some(q => q.redacted));
  assert.deepEqual(restricted.bank.questions.filter(q => q.redacted),
    (await read(request)).bank.questions.filter(q => q.redacted));
});

test('a tab still asking for a hidden Spanish version gets the original bank, not an error', async () => {
  for (const id of require('../lib/hiddenSpanish.json').filter(id => require('../lib/v2/spanishIds.json').includes(id)).slice(0, 1)) {
    const en = await read({ kind: 'v2', id });
    const es = await read({ kind: 'v2', id, language: 'es' });
    assert.deepEqual(es.bank, en.bank);
    assert.equal(es.fullAccess, false);
  }
});

test('a recent bank revision never substitutes for current access', async () => {
  const paid = { authorization: 'Bearer valid' };
  const free = { authorization: 'Bearer free' };
  for (const request of [
    { kind: 'v1', id: 'huhorgasz' },
    { kind: 'dmv', id: 'dmv', state: 'CA', language: 'en' },
    { kind: 'v2', id: 'awssaa' },
  ]) {
    const { revision } = await read(request, paid);
    assert.ok(revision);
    const repeat = { ...request, revision };
    assert.deepEqual(await read(repeat, paid), { unchanged: true });
    assert.deepEqual(await read(repeat, free), await read(request));
    await read(repeat, { authorization: 'Bearer invalid' }, 503);
    assert.ok((await read({ ...request, revision: 'stale' }, paid)).bank);
  }
  const exam = { kind: 'v1', id: 'huhorgasz' };
  const proof = { 'x-tigertest-classes': 'ABCDE:' + member };
  const { revision } = await read(exam, proof);
  assert.deepEqual(await read({ ...exam, revision }, proof), { unchanged: true });
  assert.equal((await read({ ...exam, revision })).fullAccess, false);
  assert.ok((await read({ kind: 'v1', id: 'moto', revision }, paid)).bank);
});

test('a stale class proof after removal no longer grants a bank, even with a valid revision', async () => {
  const request = { kind: 'v1', id: 'huhorgasz' };
  const proof = { 'x-tigertest-classes': 'ABCDE:' + member };
  const paid = await read(request, proof);
  assert.equal(paid.fullAccess, true);
  const path = 'classes/ABCDE/members/' + member;
  const previous = docs[path];
  delete docs[path];
  try {
    const removed = await read({ ...request, revision: paid.revision }, proof);
    assert.deepEqual(removed, await read(request));
    assert.equal(removed.fullAccess, false);
  } finally {
    docs[path] = previous;
  }
});

test('an expired credential never reuses Premium and a fresh token recovers', async () => {
  const request = { kind: 'dmv', id: 'dmv', state: 'CA', language: 'en' };
  const valid = { authorization: 'Bearer valid' };
  const { revision } = await read(request, valid);
  const repeat = { ...request, revision };
  const failed = await read(repeat, { authorization: 'Bearer expired' }, 503);
  assert.equal(failed.bank, undefined);
  assert.equal(failed.unchanged, undefined);
  assert.deepEqual(await read(repeat, valid), { unchanged: true });
});

test('Chinese V2 requests cannot reuse a paid or English revision for guest practice', async () => {
  const { v2BankRequest } = require('../lib/fetchQuestionBank.ts');
  for (const id of ['az900', 'sc900', 'awsaif', 'awssap', 'ai901', 'capm', 'pmiacp', 'pmp', 'cism', 'itil', 'prince2', 'aws']) {
    const request = v2BankRequest(id, 'zh');
    const original = await read(v2BankRequest(id, 'en'));
    const paid = await read(request, { authorization: 'Bearer valid' });
    const guest = await read({ ...request, revision: paid.revision });
    assert.equal(guest.bank.localizedCopy.language, 'zh');
    if (id === 'pmp') {
      assert.deepEqual(Object.keys(guest.bank.stimuli), ['PMP-CS1']);
      assert.deepEqual(guest.bank.stimuli['PMP-CS1'], paid.bank.stimuli['PMP-CS1']);
      assert.match(paid.bank.stimuli['PMP-CS2'].text, /[一-龥]/);
      assert.ok(!JSON.stringify(guest).includes(paid.bank.stimuli['PMP-CS2'].text));
    }
    assert.ok(paid.bank.questions.every(q => !q.redacted));
    assert.notEqual(guest.revision, original.revision);
    assert.deepEqual(guest.bank.questions.filter(q => q.redacted), original.bank.questions.filter(q => q.redacted));
    assert.ok(guest.bank.questions.some(q => q.redacted));
    assert.deepEqual(await read({ ...request, revision: paid.revision }, { authorization: 'Bearer valid' }), { unchanged: true });
  }
});
