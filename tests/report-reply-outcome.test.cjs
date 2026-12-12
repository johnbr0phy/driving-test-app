require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { replyOutcomeOf } = require('../lib/reportOutcome.ts');
const { REPORT_REPLY_COPY } = require('../lib/reportReplyCopy.ts');

// Every closed report gets a reply (John, Dec 8 2026), so every closed report
// maps to an outcome, and every language has copy for every outcome.

test('closed reports always map to a reply outcome', () => {
  assert.equal(replyOutcomeOf({ status: 'open' }), null);
  assert.equal(replyOutcomeOf({ status: 'fixed', replyOutcome: 'fixed' }), 'fixed');
  assert.equal(replyOutcomeOf({ status: 'dismissed', replyOutcome: 'right' }), 'right');
  assert.equal(replyOutcomeOf({ status: 'dismissed', replyOutcome: 'kept' }), 'kept');
  // Closed before "kept" and "removed" existed: read from the reason.
  assert.equal(replyOutcomeOf({ status: 'dismissed', closedReason: 'The question is no longer in the bank.' }), 'removed');
  assert.equal(replyOutcomeOf({ status: 'dismissed', closedReason: 'Not settled after 3 fix runs: no official source confirmed a change.' }), 'kept');
});

test('every reply language has copy for every outcome', () => {
  const keys = ['subjectFixed', 'subjectRight', 'subjectKept', 'subjectRemoved', 'introKept', 'introRemoved', 'headKept', 'headRemoved', 'preKept', 'preRemoved'];
  for (const [lang, copy] of Object.entries(REPORT_REPLY_COPY)) {
    for (const k of keys) assert.ok(copy[k] && copy[k].length > 3, `${lang}.${k}`);
    assert.ok(!/—/.test(JSON.stringify(copy)), `${lang} has an em dash`);
  }
});

// "Not confirmed" reports wait for John before the student is emailed (John, Dec 12 2026).
const { isHeldForOwner, replyDueOutcome } = require('../lib/reportOutcome.ts');

test('a kept report is held for John, other outcomes are sent as before', () => {
  const kept = { status: 'dismissed', replyOutcome: 'kept' };
  assert.equal(isHeldForOwner(kept), true);
  assert.equal(replyDueOutcome(kept), null);
  // Older kept reports read from their reason are held too.
  assert.equal(isHeldForOwner({ status: 'dismissed', closedReason: 'Not settled after 3 fix runs: no official source confirmed a change.' }), true);
  for (const outcome of ['fixed', 'right', 'removed']) {
    const r = { status: outcome === 'fixed' ? 'fixed' : 'dismissed', replyOutcome: outcome };
    assert.equal(isHeldForOwner(r), false, outcome);
    assert.equal(replyDueOutcome(r), outcome, outcome);
  }
  assert.equal(isHeldForOwner({ status: 'open' }), false);
  assert.equal(replyDueOutcome({ status: 'open' }), null);
  // Already emailed before the hold existed: nothing to hold.
  assert.equal(isHeldForOwner({ ...kept, emailedAt: '2026-12-12T14:20:00Z' }), false);
});

test("John's pick releases a held report with his reply, or closes it with none", () => {
  const kept = { status: 'dismissed', replyOutcome: 'kept' };
  const at = '2026-12-12T18:00:00Z';
  for (const pick of ['kept', 'right', 'fixed']) {
    const r = { ...kept, ownerDecision: pick, ownerDecidedAt: at };
    assert.equal(isHeldForOwner(r), false, pick);
    assert.equal(replyDueOutcome(r), pick, pick);
    assert.equal(replyOutcomeOf(r), pick, pick);
  }
  const closed = { ...kept, ownerDecision: 'none', ownerDecidedAt: at };
  assert.equal(isHeldForOwner(closed), false);
  assert.equal(replyDueOutcome(closed), null);
  assert.equal(replyOutcomeOf(closed), 'kept');
});

// The daily reply run: a held report gets no student email, John hears once.
const Module = require('node:module');
function load(path, mocks) {
  const oldLoad = Module._load;
  Module._load = function (request, parent, main) {
    if (request in mocks) return mocks[request];
    return oldLoad.call(this, request, parent, main);
  };
  try {
    delete require.cache[require.resolve(path)];
    return require(path);
  } finally {
    Module._load = oldLoad;
  }
}

test('the reply run holds Not confirmed reports and flags them to John once', async () => {
  const { NextRequest } = require('next/server');
  const closedAt = new Date().toISOString();
  const updates = {};
  const doc = (id, data) => ({ id, data: () => data, ref: { update: async (u) => { updates[id] = { ...(updates[id] ?? {}), ...u }; } } });
  const docs = [
    doc('r-fixed', { status: 'fixed', replyOutcome: 'fixed', email: 'a@example.com', closedAt, examId: 'dmv', questionId: 'U-001', reason: 'wrong_answer' }),
    doc('r-kept', { status: 'dismissed', replyOutcome: 'kept', email: 'b@example.com', closedAt, examId: 'dmv', questionId: 'U-056', reason: 'two_answers' }),
    doc('r-kept-told', { status: 'dismissed', replyOutcome: 'kept', email: 'c@example.com', closedAt, ownerNotifiedAt: closedAt, examId: 'dmv', questionId: 'U-057', reason: 'unclear' }),
    doc('r-picked', { status: 'dismissed', replyOutcome: 'kept', email: 'd@example.com', closedAt, ownerDecision: 'right', ownerDecidedAt: closedAt, examId: 'dmv', questionId: 'U-058', reason: 'unclear' }),
    doc('r-closed', { status: 'dismissed', replyOutcome: 'kept', email: 'e@example.com', closedAt, ownerDecision: 'none', ownerDecidedAt: closedAt, examId: 'dmv', questionId: 'U-059', reason: 'unclear' }),
  ];
  const replies = [];
  const owner = [];
  const { GET } = load('../app/api/cron/report-replies/route.ts', {
    '@/lib/firebase-admin': { getAdminDb: () => ({ collection: () => ({ where: () => ({ get: async () => ({ docs }) }) }) }) },
    '@/lib/server/reportReply': { emailReporter: async (d, outcome) => { replies.push([d.id, outcome]); return 'sent'; } },
    '@/lib/resend': { sendEmail: async (p) => { owner.push(p); return { ok: true }; } },
  });
  process.env.CRON_SECRET = 'cron';
  const res = await GET(new NextRequest('https://www.tigertest.io/api/cron/report-replies', { headers: { authorization: 'Bearer cron' } }));
  const body = await res.json();
  assert.deepEqual(replies.sort(), [['r-fixed', 'fixed'], ['r-picked', 'right']]);
  assert.equal(body.held, 2);
  assert.equal(owner.length, 1);
  assert.match(owner[0].subject, /1 question report needs you/);
  assert.match(owner[0].html, /U-056/);
  assert.ok(!/U-057/.test(owner[0].html));
  assert.ok(!/b@example\.com/.test(owner[0].html));
  assert.ok(updates['r-kept'].ownerNotifiedAt);
});
