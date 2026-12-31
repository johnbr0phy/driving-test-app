// Held student reports go to John's review dashboard as questions, laid out as
// he asked (Dec 14 2026: "Question said this. Answer is this, student said
// "xxxxx". I've researched and found this out but I still don't know. Should we
// do this, this or this?"), and his answer there is acted on like a pick on the
// Ops tab. The dashboard is a Cloudflare Worker; its questions API is used as is.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { buildHeldReportCard } = require('../lib/heldReportCard.ts');
const { toDashQuestion, dashAnswerToDecision, DASH_LIMITS, DASH_SESSION } = require('../lib/reviewDashQuestion.ts');
const { syncHeldReportsToDash } = require('../lib/server/reviewDash.ts');

const report = { id: 'r1', examId: 'cdl', questionId: 'CDL-001', reason: 'wrong_answer', note: 'The handbook says 4 seconds', checked: '', hasEmail: true, lang: 'en', at: '2026-12-10T05:00:00Z' };
const question = { question: 'How many seconds of following distance?', options: ['2 seconds', '3 seconds', '4 seconds', '6 seconds'], answer: '3 seconds', explanation: 'Keep 3 seconds.' };
const finding = {
  verdict: 'wrong_key',
  reason: 'Two state handbooks give different distances.',
  modelAnswer: 'C',
  correctAnswer: ['C'],
  fix: 'Ask for the minimum distance at under 40 mph.',
  fixNotes: [{ at: '2026-12-08T05:00:00Z', status: 'unsettled', note: 'x', found: 'The FMCSA manual says one second per 10 feet.', unclear: 'Which state handbook the exam follows.' }],
};
const card = (over = {}) => buildHeldReportCard({ report, examName: 'CDL', question, finding, fixMerged: false, ...over });

test('the dashboard question reads in John\'s order and fits the dashboard\'s limits', () => {
  const { body, buttons } = toDashQuestion(card());
  assert.match(body.text, /^CDL, question CDL-001: a student says it's wrong\. What should we do\?$/);
  const c = body.context;
  const order = ['**Question said:**', '**Answer is:** 3 seconds', '**Student said:** The marked answer is wrong. "The handbook says 4 seconds"', "**I've researched and found:**", "**I still don't know:** Which state handbook", '**Should we do this, this or this?**'];
  let at = -1;
  for (const part of order) {
    const i = c.indexOf(part);
    assert.ok(i > at, `"${part}" in order`);
    at = i;
  }
  assert.match(c, /- B\) \*\*3 seconds\*\* \(marked right\)/);
  assert.match(c, /FMCSA manual/);
  assert.deepEqual(body.options, ['Change the answer to C) 4 seconds', 'The marked answer is right', 'Keep it as is', 'Reword the question']);
  assert.deepEqual(buttons['Change the answer to C) 4 seconds'], { decision: 'change', detail: 'Change the answer to C) 4 seconds' });
  assert.match(c, /type "close" to close it with no email/);
  assert.equal(body.free_text, true);
  assert.equal(body.session, DASH_SESSION);
  assert.ok(body.text.length <= DASH_LIMITS.text && c.length <= DASH_LIMITS.context);
  assert.ok(body.options.length >= 2 && body.options.length <= DASH_LIMITS.options);
  for (const o of body.options) assert.ok(o.length <= DASH_LIMITS.option);
  assert.ok(!/—/.test(JSON.stringify(body)), 'no em dashes');
});

test('a settled report only asks for the okay on its email', () => {
  const { body } = toDashQuestion(card({ report: { ...report, outcome: 'fixed' } }));
  assert.match(body.text, /okay the reply to the student who reported it\?$/);
  assert.deepEqual(body.options, ["Tell the student it's fixed", 'Close with no email']);
  assert.match(body.context, /\*\*What is left:\*\* Nothing\./);
});

test('a very long research trail drops its oldest notes first, and the choices stay whole', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ at: `2026-11-${String((i % 28) + 1).padStart(2, '0')}T05:00:00Z`, status: 'unsettled', note: 'x', found: `Run ${i}: ` + 'read the handbook again '.repeat(8) }));
  const { body } = toDashQuestion(card({ finding: { ...finding, fixNotes: many } }));
  assert.ok(body.context.length <= DASH_LIMITS.context);
  assert.match(body.context, /older notes left out to fit/);
  assert.match(body.context, /Run 39/);
  assert.match(body.context, /\*\*Should we do this, this or this\?\*\*/);
});

test('a question gone from the bank offers no change or reword, and a guest gets no email', () => {
  const { body } = toDashQuestion(card({ question: undefined, report: { ...report, hasEmail: false } }));
  assert.match(body.context, /no longer in the bank/);
  assert.deepEqual(body.options, ['The marked answer is right', 'Keep it as is', 'Close with no email']);
  assert.match(body.context, /left no email/);
});

test('an answer that could not be used is shown on top when it is asked again', () => {
  const { body } = toDashQuestion(card(), 'No fix to this question has merged yet');
  assert.match(body.context, /^\*\*Your last answer could not be used:\*\* No fix/);
});

test('John\'s answer becomes his call: a button, "close", "change: ...", or words to reword', () => {
  const { buttons } = toDashQuestion(card());
  assert.deepEqual(dashAnswerToDecision('Keep it as is', buttons, true), { decision: 'kept' });
  assert.deepEqual(dashAnswerToDecision('close', buttons, true), { decision: 'none' });
  assert.deepEqual(dashAnswerToDecision('change: B) 3 seconds', buttons, true), { decision: 'change', detail: 'Change the answer to B) 3 seconds' });
  assert.equal(dashAnswerToDecision('change:', buttons, true), null);
  assert.deepEqual(dashAnswerToDecision('Ask about trucks only', buttons, true), { decision: 'reword', detail: 'Ask about trucks only' });
  assert.equal(dashAnswerToDecision('Ask about trucks only', buttons, false), null);
});

