require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const T = require('../lib/tigerTimeEngagement.ts');
const R = require('../lib/server/dailyRank.ts');
const t0 = Date.parse('2026-11-29T12:00:00Z');

test('check, practice, check measures a sequence and first place once per learner-day', () => {
  const first = T.tigerCheck(undefined, 3, t0);
  assert.deepEqual(first.delta, { checks: 1, checkers: 1, nearTop: 1 });
  const practice = T.tigerAnswers(first.state, 4, 3, t0 + 10_000);
  assert.deepEqual(practice.delta, { answers: 4, correct: 3, resumed: 1, nearTopResumed: 1 });
  const second = T.tigerCheck(practice.state, 1, t0 + 60_000);
  assert.deepEqual(second.delta, { checks: 1, repeatCheckers: 1, loops: 1, loopCheckers: 1, reachedFirst: 1 });
  const more = T.tigerAnswers(second.state, 2, 2, t0 + 70_000);
  assert.deepEqual(more.delta, { answers: 2, correct: 2 });
  const third = T.tigerCheck(more.state, 1, t0 + 120_000);
  assert.deepEqual(third.delta, { checks: 1, loops: 1 });
  assert.equal(third.state.answersSinceCheck, 0);
});

test('checking alone never counts as resumed practice or a sequence', () => {
  const first = T.tigerCheck(undefined, 20, t0);
  const second = T.tigerCheck(first.state, 19, t0 + 60_000);
  assert.deepEqual(second.delta, { checks: 1, repeatCheckers: 1 });
  assert.equal(T.tigerAnswers(undefined, 1, 1, t0), null);
  assert.equal(T.tigerAnswers(first.state, 0, 0, t0 + 1), null);
});

test('duplicate mounts and rapid checks cannot inflate counts; cap daily checks', () => {
  const first = T.tigerCheck(undefined, 4, t0);
  assert.equal(T.tigerCheck(first.state, 4, t0), null);
  assert.equal(T.tigerCheck(first.state, 4, t0 + 29_999), null);
  assert.ok(T.tigerCheck(first.state, 4, t0 + 30_000));
  assert.equal(T.tigerCheck({ ...first.state, checks: 200 }, 4, t0 + 60_000), null);
  for (const n of [0, -1, 1.5, NaN]) assert.equal(T.tigerCheck(undefined, n, t0), null);
});

test('wrong answers show practice, but do not imply earning first place', () => {
  const first = T.tigerCheck(undefined, 2, t0);
  const practice = T.tigerAnswers(first.state, 3, 0, t0 + 1000);
  const check = T.tigerCheck(practice.state, 1, t0 + 60_000);
  assert.equal(practice.delta.resumed, 1);
  assert.equal(check.delta.loops, 1);
  assert.equal(check.delta.reachedFirst, undefined);
});

test('30-minute windows expire, including checks after earlier practice', () => {
  const first = T.tigerCheck(undefined, 10, t0);
  assert.equal(T.tigerAnswers(first.state, 1, 1, t0 - 1), null);
  assert.equal(T.tigerAnswers(first.state, 1, 1, t0 + T.TIGER_ENGAGEMENT_WINDOW_MS + 1), null);
  const last = T.tigerAnswers(first.state, 1, 1, t0 + T.TIGER_ENGAGEMENT_WINDOW_MS);
  assert.equal(last.delta.resumed, 1);
  const late = T.tigerCheck(last.state, 1, t0 + T.TIGER_ENGAGEMENT_WINDOW_MS + 1);
  assert.equal(late.delta.loops, undefined);
  assert.equal(late.delta.reachedFirst, undefined);
  assert.equal(late.state.answersSinceCheck, 0);
});

test('near-top practice is attributed to the immediately preceding check', () => {
  const top = T.tigerCheck(undefined, 10, t0);
  const lower = T.tigerCheck(top.state, 11, t0 + 60_000);
  const practice = T.tigerAnswers(lower.state, 1, 1, t0 + 61_000);
  assert.equal(practice.delta.nearTopResumed, undefined);
  const near = T.tigerCheck(practice.state, 2, t0 + 120_000);
  assert.equal(near.delta.nearTop, undefined, 'already counted this learner-day');
  assert.equal(T.tigerAnswers(near.state, 1, 1, t0 + 121_000).delta.nearTopResumed, 1);
});

