require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');

// Exercise the real routes and class-role checks against isolated class docs.
const memberId = 'a'.repeat(32);
const classes = {
  K7QF2: { teacherUid: 'teacher', examId: 'techplus', coTeacherUids: ['second'] },
  B2C3D: { teacherUid: 'teacher', examId: 'techplus' },
  A2B3C: { teacherUid: 'teacher', examId: 'sat' },
};
const db = {
  collection: () => ({ doc: code => ({
    code,
    get: async () => ({ exists: !!classes[code], data: () => classes[code] }),
    collection: () => ({ doc: id => ({ get: async () => ({ exists: id === memberId }) }) }),
  }) }),
  batch: () => ({
    update: (ref, update) => Object.assign(classes[ref.code], update),
    commit: async () => {},
  }),
};
const path = require.resolve('../lib/firebase-admin.ts');
require.cache[path] = { loaded: true, exports: {
  getAdminDb: () => db,
  getAdminAuth: () => ({ verifyIdToken: async uid => ({ uid }) }),
} };
const { PATCH } = require('../app/api/classes/[code]/route.ts');
const { POST } = require('../app/api/classes/[code]/study/route.ts');
function patch(uid, guidedSpanish, code = 'K7QF2') {
  return PATCH(new Request('https://example.org', {
    method: 'PATCH', headers: { authorization: 'Bearer ' + uid }, body: JSON.stringify({ guidedSpanish }),
  }), { params: Promise.resolve({ code }) });
}
async function study(code, examId = 'techplus', id = memberId) {
  const res = await POST(new Request('https://example.org', {
    method: 'POST', body: JSON.stringify({ examId, memberId: id }),
  }), { params: Promise.resolve({ code }) });
  return (await res.json()).guidedSpanish;
}

test('guided Spanish is opt-in and follows the current teacher setting for the joined exam', async () => {
  assert.equal(await study('K7QF2'), false);
  assert.equal((await patch('student', true)).status, 403);
  assert.equal((await patch('teacher', 'true')).status, 400);
  assert.equal((await patch('teacher', true, 'A2B3C')).status, 400);
  assert.equal((await patch('teacher', true)).status, 200);
  assert.equal(await study('K7QF2'), true);
  assert.equal(await study('K7QF2', 'netplus'), false);
  assert.equal(await study('K7QF2', 'techplus', 'b'.repeat(32)), false);
  assert.equal(await study('K7QF2', 'techplus', 'invalid'), false);
  assert.equal(await study('B2C3D'), false);
  assert.equal(await study('C3D4E'), false);
  assert.equal((await patch('second', false)).status, 200);
  assert.equal(await study('K7QF2'), false);
});
