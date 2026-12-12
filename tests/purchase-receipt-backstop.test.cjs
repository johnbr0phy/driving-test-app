// The purchase receipt goes after the webhook's response; the hourly backstop
// resends any that did not go out, and never one that did.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const Module = require('node:module');

const NOW = Date.parse('2026-12-10T12:00:00Z');
const ago = minutes => new Date(NOW - minutes * 60_000).toISOString();
let checkouts = [], users = {}, sessions = {}, sends = [], outcome = 'sent', retrieved = [];
const docRef = (name, id) => ({
  get: async () => ({ exists: name === 'users' ? !!users[id] : false, data: () => (name === 'users' ? users[id] : undefined) }),
  set: async (data, opts) => {
    if (name !== 'users') return;
    const union = data.emailsSent?.arrayUnion;
    const next = union ? { ...data, emailsSent: [...new Set([...(users[id]?.emailsSent ?? []), ...union])] } : data;
    users[id] = opts?.merge ? { ...users[id], ...next } : next;
  },
});
const db = { collection: name => ({
  doc: id => docRef(name, id),
  where: (field, op, value) => ({ get: async () => {
    assert.equal(name, 'fulfilledCheckouts'); assert.equal(field, 'fulfilledAt'); assert.equal(op, '>=');
    return { docs: checkouts.filter(c => c.fulfilledAt >= value).map(c => ({ id: c.id, data: () => c })) };
  } }),
}) };
const oldLoad = Module._load;
let receipt, deadline;
try {
  Module._load = function(request, parent, main) {
    if (request === 'firebase-admin/firestore') return { FieldValue: { arrayUnion: (...arrayUnion) => ({ arrayUnion }) } };
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db, getAdminAuth: () => ({ getUser: async () => ({ email: 'buyer@example.com' }) }) };
    if (request === '@/lib/stripe') return { getStripe: () => ({ checkout: { sessions: { retrieve: async id => { retrieved.push(id); return sessions[id]; } } } }) };
    if (request === '@/lib/server/durableEmail') return { sendDurableEmail: async opts => { sends.push(opts); if (outcome === 'sent') users[opts.uid] = { ...users[opts.uid], emailsSent: [...(users[opts.uid]?.emailsSent ?? []), opts.emailKey] }; return outcome; } };
    if (request === '@/lib/server/guestCheckout') return { isGuestSession: s => s.metadata?.guest === '1', resolveGuestBuyer: async () => ({ uid: 'g1', email: 'buyer@example.com', createdForGuest: true }), guestSignInLink: async () => 'https://example.test/link' };
    if (request === '@/lib/email-templates') return { purchaseWelcomeHtml: () => 'Receipt' };
    return oldLoad.call(this, request, parent, main);
  };
  receipt = require('../lib/server/purchaseReceipt.ts');
  deadline = require('../lib/server/afterResponse.ts');
} finally { Module._load = oldLoad; }

function reset() {
  sends = []; retrieved = []; outcome = 'sent';
  checkouts = [
    { id: 'cs_unsent', userId: 'u1', fulfilledAt: ago(60) },
    { id: 'cs_sent', userId: 'u2', fulfilledAt: ago(60) },
    { id: 'cs_fresh', userId: 'u3', fulfilledAt: ago(5) },
    { id: 'cs_old', userId: 'u4', fulfilledAt: ago(23 * 60) },
    { id: 'cs_dup', userId: 'u5', fulfilledAt: ago(60), duplicatePurchase: true },
    { id: 'cs_legacy', userId: 'u6', fulfilledAt: ago(60), legacyProcessed: true },
  ];
  users = { u1: {}, u2: { emailsSent: [receipt.receiptEmailKey('cs_sent')] }, u3: {}, u4: {}, u5: {}, u6: {} };
  sessions = Object.fromEntries(checkouts.map(c => [c.id, { id: c.id, payment_status: 'paid', metadata: { userId: c.userId } }]));
}

test('backstop sends only receipts that a recent checkout granted and did not get out', async () => {
  reset();
  const summary = await receipt.retryUnsentReceipts(NOW);
  assert.deepEqual(retrieved, ['cs_unsent']);
  assert.equal(sends.length, 1);
  assert.equal(sends[0].dedupeKey, 'purchase/cs_unsent');
  assert.equal(sends[0].emailKey, 'purchaseWelcome:cs_unsent');
  assert.equal(sends[0].payload.kind, 'transactional');
  assert.deepEqual(summary, { checked: 2, unsent: 1, sent: 1, failed: 0 });
  // The next run finds it sent and does nothing.
  sends = []; retrieved = [];
  assert.deepEqual(await receipt.retryUnsentReceipts(NOW), { checked: 2, unsent: 0, sent: 0, failed: 0 });
  assert.equal(sends.length, 0);
});

test('backstop counts a receipt the provider did not accept as failed, to try next hour', async () => {
  reset();
  outcome = 'in_flight';
  assert.deepEqual(await receipt.retryUnsentReceipts(NOW), { checked: 2, unsent: 1, sent: 0, failed: 1 });
  assert.equal(users.u1.emailsSent, undefined);
});

test('backstop resends a guest receipt only to the account the checkout pinned', async () => {
  reset();
  checkouts = [{ id: 'cs_guest', userId: 'g1', fulfilledAt: ago(60) }, { id: 'cs_moved', userId: 'other', fulfilledAt: ago(60) }];
  users = { g1: {}, other: {} };
  sessions = { cs_guest: { id: 'cs_guest', payment_status: 'paid', metadata: { guest: '1' } }, cs_moved: { id: 'cs_moved', payment_status: 'paid', metadata: { guest: '1' } } };
  assert.deepEqual(await receipt.retryUnsentReceipts(NOW), { checked: 2, unsent: 2, sent: 1, failed: 1 });
  assert.equal(sends.length, 1);
  assert.equal(sends[0].uid, 'g1');
  assert.ok(users.g1.emailsSent.includes('welcome'));
});

test('a hung step fails at its deadline instead of holding the webhook', async () => {
  const never = new Promise(() => {});
  const started = Date.now();
  await assert.rejects(deadline.withDeadline(never, 50, 'Premium grant'), err => err instanceof deadline.DeadlineError && /Premium grant/.test(err.message));
  assert.ok(Date.now() - started < 1000);
  assert.equal(await deadline.withDeadline(Promise.resolve('ok'), 50, 'fast'), 'ok');
  await assert.rejects(deadline.withDeadline(Promise.reject(new Error('boom')), 50, 'x'), /boom/);
});

test('outside a request the after-response task runs inline', async () => {
  let ran = false;
  await deadline.afterResponse(async () => { ran = true; });
  assert.equal(ran, true);
});