// In-memory Firestore transaction harness. All counts and people here are fictional.
function fakeDb() {
  const data = new Map();
  const clone = v => structuredClone(v);
  function ref(path) {
    return { path, id: path.split('/').pop(), collection: name => collection(`${path}/${name}`), get: async () => snap(path) };
  }
  function snap(path) {
    return { exists: data.has(path), ref: ref(path), get: key => data.get(path)?.[key], data: () => data.has(path) ? clone(data.get(path)) : undefined };
  }
  function collection(path) {
    return { doc: id => ref(`${path}/${id}`), get: async () => ({ docs: [...data.keys()].filter(p => p.startsWith(path + '/') && p.slice(path.length + 1).indexOf('/') < 0).map(snap) }) };
  }
  function merge(before, value) {
    const out = { ...before };
    for (const [key, v] of Object.entries(value)) {
      if (v?.constructor?.name === 'NumericIncrementTransform') out[key] = (out[key] || 0) + v.operand;
      else if (v && v.constructor === Object) out[key] = merge(out[key] || {}, v);
      else out[key] = v;
    }
    return out;
  }
  return {
    data, doc: ref, collection,
    runTransaction: async fn => {
      const writes = [];
      const result = await fn({
        get: async r => { assert.equal(writes.length, 0, 'Firestore reads precede writes'); return snap(r.path); },
        set: (r, v, options) => writes.push(() => data.set(r.path, merge(options?.merge ? data.get(r.path) : {}, v))),
        update: (r, v) => writes.push(() => { assert.ok(data.has(r.path)); data.set(r.path, merge(data.get(r.path), v)); }),
      });
      for (const write of writes) write();
      return result;
    },
  };
}
const right = key => ({ key, ok: true });

test('server first attempts are idempotent and analytics survives subsequent writes', async () => {
  const db = fakeDb(), day = '2026-11-20', id = 'u_sample';
  await R.recordRankAnswers(db, day, id, [right('before')], new Date(t0));
  await R.recordTigerCheck(db, day, 'sample', new Date(t0 + 1000));
  await R.recordTigerCheck(db, day, 'sample', new Date(t0 + 1001));
  const batch = [right('new'), { key: 'wrong', ok: false }, right('new')];
  await R.recordRankAnswers(db, day, id, batch, new Date(t0 + 2000), true);
  await R.recordRankAnswers(db, day, id, batch, new Date(t0 + 3000), true);
  await R.recordRankAnswers(db, day, id, [right('wrong')], new Date(t0 + 4000), true);
  await R.recordTigerCheck(db, day, 'sample', new Date(t0 + 61_000));
  const totals = db.data.get(`${T.TIGER_ENGAGEMENT_DAYS}/${day}`);
  assert.equal(totals.checkers, 1);
  assert.equal(totals.checks, 2);
  assert.equal(totals.answers, 2);
  assert.equal(totals.correct, 1);
  assert.equal(totals.resumed, 1);
  assert.equal(totals.loops, 1);
  assert.equal(db.data.get(`dailyRank/${day}/people/${id}`).engagement.checks, 2);
});

test('unmeasured practice and guest progress merges do not inflate engagement', async () => {
  const db = fakeDb(), day = '2026-11-21';
  await R.recordRankAnswers(db, day, 'u_sample', [right('before')], new Date(t0));
  await R.recordTigerCheck(db, day, 'sample', new Date(t0 + 1000));
  await R.recordRankAnswers(db, day, 'u_sample', [right('opted-out')], new Date(t0 + 2000), false);
  await R.recordRankAnswers(db, day, 'b_sample', [right('guest')], new Date(t0 + 3000), true);
  await R.mergeGuestDay(db, day, 'b_sample', 'u_sample', new Date(t0 + 4000));
  await R.recordTigerCheck(db, day, 'sample', new Date(t0 + 61_000));
  const totals = db.data.get(`${T.TIGER_ENGAGEMENT_DAYS}/${day}`);
  assert.equal(totals.checkers, 1);
  assert.equal(totals.checks, 2);
  assert.equal(totals.answers, undefined);
  assert.equal(totals.loops, undefined);
  assert.equal(db.data.get(`dailyRank/${day}/people/u_sample`).engagement.checks, 2);
});

test('different learners count separately; new day never inherits the previous sequence', async () => {
  const db = fakeDb(), day = '2026-11-22';
  for (const uid of ['one', 'two']) {
    await R.recordRankAnswers(db, day, `u_${uid}`, [right('before')], new Date(t0));
    await R.recordTigerCheck(db, day, uid, new Date(t0 + 1000));
  }
  assert.equal(db.data.get(`${T.TIGER_ENGAGEMENT_DAYS}/${day}`).checkers, 2);
  await R.recordRankAnswers(db, '2026-11-23', 'u_one', [right('new-day')], new Date(t0 + 2000), true);
  assert.equal(db.data.has(`${T.TIGER_ENGAGEMENT_DAYS}/2026-11-23`), false);
});

test('checks without a correct rank do not create empty aggregate days', async () => {
  const db = fakeDb();
  await R.recordTigerCheck(db, '2026-11-24', 'missing', new Date(t0));
  await R.recordRankAnswers(db, '2026-11-24', 'u_wrong', [{ key: 'wrong', ok: false }], new Date(t0));
  await R.recordTigerCheck(db, '2026-11-24', 'wrong', new Date(t0 + 1000));
  assert.equal(db.data.has(`${T.TIGER_ENGAGEMENT_DAYS}/2026-11-24`), false);
});
