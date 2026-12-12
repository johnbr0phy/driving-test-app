// The payment watch (lib/paymentWatch.ts, /api/cron/payment-watch): John hears
// when payments stop, a paid checkout has not unlocked, or Stripe cannot
// deliver to the webhook; once per problem, again a day later, never when all
// is well.
require('tsx/cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test, beforeEach } = require('node:test');
const Module = require('node:module');
const { NextRequest } = require('next/server');

const MIN = 60_000;
const NOW = Date.parse('2026-12-10T12:50:00Z');
let sessions, events, fulfilled, docs, sends, sendOk;
const iter = (rows) => ({ async *[Symbol.asyncIterator]() { for (const r of rows) yield r; } });
const stripe = {
  checkout: { sessions: { list: (params) => { assert.equal(params.created.gte, Math.floor((NOW - 24 * 60 * MIN) / 1000)); return iter(sessions); } } },
  events: { list: (params) => { assert.equal(params.delivery_success, false); return iter(events); } },
};
const db = {
  collection: (name) => ({ doc: (id) => ({ name, id }) }),
  getAll: async (...refs) => refs.map((r) => ({ id: r.id, exists: fulfilled.has(r.id) })),
  doc: (p) => ({ get: async () => ({ data: () => docs[p] }), set: async (data, opts) => { docs[p] = opts?.merge ? { ...docs[p], ...data } : data; } }),
};
const oldLoad = Module._load;
let GET, watch, owner;
try {
  Module._load = function (request, parent, main) {
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db };
    if (request === '@/lib/stripe') return { getStripe: () => stripe };
    if (request === '@/lib/resend') return { sendEmail: async (p) => { sends.push(p); return sendOk ? { ok: true } : { ok: false, error: 'down' }; } };
    return oldLoad.call(this, request, parent, main);
  };
  GET = require('../app/api/cron/payment-watch/route.ts').GET;
  watch = require('../lib/paymentWatch.ts');
  owner = require('../lib/server/ownerWatch.ts');
} finally {
  Module._load = oldLoad;
}

const session = (id, minutesAgo, over = {}) => ({ id, created: Math.floor((NOW - minutesAgo * MIN) / 1000), payment_status: 'paid', metadata: {}, ...over });
const run = async (query = '') => {
  const res = await GET(new NextRequest(`https://www.tigertest.io/api/cron/payment-watch${query}`, { headers: { authorization: 'Bearer cron' } }));
  return { status: res.status, body: await res.json() };
};

beforeEach(() => {
  process.env.CRON_SECRET = 'cron';
  delete process.env.OWNER_ALERT_EMAIL;
  Date.now = () => NOW;
  sessions = [session('cs_a', 120), session('cs_b', 60)];
  events = [];
  fulfilled = new Set(['cs_a', 'cs_b']);
  docs = {};
  sends = [];
  sendOk = true;
});

test('all well: no email, heartbeat left for the watchdog', async () => {
  const r = await run();
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.problems, []);
  assert.equal(sends.length, 0);
  assert.equal(docs['globalStats/paymentWatch'].updatedAt, new Date(NOW).toISOString());
});

test('a paid checkout with no fulfillment after 30 minutes is a problem; a newer one, a gift or an unpaid one is not', async () => {
  sessions.push(session('cs_new', 10), session('cs_gift', 90, { metadata: { gift: '1' } }), session('cs_open', 90, { payment_status: 'unpaid' }), session('cs_locked', 45));
  const problems = watch.paymentProblems({ now: NOW, checkouts: sessions.map((s) => ({ id: s.id, createdAt: s.created * 1000, paid: s.payment_status === 'paid', gift: s.metadata.gift === '1', fulfilled: fulfilled.has(s.id) })), failing: [] });
  assert.deepEqual(problems.map((p) => p.id), ['not-unlocked']);
  assert.match(problems[0].detail, /cs_locked/);
  assert.doesNotMatch(problems[0].detail, /cs_new|cs_gift|cs_open/);
});

test('webhook deliveries still failing after 15 minutes are a problem, a fresh one is not', () => {
  const base = { now: NOW, checkouts: [{ id: 'cs_a', createdAt: NOW - 60 * MIN, paid: true, gift: false, fulfilled: true }] };
  assert.deepEqual(watch.paymentProblems({ ...base, failing: [{ id: 'evt_1', type: 'checkout.session.completed', createdAt: NOW - 5 * MIN }] }), []);
  const p = watch.paymentProblems({ ...base, failing: [{ id: 'evt_1', type: 'checkout.session.completed', createdAt: NOW - 20 * MIN }] });
  assert.deepEqual(p.map((x) => x.id), ['webhook-failing']);
  assert.match(p[0].detail, /evt_1/);
});

test('a day with no paid checkout emails once, then again a day later, and resets once payments return', async () => {
  sessions = [session('cs_open', 90, { payment_status: 'unpaid' })];
  let r = await run();
  assert.deepEqual(r.body.problems, ['no-payments']);
  assert.equal(sends.length, 1);
  assert.match(sends[0].subject, /No Premium payments in the last 24 hours/);
  assert.equal(sends[0].kind, 'transactional');
  await run();
  assert.equal(sends.length, 1, 'same problem an hour later: no second email');
  docs['analytics/paymentWatch'].alertedAt = new Date(NOW - 25 * 60 * MIN).toISOString();
  await run();
  assert.equal(sends.length, 2, 'still broken a day later: email again');
  sessions = [session('cs_a', 60)];
  await run();
  assert.deepEqual(docs['analytics/paymentWatch'].alertedIds, []);
});

test('a new problem emails at once even while an old one is quiet', async () => {
  sessions = [];
  await run();
  events = [{ id: 'evt_9', type: 'charge.refunded', created: Math.floor((NOW - 30 * MIN) / 1000) }];
  await run();
  assert.equal(sends.length, 2);
  assert.match(sends[1].html, /evt_9/);
});

test('alerts go to OWNER_ALERT_EMAIL when set; a failed send is tried again next hour', async () => {
  process.env.OWNER_ALERT_EMAIL = 'owner@example.com';
  sessions = [];
  sendOk = false;
  await run();
  assert.equal(sends[0].to, 'owner@example.com');
  sendOk = true;
  await run();
  assert.equal(sends.length, 2);
});

test('dry run reports without emailing or saving', async () => {
  sessions = [];
  const r = await run('?dry=1');
  assert.equal(r.body.wouldAlert, true);
  assert.equal(sends.length, 0);
  assert.deepEqual(docs, {});
});

test('scheduled hourly, and the daily watchdog reads its heartbeat', async () => {
  assert.ok(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).crons.some((c) => c.path === '/api/cron/payment-watch'));
  const jobs = await owner.readJobHeartbeats({
    doc: (p) => ({ get: async () => ({ data: () => (p === 'globalStats/paymentWatch' ? { updatedAt: '2026-12-10T12:00:00Z' } : undefined) }) }),
    collection: () => ({ orderBy: () => ({ limit: () => ({ get: async () => ({ docs: [] }) }) }) }),
  });
  const job = jobs.find((j) => j.id === 'payment-watch');
  assert.equal(job.lastAt, '2026-12-10T12:00:00Z');
  assert.equal(job.maxAgeHours, 6);
});
