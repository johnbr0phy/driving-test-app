require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { closeReviewedReports } = require('../lib/server/reportClose.ts');
const { isHeldForOwner, replyDueOutcome } = require('../lib/reportOutcome.ts');

const cutoff = '2026-12-14T08:00:00.000Z';
function reports() {
  const first = { status: 'open', createdAt: '2026-12-13T08:00:00.000Z' };
  const others = [
    { ...first, createdAt: cutoff },
    { ...first, createdAt: '2026-12-15T08:00:00.000Z' },
    { ...first, ownerAsk: { kind: 'reword' } },
    { ...first, status: 'fixed' },
  ];
  const docs = [first, ...others].map(ref => ({ ref, data: () => ref }));
  const db = {
    collection(name) {
      assert.equal(name, 'questionReports');
      return { where(...args) {
        assert.deepEqual(args, ['questionId', '==', 'sample']);
        return { get: async () => ({ docs }) };
      } };
    },
    batch: () => ({ update: Object.assign, commit: async () => {} }),
  };
  return { db, first, others };
}

test('uncertain findings wait for an owner decision without claiming the answer is right', async () => {
  for (const verdict of ['wrong_key', 'ambiguous', 'unclear', 'outdated', 'typo']) {
    const { db, first, others } = reports();
    const before = structuredClone(others);
    const review = { verdict, confidence: 'low', reason: verdict === 'typo' ? '' : 'Source unclear.' };
    assert.equal(await closeReviewedReports(db, 'sample', review, cutoff), 1);
    assert.equal(first.replyOutcome, 'kept');
    assert.equal(first.status, 'dismissed');
    assert.equal(isHeldForOwner(first), true);
    assert.equal(replyDueOutcome(first), null);
    assert.equal(replyDueOutcome({ ...first, ownerDecision: 'right', ownerDecidedAt: cutoff }), 'right');
    assert.equal(replyDueOutcome({ ...first, ownerDecision: 'none', ownerDecidedAt: cutoff }), null);
    assert.doesNotMatch(first.closedReason, /key is right/);
    if (review.reason) assert.equal(first.closedReason, review.reason);
    assert.equal(await closeReviewedReports(db, 'sample', review, cutoff), 0);
    assert.deepEqual(others, before);
  }
});

test('confirmed issues stay open until resolved and explicit ok closes it with a reply only John can release', async () => {
  const { db, first, others } = reports();
  const before = structuredClone(others);
  for (const confidence of ['medium', 'high']) {
    assert.equal(await closeReviewedReports(db, 'sample', { verdict: 'wrong_key', confidence, reason: 'Check it' }, cutoff), 0);
    assert.equal(first.status, 'open');
    assert.equal(replyDueOutcome(first), null);
  }
  assert.equal(await closeReviewedReports(db, 'sample', { verdict: 'ok', confidence: 'high', reason: 'Confirmed' }, cutoff), 1);
  assert.equal(replyDueOutcome(first), null);
  assert.equal(replyDueOutcome({ ...first, ownerDecision: 'right', ownerDecidedAt: cutoff }), 'right');
  assert.deepEqual(others, before);
});
