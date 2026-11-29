require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { NextRequest } = require('next/server');
const { tigerDay } = require('../lib/dailyRank.ts');
const calls = [];
const db = {};
const put = (file, exports) => { require.cache[require.resolve(file)] = { id: require.resolve(file), filename: require.resolve(file), loaded: true, exports }; };
put('../lib/firebase-admin.ts', {
  getAdminDb: () => db,
  getAdminAuth: () => ({ verifyIdToken: async token => {
    if (token === 'external') return { uid: 'learner', email: 'learner@example.org' };
    if (token === 'internal') return { uid: 'owner', email: 'john@johnbrophy.net' };
    throw new Error('Invalid token');
  } }),
});
put('../lib/server/dailyRank.ts', {
  personIdForUid: uid => `u_${uid}`, personIdForBrowser: b => `b_${b}`,
  recordTigerCheck: async (...args) => calls.push(args),
});
const { POST } = require('../app/api/analytics/tiger-time/route.ts');
function request(token, body = { day: tigerDay() }, agent = 'Mozilla/5.0 Safari/605.1.15') {
  return new NextRequest('https://www.tigertest.io/api/analytics/tiger-time', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': agent, ...(token && { Authorization: `Bearer ${token}` }) }, body: JSON.stringify(body),
  });
}

test('unsigned and invalid-token callers cannot create rank checks', async () => {
  calls.length = 0;
  assert.equal((await POST(request(null))).status, 401);
  assert.equal((await POST(request('invalid'))).status, 401);
  assert.equal(calls.length, 0);
});

test('internal accounts and bots do not contribute engagement', async () => {
  calls.length = 0;
  assert.equal((await POST(request('internal'))).status, 200);
  assert.equal((await POST(request('external', undefined, 'Googlebot/2.1'))).status, 200);
  assert.equal(calls.length, 0);
});

test('wrong-day and malformed checks cannot spill across midnight', async () => {
  calls.length = 0;
  for (const body of [null, {}, { day: '2000-01-01' }, { day: 1 }]) {
    assert.equal((await POST(request('external', body))).status, 400);
  }
  assert.equal(calls.length, 0);
});

test('an authenticated check uses the verified account and server day', async () => {
  calls.length = 0;
  const response = await POST(request('external', { day: tigerDay(), uid: 'someone-else', place: 1 }));
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [[db, tigerDay(), 'learner']]);
});
