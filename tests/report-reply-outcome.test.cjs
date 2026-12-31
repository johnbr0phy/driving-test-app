require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { replyOutcomeOf } = require('../lib/reportOutcome.ts');
const { REPORT_REPLY_COPY } = require('../lib/reportReplyCopy.ts');

// Every closed report maps to an outcome, and every language has copy for every
// outcome. No reply is sent without John's okay (Dec 30 2026).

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

// Every reply waits for John before the student is emailed (John, Dec 30 2026).
const { isHeldForOwner, replyApproved, replyDueOutcome } = require('../lib/reportOutcome.ts');

test('every closed report with an email waits for John, and none is due on its own', () => {
  const kept = { status: 'dismissed', replyOutcome: 'kept' };
  assert.equal(isHeldForOwner(kept), true);
  assert.equal(replyDueOutcome(kept), null);
  // Older kept reports read from their reason are held too.
  assert.equal(isHeldForOwner({ status: 'dismissed', closedReason: 'Not settled after 3 fix runs: no official source confirmed a change.' }), true);
  for (const outcome of ['fixed', 'right', 'removed']) {
    const r = { status: outcome === 'fixed' ? 'fixed' : 'dismissed', replyOutcome: outcome };
    assert.equal(isHeldForOwner({ ...r, email: 'a@example.com' }), true, outcome);
    assert.equal(replyDueOutcome({ ...r, email: 'a@example.com' }), null, outcome);
    // No address: there is no email to okay, so it needs nothing from him.
    assert.equal(isHeldForOwner(r), false, outcome);
    assert.equal(replyDueOutcome(r), null, outcome);
  }
  assert.equal(isHeldForOwner({ status: 'open' }), false);
  assert.equal(replyDueOutcome({ status: 'open' }), null);
  // Already emailed before the hold existed: nothing to hold.
  assert.equal(isHeldForOwner({ ...kept, emailedAt: '2026-12-12T14:20:00Z' }), false);
});

test("John's pick releases a held report with his reply, or closes it with none", () => {
  const kept = { status: 'dismissed', replyOutcome: 'kept' };
  const at = '2026-12-12T18:00:00Z';
  for (const pick of ['kept', 'right', 'fixed', 'removed']) {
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

test('a reply is approved only by a pick of exactly that reply', () => {
  const at = '2026-12-31T18:00:00Z';
  assert.equal(replyApproved({ replyOutcome: 'fixed' }, 'fixed'), false);
  assert.equal(replyApproved({ ownerDecision: 'fixed' }, 'fixed'), false);
  assert.equal(replyApproved({ ownerDecision: 'right', ownerDecidedAt: at }, 'fixed'), false);
  assert.equal(replyApproved({ ownerDecision: 'none', ownerDecidedAt: at }, 'fixed'), false);
  assert.equal(replyApproved({ ownerDecision: 'fixed', ownerDecidedAt: at }, 'fixed'), true);
});

// The daily reply run: no student email without John's pick, and he hears once.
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

test('the send itself refuses a reply John has not okayed', async () => {
  const sent = [];
  const { emailReporter } = load('../lib/server/reportReply.ts', {
    '@/lib/resend': { sendEmail: async (p) => { sent.push(p); return { ok: true }; } },
    '@/lib/server/classBanksAll': {},
    '@/lib/server/classQuestions': { classQuestionLookup: () => () => ({ question: 'Q?', options: [], answer: 'A', explanation: 'E' }) },
  });
  const doc = (data) => ({ id: 'r1', data: () => data, ref: { update: async () => {} } });
  const base = { status: 'fixed', replyOutcome: 'fixed', email: 'a@example.com', examId: 'dmv', questionId: 'U-001', lang: 'en' };
  assert.equal(await emailReporter(doc(base), 'fixed'), 'not_approved');
  assert.equal(await emailReporter(doc({ ...base, ownerDecision: 'none', ownerDecidedAt: 'x' }), 'fixed'), 'not_approved');
  assert.equal(sent.length, 0);
  assert.equal(await emailReporter(doc({ ...base, ownerDecision: 'fixed', ownerDecidedAt: 'x' }), 'fixed'), 'sent');
  assert.equal(sent.length, 1);
});

test('the reply run emails only what John okayed and flags the rest to him once', async () => {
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
  assert.deepEqual(replies.sort(), [['r-picked', 'right']]);
  assert.equal(body.held, 3);
  assert.equal(owner.length, 1);
  assert.match(owner[0].subject, /2 question reports need you/);
  assert.match(owner[0].html, /U-056/);
  assert.ok(!/U-057/.test(owner[0].html));
  assert.ok(!/b@example\.com/.test(owner[0].html));
  assert.ok(updates['r-kept'].ownerNotifiedAt);
});
