require('tsx/cjs');
const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const { FieldPath } = require('firebase-admin/firestore');

const getAll = mock.fn();
const db = { collection: () => ({ doc: id => id }), getAll };
const id = require.resolve('../lib/firebase-admin.ts');
require.cache[id] = { id, filename: id, loaded: true, exports: { getAdminDb: () => db } };
const { examsWithMostMissed, examMostMissed } = require('../lib/server/mostMissed.ts');
const { loadDistribution } = require('../lib/server/dailyRank.ts');
const { RANK_DISTRIBUTION_TTL_MS } = require('../lib/dailyRank.ts');

test('topic builds share only successful availability reads and retry after failure', async t => {
  let now = 100;
  t.mock.method(Date, 'now', () => now);
  getAll.mock.mockImplementationOnce(async () => { throw new Error('offline'); });
  assert.deepEqual(await examsWithMostMissed(), []);
  getAll.mock.mockImplementation(async (ref, options) => {
    assert.equal(ref, 'examWrongQuestions');
    assert.deepEqual(options.fieldMask, ['available']);
    return [{ data: () => ({ available: ['one', null, 'two'] }) }];
  });
  const lists = await Promise.all(Array.from({ length: 100 }, () => examsWithMostMissed()));
  assert.equal(getAll.mock.callCount(), 2);
  lists[0].pop();
  assert.deepEqual(await examsWithMostMissed(), ['one', 'two']);
  now += 60_000;
  assert.deepEqual(await examsWithMostMissed(), ['one', 'two']);
  assert.equal(getAll.mock.callCount(), 3);
});

test('detail requests select one literal exam and retain the publication threshold', async () => {
  const stats = { questions: [{ questionId: 'q' }], users: 12 };
  getAll.mock.mockImplementation(async (_, { fieldMask }) => {
    assert.deepEqual(fieldMask, ['available', 'updatedAt', new FieldPath('exams', 'a.b')]);
    return [{ data: () => ({ available: ['a.b'], updatedAt: '2026-10-01T12:00:00Z', exams: { 'a.b': stats } }) }];
  });
  assert.deepEqual(await examMostMissed('a.b'), { ...stats, updatedAt: '2026-10-01' });
  getAll.mock.mockImplementation(async () => [{ data: () => ({ available: [], exams: { x: stats } }) }]);
  assert.equal(await examMostMissed('x'), null);
});

test('one shard query per concurrent group and day, with retries and unchanged expiry', async () => {
  const get = mock.fn(async () => ({ docs: [{ get: () => ({ 3: 2 }) }, { get: () => ({ 3: 1 }) }] }));
  const ranks = { collection: () => ({ doc: () => ({ collection: () => ({ get }) }) }) };
  const read = (day = '2026-10-01', at = 0) => loadDistribution(ranks, day, at);
  get.mock.mockImplementationOnce(async () => { throw new Error('offline'); });
  await assert.rejects(read(), /offline/);
  const results = await Promise.all([...Array.from({ length: 100 }, () => read()), read('2026-10-02')]);
  for (const h of results) assert.deepEqual(h, { 3: 3 });
  assert.equal(get.mock.callCount(), 3);
  await read(undefined, RANK_DISTRIBUTION_TTL_MS - 1);
  assert.equal(get.mock.callCount(), 3);
  await read(undefined, RANK_DISTRIBUTION_TTL_MS);
  assert.equal(get.mock.callCount(), 4);
});

test('community API keeps the question list, totals, date and empty state', async () => {
  const { GET } = require('../app/api/community-stats/route.ts');
  const request = exam => GET({ nextUrl: new URL('https://example.org/?exam=' + exam) });
  const questions = [{ questionId: 'abc', errorRate: 42 }];
  const updatedAt = '2026-10-01T12:00:00Z';
  getAll.mock.mockImplementation(async () => [{ data: () => ({ exams: { abc: { questions, users: 87 } }, updatedAt }) }]);
  assert.deepEqual(await (await request('abc')).json(), { questions, totalUsers: 87, updatedAt });
  assert.deepEqual(await (await request('missing')).json(), { questions: [], totalUsers: 0, updatedAt });
});

test('availability API still uses DMV when the nightly exam document is missing', async t => {
  const { GET } = require('../app/api/community-stats/exams/route.ts');
  const { COMMUNITY_MIN_QUESTIONS } = require('../lib/communityStats.ts');
  getAll.mock.mockImplementation(async () => [{ data: () => undefined }]);
  const get = mock.fn(async () => ({ data: () => ({ questions: Array(COMMUNITY_MIN_QUESTIONS) }) }));
  t.mock.method(db, 'collection', () => ({ doc: id => id === 'wrongQuestions' ? { get } : id }));
  assert.deepEqual(await (await GET()).json(), { available: ['dmv'] });
  getAll.mock.mockImplementation(async () => [{ data: () => ({ available: [] }) }]);
  assert.deepEqual(await (await GET()).json(), { available: [] });
  assert.equal(get.mock.callCount(), 1);
});