// A tiny Firestore and dashboard, enough for one sync pass.
function fakes(reports, items) {
  const docs = new Map(Object.entries(reports));
  const ref = (id) => ({
    id,
    get: async () => ({ id, exists: docs.has(id), data: () => docs.get(id), ref: ref(id) }),
    update: async (u) => {
      const cur = { ...docs.get(id) };
      for (const [k, v] of Object.entries(u)) {
        if (v && typeof v === 'object' && v.constructor && /Delete/i.test(v.constructor.name)) delete cur[k];
        else cur[k] = v;
      }
      docs.set(id, cur);
    },
  });
  const db = {
    doc: (path) => ref(path.split('/')[1]),
    collection: () => ({
      where: (_f, _op, val) => ({
        limit: () => ({
          get: async () => ({ docs: [...docs.entries()].filter(([, d]) => d.dashQuestionId === val).map(([id, d]) => ({ id, data: () => d, ref: ref(id) })) }),
        }),
      }),
    }),
    getAll: async (...refs) => Promise.all(refs.map((r) => r.get())),
  };
  const calls = [];
  let n = 100;
  const client = {
    openItems: async () => items,
    add: async (body) => (calls.push(['add', body]), { id: `Q-${++n}` }),
    relayed: async (id) => void calls.push(['relayed', id]),
    close: async (id, reason) => void calls.push(['close', id, reason]),
  };
  return { db, client, calls, docs };
}

const held = { status: 'dismissed', replyOutcome: 'kept', questionId: 'CDL-001', examId: 'cdl', closedAt: '2026-12-10T05:00:00Z' };

test('one pass: posts new held reports, acts on answers, closes what was settled elsewhere', async () => {
  const c1 = card();
  const c2 = { ...card(), id: 'r2' };
  const c3 = { ...card(), id: 'r3' };
  const { db, client, calls, docs } = fakes(
    {
      r1: { ...held },
      r2: { ...held, dashQuestionId: 'Q-1', dashButtons: { 'Keep it as is': { decision: 'kept' } } },
      r3: { ...held, dashQuestionId: 'Q-2', dashButtons: {} },
      r4: { status: 'dismissed', replyOutcome: 'kept', ownerDecidedAt: '2026-12-13T00:00:00Z', dashQuestionId: 'Q-3' },
    },
    [
      { id: 'Q-1', session: DASH_SESSION, status: 'answered', answer: 'close', relayed_at: null },
      { id: 'Q-2', session: DASH_SESSION, status: 'answered', answer: 'maybe later', relayed_at: null },
      { id: 'Q-3', session: DASH_SESSION, status: 'open', answer: null, relayed_at: null },
      { id: 'Q-9', session: 'someone-else', status: 'answered', answer: 'x', relayed_at: null },
    ],
  );
  // r3 has no question in the bank, so typed words can't be a rewording.
  const r = await syncHeldReportsToDash(db, client, [c1, c2, { ...c3, question: null }]);
  assert.equal(docs.get('r2').ownerDecision, 'none', 'typed "close" closed r2 with no email');
  assert.equal(r.answered, 1);
  assert.equal(r.problems, 1);
  assert.match(docs.get('r3').dashProblem, /not one of the choices/);
  assert.ok(calls.some((c) => c[0] === 'close' && c[1] === 'Q-3'), 'r4 was settled on the Ops tab');
  assert.ok(!calls.some((c) => c[1] === 'Q-9'), 'other agents\' questions are left alone');
  const added = calls.filter((c) => c[0] === 'add').map((c) => c[1]);
  assert.equal(added.length, 2, 'r1 is new and r3 is asked again');
  assert.match(added[1].context, /^\*\*Your last answer could not be used:\*\*/);
  assert.equal(docs.get('r1').dashQuestionId, 'Q-101');
  assert.ok(docs.get('r1').dashButtons['Keep it as is']);
  assert.deepEqual(calls.filter((c) => c[0] === 'relayed').map((c) => c[1]).sort(), ['Q-1', 'Q-2']);
});

test('a dry run changes nothing', async () => {
  const { db, client, calls } = fakes({ r1: { ...held } }, [{ id: 'Q-1', session: DASH_SESSION, status: 'answered', answer: 'close', relayed_at: null }]);
  const r = await syncHeldReportsToDash(db, client, [card()], { dry: true });
  assert.equal(calls.length, 0);
  assert.equal(r.waiting, 1);
});

test('wiring: hourly cron, off without the service token, held email points at the dashboard', () => {
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert.ok(vercel.crons.some((c) => c.path === '/api/cron/review-dash' && c.schedule === '35 * * * *'));
  const route = readFileSync('app/api/cron/review-dash/route.ts', 'utf8');
  assert.match(route, /verifyCronSecret\(req\)/);
  assert.match(route, /if \(!dashConfigured\(\)\) return/);
  const lib = readFileSync('lib/server/reviewDash.ts', 'utf8');
  assert.match(lib, /"CF-Access-Client-Id"/);
  assert.match(lib, /REVIEW_DASH_CLIENT_SECRET/);
  const { heldReportsEmail } = require('../lib/ownerWatch.ts');
  const items = [{ examId: 'cdl', questionId: 'CDL-001', reason: 'Wrong', note: '', hasEmail: true }];
  assert.match(heldReportsEmail(items, 'https://www.tigertest.io', 'https://dash.example/').html, /href="https:\/\/dash\.example\/">your review dashboard/);
  assert.match(heldReportsEmail(items, 'https://www.tigertest.io').html, /Questions tab in \/admin/);
});
