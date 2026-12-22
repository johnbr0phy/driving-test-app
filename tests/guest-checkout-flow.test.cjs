// The guest checkout end to end against fake Stripe, Firebase Auth and
// Firestore: checkout, webhook, success page and purchase check, in the
// orders they can really arrive in.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test, beforeEach } = require('node:test');
const Module = require('node:module');

// ---- fakes -------------------------------------------------------------
const rows = new Map();
const docRef = key => ({
  key,
  get: async () => ({ exists: rows.has(key), data: () => rows.get(key) }),
  set: async (data, opts) => rows.set(key, opts?.merge ? { ...rows.get(key), ...data } : data),
  update: async data => rows.set(key, { ...rows.get(key), ...data }),
});
const db = {
  collection: name => ({
    doc: id => docRef(`${name}/${id}`),
    where: (field, _op, value) => {
      const get = async () => {
        const docs = [...rows].filter(([k, v]) => k.startsWith(`${name}/`) && v[field] === value)
          .map(([k, v]) => ({ id: k.slice(name.length + 1), data: () => v }));
        return { docs, empty: docs.length === 0 };
      };
      return { limit: () => ({ get }), select: () => ({ get }) };
    },
  }),
  getAll: async (...refs) => refs.map(({ key }) => ({ id: key.split('/').pop(), data: () => rows.get(key) })),
  runTransaction: async (fn, attempt = 0) => {
    const creates = [];
    const result = await fn({ get: r => r.get(), set: (r, d, o) => r.set(d, o), create: (r, d) => creates.push([r, d]), delete: r => rows.delete(r.key) });
    // As in Firestore: creates land at commit, and a lost race runs the function again.
    await tick();
    if (creates.some(([r]) => rows.has(r.key))) { assert.ok(attempt < 5); return db.runTransaction(fn, attempt + 1); }
    for (const [r, d] of creates) rows.set(r.key, d);
    return result;
  },
};
const tick = () => new Promise(r => setImmediate(r));

let users = new Map(); // uid -> user
let uidSeq = 0;
const authErr = code => Object.assign(new Error(code), { code });
const auth = {
  verifyIdToken: async t => {
    const [id, provider = 'password', verified] = t.replace('tok-', '').split('|');
    const u = users.get(id); if (!u) throw authErr('auth/argument-error');
    return { uid: u.uid, email: u.email, email_verified: verified === 'v', firebase: { sign_in_provider: provider } };
  },
  getUserByEmail: async email => { await tick(); for (const u of users.values()) if (u.email === email.toLowerCase()) return u; throw authErr('auth/user-not-found'); },
  createUser: async ({ uid, email }) => {
    await tick();
    if (uid && users.has(uid)) throw authErr('auth/uid-already-exists');
    for (const u of users.values()) if (u.email === email.toLowerCase()) throw authErr('auth/email-already-exists');
    const u = { uid: uid ?? `u${++uidSeq}`, email, providerData: [], metadata: { creationTime: new Date().toUTCString() } };
    users.set(u.uid, u); return u;
  },
  getUser: async uid => { const u = users.get(uid); if (!u) throw authErr('auth/user-not-found'); return u; },
  createCustomToken: async uid => `custom-${uid}`,
  updateUser: async (uid, { providersToUnlink = [], emailVerified }) => { const u = users.get(uid); u.providerData = u.providerData.filter(p => !providersToUnlink.includes(p.providerId)); if (emailVerified !== undefined) u.emailVerified = emailVerified; },
  revokeRefreshTokens: async uid => { users.get(uid).revokedAt = Date.now(); },
};
const addUser = (email, providers = ['password'], createdAgoMs = 86400000 * 30) => {
  const u = { uid: `u${++uidSeq}`, email, providerData: providers.map(p => ({ providerId: p })), metadata: { creationTime: new Date(Date.now() - createdAgoMs).toUTCString() } };
  users.set(u.uid, u); return u;
};

const sessions = new Map();
let created = []; // checkout params
let event;
const stripe = {
  customers: { list: async () => ({ data: [] }), create: async ({ email }) => ({ id: `cus_${email}` }) },
  checkout: { sessions: {
    create: async params => {
      created.push(params);
      const id = `cs_test_${created.length}`;
      const price = params.line_items[0].price_data;
      const total = { currency: price?.currency ?? 'usd', amount_total: price?.unit_amount ?? 999 };
      sessions.set(id, { id, created: Math.floor(Date.now() / 1000), locale: params.locale ?? 'auto', metadata: params.metadata, payment_status: 'unpaid', ...total, payment_intent: `pi_${id}` });
      return params.ui_mode === 'custom' ? { id, ...total, client_secret: `${id}_secret_test`, url: null } : { id, ...total, url: `https://checkout.stripe.test/${id}` };
    },
    retrieve: async id => { const s = sessions.get(id); if (!s) throw new Error('No such checkout.session'); return s; },
  } },
  webhooks: { constructEvent: () => event },
  refunds: { create: async (p, o) => { if (refundError) throw refundError; refunds.push({ ...p, key: o?.idempotencyKey }); return { id: 're_1' }; } },
  paymentIntents: { retrieve: async () => ({}) },
};
let receipts = [], refunds = [], cookie = '', refundError = null;
const jar = new Map(); // one browser's cookies
const jarHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');

let afterResponse = [];
const flushAfterResponse = () => Promise.all(afterResponse.splice(0).map(task => task()));
const oldLoad = Module._load;
const browserAuth = { currentUser: null };
let giftCheckout, deliverGift;
let checkout, webhook, guestSession, verify, purchaseReceipt, previewExposure, reportConfirmedPurchase;
try {
  Module._load = function (request, parent, main) {
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db, getAdminAuth: () => auth };
    if (request === '@/lib/server/internalUsers') return { getInternalUids: async () => new Set(['internal']) };
    if (parent?.filename.endsWith('/lib/confirmedPurchase.ts')) {
      if (request === '@/lib/firebase') return { auth: browserAuth };
      if (request === '@/lib/funnel') return { checkoutAttribution: () => ({}) };
      if (request === '@/lib/checkoutEligibility') return { checkoutMeasurementAllowed: () => true };
    }
    if (request === 'next/server' && parent?.filename.endsWith('/stripe/checkout/route.ts')) {
      return { ...oldLoad.call(this, request, parent, main), after: task => afterResponse.push(task) };
    }
    if (request === '@/lib/stripe') return { getStripe: () => stripe, getPremiumProductId: async () => 'prod', PREMIUM_PRICE_ID: 'price_usd', PREMIUM_PRODUCT: { name: 'Premium' } };
    if (request === '@/lib/resend') return { sendEmail: async o => { receipts.push(o); return { ok: true }; } };
    if (request === '@/lib/server/durableEmail') return { sendDurableEmail: async o => { receipts.push(o); return 'sent'; } };
    if (request === '@/lib/server/visitorCountry') return { visitorCountry: () => 'US' };
    return oldLoad.call(this, request, parent, main);
  };
  process.env.STRIPE_SECRET_KEY = 'sk_test';
  checkout = require('../app/api/stripe/checkout/route.ts').POST;
  giftCheckout = require('../app/api/gift/checkout/route.ts').POST;
  ({ deliverGift } = require('../lib/server/gifts.ts'));
  previewExposure = require('../app/api/analytics/paywall-preview/route.ts').POST;
  webhook = require('../app/api/stripe/webhook/route.ts').POST;
  guestSession = require('../app/api/stripe/guest-session/route.ts').POST;
  verify = require('../app/api/stripe/verify-purchase/route.ts').POST;
  purchaseReceipt = require('../app/api/stripe/purchase-receipt/route.ts').POST;
  ({ reportConfirmedPurchase } = require('../lib/confirmedPurchase.ts'));
} finally { Module._load = oldLoad; }

const { NextRequest } = require('next/server');
const { readLandingPremium, LANDING_PREMIUM_TEST, LANDING_CHECKOUTS } = require('../lib/server/landingPremium.ts');
let claim, linkRoute;
{
  const old = Module._load;
  Module._load = function (request, parent, main) {
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db, getAdminAuth: () => auth };
    return old.call(this, request, parent, main);
  };
  try {
    claim = require('../app/api/account/guest-claim/route.ts').POST;
    linkRoute = require('../app/api/account/guest-link/route.ts').POST;
  } finally { Module._load = old; }
}
const post = (fn, path, body, token, cookieHeader, headers = {}) => fn(new NextRequest(`https://www.tigertest.io${path}`, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}), ...(cookieHeader ? { cookie: cookieHeader } : {}), ...headers }, body: JSON.stringify(body) }));
const json = async r => ({ status: r.status, body: await r.json() });

async function startGuest(body = {}) {
  const res = await post(checkout, '/api/stripe/checkout', { location: 'stats_page', returnPath: '/cdl/stats', ...body });
  const set = res.headers.get('set-cookie') || '';
  assert.match(set, /^tt-gc-[0-9a-f]{16}=[^;]+;.*HttpOnly/i);
  assert.match(set, /Path=\/api\/stripe/);
  cookie = set.split(';')[0];
  const [k, v] = cookie.split('=');
  jar.set(k, v);
  const r = await json(res);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return [...sessions.keys()].pop();
}
function pay(id, email, status = 'paid') {
  const s = sessions.get(id);
  s.payment_status = status;
  s.customer_details = { email };
}
const fireWebhook = async (id, type = 'checkout.session.completed', paidSeconds = Math.floor(Date.now() / 1000)) => {
  event = { id: `evt_${id}_${type}`, type, created: paidSeconds, data: { object: sessions.get(id) } };
  return json(await webhook(new NextRequest('https://www.tigertest.io/api/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': 's' }, body: '{}' })));
};
// The success page, from this browser (all its cookies) or with given ones.
const back = async (id, c = jarHeader()) => json(await post(guestSession, '/api/stripe/guest-session', { sessionId: id }, undefined, c));
const verifyAs = async (id, uid) => json(await post(verify, '/api/stripe/verify-purchase', { sessionId: id }, `tok-${uid}`));
const premium = uid => rows.get(`users/${uid}`)?.subscription?.isPremium === true;

beforeEach(() => { afterResponse = []; rows.clear(); users = new Map(); sessions.clear(); created = []; receipts = []; refunds = []; cookie = ''; refundError = null; jar.clear(); });

// ---- scenarios ----------------------------------------------------------
test('guest checkout: no customer, Stripe makes one, metadata has no userId', async () => {
  const id = await startGuest();
  const p = created[0];
  assert.equal(p.customer, undefined);
  assert.equal(p.customer_creation, 'always');
  assert.deepEqual([p.metadata.guest, p.metadata.userId, p.metadata.email], ['1', undefined, undefined]);
  assert.equal(p.metadata.landingTest, undefined);
  assert.match(p.metadata.guestKey, /^[0-9a-f]{64}$/);
  assert.ok(!cookie.includes(p.metadata.guestKey), 'the cookie holds the key, the metadata only its hash');
  assert.match(p.success_url, /\/cdl\/stats\?session_id=\{CHECKOUT_SESSION_ID\}&success=true$/);
  assert.ok(id);
});

test('signed-in checkout is unchanged', async () => {
  const u = addUser('me@example.com');
  const r = await json(await post(checkout, '/api/stripe/checkout', { location: 'stats_page' }, `tok-${u.uid}`));
  assert.equal(r.status, 200);
  assert.equal(created[0].customer, 'cus_me@example.com');
  assert.equal(created[0].metadata.userId, u.uid);
  assert.equal(created[0].metadata.guest, undefined);
});

test('a bad token is refused, not silently turned into a guest checkout', async () => {
  const r = await json(await post(checkout, '/api/stripe/checkout', {}, 'tok-nobody'));
  assert.equal(r.status, 401);
  assert.equal(created.length, 0);
});

test('new email, webhook first: account made, Premium on, buyer signed in, verify passes', async () => {
  const id = await startGuest(); pay(id, 'New@Example.com ');
  assert.equal((await fireWebhook(id)).status, 200);
  const [u] = users.values();
  assert.equal(u.email, 'new@example.com');
  assert.ok(premium(u.uid));
  assert.equal(rows.get(`payments/pi_${id}`).guestCheckout, 'new_account');
  assert.equal(receipts.length, 1);
  assert.match(receipts[0].payload.html, /new@example\.com/);
  assert.match(u.uid, /^gc_/);
  const r = await back(id);
  assert.deepEqual([r.body.status, r.body.customToken, r.body.uid], ['sign_in', `custom-${u.uid}`, u.uid]);
  assert.equal((await verifyAs(id, u.uid)).body.isPremium, true);
});

test('new email, success page first, then webhook: same single account', async () => {
  const id = await startGuest(); pay(id, 'first@example.com');
  const r = await back(id);
  assert.equal(r.body.status, 'sign_in');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(users.size, 1);
  assert.ok(premium([...users.values()][0].uid));
});

test('webhook and success page at the same instant: one account, both agree, sign-in allowed', async () => {
  const id = await startGuest(); pay(id, 'race@example.com');
  const [w, b] = await Promise.all([fireWebhook(id), back(id)]);
  assert.equal(w.status, 200);
  assert.equal(users.size, 1);
  const u = [...users.values()][0];
  assert.equal(b.body.status, 'sign_in');
  assert.equal(rows.get(`guestCheckouts/${id}`).uid, u.uid);
  assert.ok(premium(u.uid));
});

test('webhook retried: Premium granted once, one receipt, one account', async () => {
  const id = await startGuest(); pay(id, 'retry@example.com');
  await fireWebhook(id); await fireWebhook(id);
  assert.equal(users.size, 1);
  assert.equal(receipts.length, 2); // durable email dedupes by key
  assert.equal(new Set(receipts.map(r => r.dedupeKey)).size, 1);
});

test('email that already has an account: Premium goes to it, no sign-in token', async () => {
  const owner = addUser('owner@example.com', ['password']);
  const id = await startGuest(); pay(id, 'OWNER@example.com');
  await fireWebhook(id);
  assert.equal(users.size, 1);
  assert.ok(premium(owner.uid));
  assert.equal(rows.get(`payments/pi_${id}`).guestCheckout, 'existing_account');
  const r = await back(id);
  assert.equal(r.body.status, 'existing_account');
  assert.equal(r.body.customToken, undefined);
  assert.equal(r.body.email, 'ow***@example.com');
  // After signing in normally the page's purchase check passes for the owner only.
  assert.equal((await verifyAs(id, owner.uid)).body.isPremium, true);
  const other = addUser('other@example.com');
  assert.equal((await verifyAs(id, other.uid)).body.isPremium, false);
});

test('attacker pays with a victim\'s Google-only email: never signed in to it', async () => {
  const victim = addUser('victim@gmail.com', ['google.com']);
  const id = await startGuest(); pay(id, 'victim@gmail.com');
  await fireWebhook(id);
  const r = await back(id);
  assert.equal(r.body.status, 'existing_account');
  assert.ok(premium(victim.uid));
});

test('second guest purchase on an account an earlier guest checkout made: Premium only, no sign-in, refunded', async () => {
  const a = await startGuest(); pay(a, 'twice@example.com');
  await fireWebhook(a);
  const b = await startGuest(); pay(b, 'twice@example.com');
  await fireWebhook(b);
  assert.equal(users.size, 1);
  // Already Premium, refunded: told so, never signed in.
  const rb = await back(b);
  assert.deepEqual([rb.body.status, rb.body.customToken], ['already_premium', undefined]);
  assert.equal((await back(a)).body.status, 'sign_in');
  // Already Premium: b is refunded once, never granted twice, no second receipt.
  assert.deepEqual(refunds.map(r => [r.payment_intent, r.key]), [[`pi_${b}`, `guest-duplicate-${b}`]]);
  await fireWebhook(b);
  assert.equal(refunds.length, 2); assert.equal(refunds[1].key, refunds[0].key); // Stripe dedupes by key
  assert.equal(receipts.length, 1);
});

// Two sessions both made while the account was not yet Premium (a wallet
// session left open in another tab, then a card checkout): the first payment
// grants, the second is refunded and never rewrites purchasedAt.
async function startSignedIn(u, body = {}) {
  const r = await json(await post(checkout, '/api/stripe/checkout', { location: 'stats_page', ...body }, `tok-${u.uid}`));
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return [...sessions.keys()].pop();
}

test('a guest receipt and sign-in instructions use the checkout language, also on a retry', async () => {
  const id = await startGuest({ language: 'hu' });
  assert.equal(created[0].locale, 'hu');
  pay(id, 'guest@example.com');
  await fireWebhook(id);
  const account = rows.get(`users/${receipts[0].uid}`);
  assert.equal(account.emailLanguage, 'hu');
  assert.equal(account.emailConsent, false);
  assert.match(receipts[0].payload.subject, /vásárlás/);
  assert.match(receipts[0].payload.html, /<html lang="hu">/);
  assert.match(receipts[0].payload.html, /7 napban/);
  assert.ok(linkOf(receipts[0].payload.html));
  account.language = 'de';
  await fireWebhook(id);
  assert.deepEqual(receipts[0].payload, receipts[1].payload);
});

test('signed-in wallet uses the chosen language and old checkouts fall back to the account', async () => {
  const u = addUser('signedin@example.com');
  rows.set(`users/${u.uid}`, { language: 'pl', unsubscribed: true });
  const id = await startSignedIn(u, { checkoutMode: 'wallet', language: 'es' });
  assert.equal(created[0].locale, 'es');
  pay(id, u.email);
  await fireWebhook(id);
  assert.match(receipts[0].payload.html, /<html lang="es">/);
  assert.equal(rows.get(`users/${u.uid}`).language, 'pl');

  const old = addUser('older@example.com');
  rows.set(`users/${old.uid}`, { language: 'pl' });
  const legacy = await startSignedIn(old, { language: '__proto__' });
  assert.equal(created[1].locale, undefined);
  pay(legacy, old.email);
  await fireWebhook(legacy);
  assert.match(receipts[1].payload.html, /<html lang="pl">/);
});

test('expiry uses current language for recovery and unsubscribe and still checks consent', async () => {
  const oldSecret = process.env.EMAIL_UNSUBSCRIBE_SECRET;
  process.env.EMAIL_UNSUBSCRIBE_SECRET = 'test-only';
  try {
    const u = addUser('recovery@example.com');
    const id = await startSignedIn(u, { language: 'de' });
    sessions.get(id).after_expiration = { recovery: { url: 'https://buy.stripe.com/r/example' } };
    rows.set(`users/${u.uid}`, { language: 'hu', emailConsent: false });
    await fireWebhook(id, 'checkout.session.expired');
    assert.equal(receipts.length, 0);
    rows.set(`users/${u.uid}`, { language: 'hu', emailConsent: true });
    await fireWebhook(id, 'checkout.session.expired');
    assert.equal(receipts.length, 1);
    const { payload } = receipts[0];
    assert.equal(payload.kind, 'campaign');
    assert.match(payload.subject, /Folytathatod/);
    assert.match(payload.html, /<html lang="hu">/);
    assert.match(payload.html, /Vásárlás befejezése/);
    assert.match(payload.headers['List-Unsubscribe'], /&lang=hu>/);
    assert.match(payload.html, /&amp;lang=hu/);
    assert.doesNotMatch(payload.html, /\{\{unsubscribeToken\}\}/);
    assert.equal(receipts[0].eligible({ language: 'hu', emailConsent: true, unsubscribed: true }), false);
    assert.equal(receipts[0].eligible({ language: 'it', emailConsent: true }), false);
    assert.equal(receipts[0].eligible({ language: 'hu', emailConsent: true }), true);
  } finally {
    if (oldSecret === undefined) delete process.env.EMAIL_UNSUBSCRIBE_SECRET;
    else process.env.EMAIL_UNSUBSCRIBE_SECRET = oldSecret;
  }
});

test('signed-in first purchase is granted and never refunded', async () => {
  const u = addUser('first@example.com');
  const id = await startSignedIn(u);
  pay(id, u.email);
  assert.deepEqual((await fireWebhook(id)).body, { received: true });
  assert.ok(premium(u.uid));
  assert.deepEqual(refunds, []);
  assert.equal(rows.get(`fulfilledCheckouts/${id}`).duplicatePurchase, undefined);
  // Retried and delayed-method events for the same session refund nothing.
  await fireWebhook(id); await fireWebhook(id, 'checkout.session.async_payment_succeeded');
  assert.deepEqual(refunds, []);
  assert.equal(receipts.length, 3); // durable email dedupes by key
  assert.equal(new Set(receipts.map(r => r.dedupeKey)).size, 1);
});

test('signed-in buyer paying a second open session after Premium is refunded once, purchasedAt kept', async () => {
  const u = addUser('double@example.com');
  const wallet = await startSignedIn(u, { checkoutMode: 'apple_pay' });
  const card = await startSignedIn(u);
  pay(card, u.email);
  await fireWebhook(card);
  assert.ok(premium(u.uid));
  const granted = structuredClone(rows.get(`users/${u.uid}`).subscription);

  pay(wallet, u.email);
  assert.deepEqual((await fireWebhook(wallet)).body, { received: true, skipped: 'already_premium_refunded' });
  assert.deepEqual(refunds.map(r => [r.payment_intent, r.reason, r.key]), [[`pi_${wallet}`, 'duplicate', `account-duplicate-${wallet}`]]);
  assert.equal(rows.get(`fulfilledCheckouts/${wallet}`).duplicatePurchase, true);
  assert.deepEqual(rows.get(`users/${u.uid}`).subscription, granted, 'the first purchase stays the entitlement');
  assert.equal(rows.has(`payments/pi_${wallet}`), false, 'no revenue row for a refunded duplicate');
  assert.equal(receipts.length, 1);
  // A retry asks Stripe again under the same key (Stripe dedupes) and grants nothing.
  await fireWebhook(wallet);
  assert.equal(refunds.length, 2); assert.equal(refunds[1].key, refunds[0].key);
  assert.deepEqual(rows.get(`users/${u.uid}`).subscription, granted);
  // Its return page still confirms Premium for the account.
  assert.equal((await verifyAs(wallet, u.uid)).body.isPremium, true);
});

test('a signed-in duplicate refund Stripe refuses for good is recorded, not retried', async () => {
  const u = addUser('refused@example.com');
  rows.set(`users/${u.uid}`, { subscription: { isPremium: true, purchasedAt: '2026-01-01T00:00:00.000Z', stripePaymentId: 'pi_older' } });
  const id = await json(await post(checkout, '/api/stripe/checkout', { location: 'stats_page' }, `tok-${u.uid}`));
  assert.equal(id.status, 400, 'an account already Premium cannot open a new session');
  // A session made before the account became Premium still settles later.
  rows.delete(`users/${u.uid}`);
  const late = await startSignedIn(u);
  rows.set(`users/${u.uid}`, { subscription: { isPremium: true, purchasedAt: '2026-01-01T00:00:00.000Z', stripePaymentId: 'pi_older' } });
  pay(late, u.email);
  refundError = Object.assign(new Error('No such payment_intent'), { type: 'StripeInvalidRequestError', code: 'resource_missing' });
  assert.deepEqual((await fireWebhook(late)).body, { received: true, skipped: 'duplicate_refund_failed' });
  assert.equal(rows.get(`guestCheckoutProblems/${late}`).problem, 'duplicate_refund_failed');
  assert.equal(rows.get(`users/${u.uid}`).subscription.purchasedAt, '2026-01-01T00:00:00.000Z');
});

test('attacker opens a checkout early, victim pays as a guest, attacker then pays with the victim\'s email', async () => {
  const attacker = await startGuest(); const attackerCookie = cookie; jar.clear(); // the victim's own browser
  const victim = await startGuest(); pay(victim, 'victim@example.com');
  await fireWebhook(victim);
  pay(attacker, 'victim@example.com');
  await fireWebhook(attacker);
  const r = await back(attacker, attackerCookie);
  assert.equal(r.body.status, 'already_premium'); // and refunded
  assert.equal(r.body.customToken, undefined);
});

test('a leaked success URL opened in another browser gets nothing', async () => {
  const id = await startGuest(); pay(id, 'leak@example.com');
  await fireWebhook(id);
  for (const c of ['', `${[...jar.keys()][0]}=wrong`, 'other=1']) {
    const r = await back(id, c);
    assert.equal(r.body.status, 'other_browser');
    assert.equal(r.body.email, undefined);
  }
  assert.equal((await back(id)).body.status, 'sign_in');
});

test('a sign-in that failed on the way can be asked for again from the same browser', async () => {
  const id = await startGuest(); pay(id, 'again@example.com');
  assert.equal((await back(id)).body.status, 'sign_in');
  assert.equal((await back(id)).body.status, 'sign_in');
});

test('two tabs, two guest checkouts, one browser: paying in the first tab still signs in', async () => {
  const first = await startGuest();
  const second = await startGuest();
  assert.equal(jar.size, 2, 'one cookie per checkout');
  pay(first, 'tabs@example.com');
  assert.equal((await back(first)).body.status, 'sign_in');
  assert.equal((await back(second)).body.status, 'unpaid');
});

test('a refund Stripe refuses for good is recorded once, not retried for days', async () => {
  const a = await startGuest(); pay(a, 'dup@example.com'); await fireWebhook(a);
  const b = await startGuest(); pay(b, 'dup@example.com');
  refundError = Object.assign(new Error('No such payment_intent'), { type: 'StripeInvalidRequestError', code: 'resource_missing' });
  assert.deepEqual((await fireWebhook(b)).body, { received: true, skipped: 'duplicate_refund_failed' });
  assert.equal(rows.get(`guestCheckoutProblems/${b}`).problem, 'duplicate_refund_failed');
  refundError = Object.assign(new Error('Charge already refunded'), { type: 'StripeInvalidRequestError', code: 'charge_already_refunded' });
  assert.equal((await fireWebhook(b)).body.skipped, 'already_premium_refunded');
  refundError = Object.assign(new Error('socket hang up'), { type: 'StripeConnectionError' });
  assert.equal((await fireWebhook(b)).status, 503);
});

test('one network may open only so many guest checkouts a day', async () => {
  for (let i = 0; i < 30; i++) await startGuest();
  const r = await json(await post(checkout, '/api/stripe/checkout', { location: 'stats_page' }));
  assert.equal(r.status, 429);
  // Signed-in buyers are not counted.
  const u = addUser('me@example.com');
  assert.equal((await json(await post(checkout, '/api/stripe/checkout', {}, `tok-${u.uid}`))).status, 200);
});

test('the inbox owner reclaims a guest-made account: other sign-ins unlinked, other sessions out', async () => {
  const id = await startGuest(); pay(id, 'squat@example.com'); await fireWebhook(id);
  const u = [...users.values()][0];
  // The payer (maybe not the owner) linked a Google account of their own.
  u.providerData = [{ providerId: 'google.com' }, { providerId: 'password' }];
  const call = async t => json(await claim(new NextRequest('https://www.tigertest.io/api/account/guest-claim', { method: 'POST', headers: { authorization: `Bearer ${t}` } })));
  // Without a verified email (the payer's own Google or password), nothing happens.
  assert.equal((await call(`tok-${u.uid}|google.com`)).body.claimed, false);
  assert.equal((await call(`tok-${u.uid}|custom|v`)).body.claimed, false);
  // The owner, through the reset email (email verified, password provider):
  const r = await call(`tok-${u.uid}|password|v`);
  assert.equal(r.body.claimed, true);
  assert.deepEqual(r.body.unlinked, ['google.com']);
  assert.ok(u.revokedAt);
  assert.equal(r.body.customToken, `custom-${u.uid}`);
  // Only once.
  assert.equal((await call(`tok-${u.uid}|password|v`)).body.claimed, false);
  // Never for an ordinary account.
  const plain = addUser('plain@example.com', ['google.com']);
  assert.equal((await call(`tok-${plain.uid}|google.com|v`)).body.claimed, false);
});

test('a return path may keep a simple query; anything else falls back', async () => {
  await startGuest({ returnPath: '/cdl/stats?tab=community' });
  assert.match(created[0].success_url, /\/cdl\/stats\?tab=community&session_id=/);
  assert.match(created[0].cancel_url, /\/cdl\/stats\?tab=community&canceled=true$/);
  await startGuest({ returnPath: '/x?a=<script>' });
  assert.match(created[1].success_url, /\/dmv\/dashboard\?session_id=/);
  await startGuest({ returnPath: '//evil.com' });
  assert.match(created[2].success_url, /^https:\/\/www\.tigertest\.io\/dmv\/dashboard/);
});

test('success URL used after the buyer set a password: no more sign-in from it', async () => {
  const id = await startGuest(); pay(id, 'later@example.com');
  await fireWebhook(id);
  const u = [...users.values()][0];
  u.providerData = [{ providerId: 'password' }];
  assert.equal((await back(id)).body.status, 'sign_in_used');
});

test('success URL older than a day: no sign-in from it', async () => {
  const id = await startGuest(); pay(id, 'old@example.com');
  await fireWebhook(id);
  sessions.get(id).created -= 25 * 3600;
  const r = await back(id);
  assert.deepEqual([r.body.status, r.body.customToken], ['sign_in_used', undefined]);
});

test('async payment: nothing until it succeeds, then the account and Premium', async () => {
  const id = await startGuest(); pay(id, 'slow@example.com', 'unpaid');
  assert.equal((await fireWebhook(id)).body.skipped, 'unpaid');
  assert.equal((await back(id)).body.status, 'unpaid');
  assert.equal(users.size, 0);
  sessions.get(id).payment_status = 'paid';
  assert.equal((await fireWebhook(id, 'checkout.session.async_payment_succeeded')).status, 200);
  assert.equal(users.size, 1);
  assert.equal((await back(id)).body.status, 'sign_in');
});

test('a signed-in session id is not a guest voucher', async () => {
  const u = addUser('me@example.com');
  await json(await post(checkout, '/api/stripe/checkout', {}, `tok-${u.uid}`));
  const id = [...sessions.keys()].pop(); pay(id, 'me@example.com');
  assert.equal((await back(id)).body.status, 'not_guest');
});

test('junk or unknown session ids are refused', async () => {
  assert.equal((await back('../../x')).status, 400);
  assert.equal((await back(123)).status, 400);
  assert.equal((await back('cs_test_nope')).status, 500);
});

// Browser purchase analytics reads the same successful payment as the webhook.
const readReceipt = (id, token, cookies) =>
  post(purchaseReceipt, '/api/stripe/purchase-receipt', { sessionId: id }, token, cookies);

test('only a paid and measured guest checkout yields a receipt, to its browser or signed-in owner', async () => {
  const id = await startGuest({ location: 'rbt_dashboard' });
  const buyer = addUser('practice@example.com');
  pay(id, buyer.email);
  Object.assign(sessions.get(id), { amount_total: 1500, currency: 'jpy' });
  assert.equal((await readReceipt(id, undefined, jarHeader())).status, 202);
  await fireWebhook(id);
  const payment = rows.get(`payments/pi_${id}`);
  assert.equal(payment.guestCheckout, 'existing_account');
  // A legacy or ineligible checkout never supplies new GA dimensions.
  assert.equal((await readReceipt(id, undefined, jarHeader())).status, 202);
  Object.assign(payment, { checkoutDevice: 'mobile', checkoutItem: 'set_4' });
  const guest = await json(await readReceipt(id, undefined, jarHeader()));
  assert.deepEqual(guest, { status: 200, body: {
    transactionId: id, value: 1500, currency: 'JPY', examId: 'rbt', paywallLocation: 'rbt_dashboard',
    checkoutDevice: 'mobile', checkoutItem: 'set_4', buyerState: 'guest',
  } });
  const owner = await json(await readReceipt(id, `tok-${buyer.uid}`));
  assert.deepEqual(owner, guest);
  const other = addUser('someone@example.com');
  const wrongOwner = await readReceipt(id, `tok-${other.uid}`, jarHeader());
  const missing = await readReceipt('cs_not_a_payment', `tok-${other.uid}`);
  assert.equal(wrongOwner.status, missing.status);
  assert.equal(await wrongOwner.text(), await missing.text());
  assert.equal((await readReceipt(id, undefined, cookie.split('=')[0] + '=wrong')).status, missing.status);
  assert.equal((await readReceipt(id)).status, 401);
  for (const status of ['refunded', 'partially_refunded']) {
    payment.status = status;
    assert.equal((await readReceipt(id, `tok-${buyer.uid}`)).status, 202);
  }
});

test('a signed-in purchase reports the original currency and matches its payment record', async () => {
  const u = addUser('return@example.com');
  await json(await post(checkout, '/api/stripe/checkout', { location: 'stats_page' }, `tok-${u.uid}`));
  const id = [...sessions.keys()].pop();
  Object.assign(sessions.get(id), { amount_total: 799, currency: 'gbp' });
  pay(id, u.email);
  await fireWebhook(id);
  const ledger = rows.get(`payments/pi_${id}`);
  Object.assign(ledger, { checkoutDevice: 'desktop', checkoutItem: 'user@example.com' });
  const f = await json(await readReceipt(id, `tok-${u.uid}`));
  assert.equal(f.status, 200);
  assert.deepEqual(f.body, { transactionId: ledger.stripeSessionId, value: 7.99, currency: 'GBP',
    examId: 'dmv', paywallLocation: 'stats_page', checkoutDevice: 'desktop', buyerState: 'signed_in' });
});

test('a refunded duplicate guest payment produces no purchase receipt', async () => {
  const u = addUser('premium@example.com');
  rows.set(`users/${u.uid}`, { subscription: { isPremium: true } });
  const id = await startGuest();
  pay(id, u.email);
  await fireWebhook(id);
  assert.equal(refunds.length, 1);
  assert.equal((await readReceipt(id, `tok-${u.uid}`)).status, 202);
  assert.equal((await readReceipt(id, undefined, jarHeader())).status, 202);
});

// ---- the receipt's one-tap sign-in link --------------------------------
const linkOf = html => { const m = html.match(/href="https:\/\/www\.tigertest\.io\/login\/link#s=([^&"]+)&amp;t=([^"]+)"/) || html.match(/href="https:\/\/www\.tigertest\.io\/login\/link#s=([^&"]+)&t=([^"]+)"/); return m && { s: decodeURIComponent(m[1]), t: m[2] }; };
const useLink = async l => json(await post(linkRoute, '/api/account/guest-link', l));

test('new account: the receipt carries a sign-in link that works on another device', async () => {
  const id = await startGuest();
  pay(id, 'new@example.com');
  await fireWebhook(id);
  const l = linkOf(receipts[0].payload.html);
  assert.ok(l, 'receipt has the link');
  assert.equal(l.s, id);
  const uid = rows.get(`guestCheckouts/${id}`).uid;
  const r = await useLink(l);
  assert.equal(r.body.status, 'sign_in');
  assert.equal(r.body.customToken, `custom-${uid}`);
  assert.equal(users.get(uid).emailVerified, true);
  // Reusable within the week (another device).
  assert.equal((await useLink(l)).body.status, 'sign_in');
});

test('a retried webhook sends the same link, not a new one', async () => {
  const id = await startGuest();
  pay(id, 'new@example.com');
  await fireWebhook(id); await fireWebhook(id);
  assert.equal(receipts.length, 2);
  const links = receipts.map(r => linkOf(r.payload.html)?.t).filter(Boolean);
  assert.equal(links.length, 2);
  assert.equal(new Set(links).size, 1);
});

test('an account that already existed gets no sign-in link', async () => {
  addUser('old@example.com');
  const id = await startGuest();
  pay(id, 'old@example.com');
  await fireWebhook(id);
  assert.equal(linkOf(receipts[0].payload.html), null);
  assert.match(receipts[0].payload.html, /https:\/\/www\.tigertest\.io\/login"/);
});

test('using the link the first time takes the account from whoever else added a sign-in', async () => {
  const id = await startGuest();
  pay(id, 'victim@example.com');
  await fireWebhook(id);
  const uid = rows.get(`guestCheckouts/${id}`).uid;
  users.get(uid).providerData = [{ providerId: 'password' }]; // set by the payer, not the inbox owner
  const r = await useLink(linkOf(receipts[0].payload.html));
  assert.equal(r.body.status, 'sign_in');
  assert.deepEqual(users.get(uid).providerData, []);
  assert.ok(users.get(uid).revokedAt);
  // Later uses do not unlink what the owner adds afterwards.
  users.get(uid).providerData = [{ providerId: 'google.com' }];
  users.get(uid).revokedAt = undefined;
  await useLink(linkOf(receipts[0].payload.html));
  assert.deepEqual(users.get(uid).providerData, [{ providerId: 'google.com' }]);
  assert.equal(users.get(uid).revokedAt, undefined);
});

test('a wrong, unknown or expired link signs no one in', async () => {
  const id = await startGuest();
  pay(id, 'new@example.com');
  await fireWebhook(id);
  const l = linkOf(receipts[0].payload.html);
  assert.equal((await useLink({ s: l.s, t: l.t + 'x' })).body.status, 'invalid');
  assert.equal((await useLink({ s: 'cs_test_999', t: l.t })).body.status, 'invalid');
  assert.equal((await useLink({ s: '../users/x', t: l.t })).status, 400);
  rows.get(`guestLoginLinks/${id}`).expiresAt = new Date(Date.now() - 1000);
  assert.equal((await useLink(l)).body.status, 'expired');
});

test('a link stops working once the account changes its email', async () => {
  const id = await startGuest();
  pay(id, 'new@example.com');
  await fireWebhook(id);
  users.get(rows.get(`guestCheckouts/${id}`).uid).email = 'other@example.com';
  assert.equal((await useLink(linkOf(receipts[0].payload.html))).body.status, 'invalid');
});

test('eligible checkout dimensions survive delayed settlement and duplicate webhooks', async () => {
  const location = 'rbt_dashboard';
  const checkoutItem = 'exam_rbt_set_4';
  const buyer = addUser('learner@example.com');
  const res = await post(checkout, '/api/stripe/checkout', {
    location, returnPath: '/rbt/dashboard', checkoutDevice: 'mobile', checkoutItem,
  }, `tok-${buyer.uid}`, 'tt-cc=GB; tt-consent=granted', { 'user-agent': 'Mozilla/5.0 (iPhone) Mobile Safari/605.1.15' });
  assert.equal(res.status, 200);
  const id = [...sessions.keys()].pop();
  assert.equal(created[0].metadata.checkoutDevice, 'mobile');
  assert.equal(created[0].metadata.checkoutItem, checkoutItem);
  const payment = `payments/pi_${id}`;
  pay(id, buyer.email, 'unpaid');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(rows.has(payment), false);
  pay(id, buyer.email);
  assert.equal((await fireWebhook(id, 'checkout.session.async_payment_succeeded')).status, 200);
  const settled = rows.get(payment);
  assert.equal(settled.checkoutDevice, 'mobile');
  assert.equal(settled.checkoutItem, checkoutItem);
  assert.equal(settled.exam, 'rbt');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.deepEqual(rows.get(payment), settled);
});

test('checkout succeeds without optional dimensions for ineligible or malformed submissions', async () => {
  const buyer = addUser('learner@example.com');
  const userAgent = 'Mozilla/5.0 (iPhone) Mobile Safari/605.1.15';
  const body = { location: 'rbt_dashboard', returnPath: '/rbt/dashboard', checkoutDevice: 'tablet', checkoutItem: 'exam_rbt_set_4' };
  for (const [cookie, agent, fields, classMember] of [
    ['tt-cc=US; tt-consent=denied', userAgent, {}, false],
    ['tt-cc=GB', userAgent, {}, false],
    ['', userAgent, {}, false],
    ['tt-cc=US', userAgent, { returnPath: '/cogat/dashboard' }, false],
    ['tt-cc=US', 'test bot', {}, false],
    ['tt-cc=US', userAgent, { checkoutDevice: 'arbitrary text' }, false],
    ['tt-cc=US', userAgent, { checkoutDevice: undefined }, false],
    ['tt-cc=US', userAgent, {}, true],
  ]) {
    rows.set(`users/${buyer.uid}`, { classMemberships: classMember ? [{ code: 'example' }] : [] });
    assert.equal((await post(checkout, '/api/stripe/checkout', { ...body, ...fields }, `tok-${buyer.uid}`, cookie, { 'user-agent': agent })).status, 200);
    const meta = created.at(-1).metadata;
    assert.equal(meta.checkoutDevice, undefined);
    assert.equal(meta.checkoutItem, undefined);
  }
  rows.set(`users/${buyer.uid}`, {});
  assert.equal((await post(checkout, '/api/stripe/checkout', { ...body, checkoutItem: 'buyer@example.com' }, `tok-${buyer.uid}`, 'tt-cc=US', { 'user-agent': userAgent })).status, 200);
  assert.equal(created.at(-1).metadata.checkoutDevice, 'tablet');
  assert.equal(created.at(-1).metadata.checkoutItem, undefined);
});

const activeTest = 'paywallJohnClassicApplePay1';
const previewId = 'f1353b1e-c5d5-444e-a238-23ea214ad660';
const previewHeaders = { 'user-agent': 'Mozilla/5.0 (iPhone) Mobile Safari/605.1.15', referer: 'https://www.tigertest.io/rbt/test/4' };
const expose = (kind, cookie = 'tt-cc=US', headers = previewHeaders, token) =>
  post(previewExposure, '/api/analytics/paywall-preview', { id: previewId, kind, paywallTest: activeTest }, token, cookie, headers);

test('first lock, direct checkout race, delayed confirmation and retry count one browser', async () => {
  const body = { returnPath: '/rbt/dashboard', paywallPreviewId: previewId, paywallTest: activeTest, paywallVariant: 'john', paywallHit: 2, paywallReturn: 'new' };
  const res = await post(checkout, '/api/stripe/checkout', body, undefined, 'tt-cc=US', previewHeaders);
  assert.equal(res.status, 200);
  await flushAfterResponse();
  const id = [...sessions.keys()].pop();
  const expKey = 'paywallApplePayExposures/' + previewId;
  const exp = { ...rows.get(expKey) };
  assert.equal(exp.arm, 'john');
  assert.equal(exp.checkoutAt, exp.exposedAt);
  const meta = created.at(-1).metadata;
  assert.equal(meta.paywallPreviewTest, activeTest);
  assert.equal(meta.paywallVariant, undefined);
  assert.equal(meta.paywallHit, undefined);
  assert.equal(meta.paywallReturn, undefined);
  assert.ok(!JSON.stringify(meta).includes(previewId));
  assert.equal((await expose('exposed')).status, 204);
  assert.deepEqual(rows.get(expKey), exp);
  assert.equal((await expose('continued')).status, 204);
  const firstExit = rows.get(expKey).continuedAt;
  assert.ok(firstExit);
  assert.equal((await expose('continued')).status, 204);
  assert.equal(rows.get(expKey).continuedAt, firstExit);

  const key = 'payments/pi_' + id;
  pay(id, 'guest@example.com', 'unpaid');
  await fireWebhook(id);
  assert.ok(!rows.has(key));
  pay(id, 'guest@example.com');
  const paidAt = Math.floor(Date.parse(exp.exposedAt) / 1000) + 86400;
  await fireWebhook(id, 'checkout.session.async_payment_succeeded', paidAt);
  await fireWebhook(id, 'checkout.session.async_payment_succeeded', paidAt + 600);
  assert.equal(rows.get(key).paywallPreviewId, previewId);
  assert.equal(rows.get(key).paywallPreviewArm, 'john');
  assert.equal(rows.get(key).paywallPreviewPaidAt, new Date(paidAt * 1000).toISOString());
});

test('Stripe payment outside the seven-day window still grants Premium, without conversion credit', async () => {
  await expose('exposed');
  const buyer = addUser('signed@example.com');
  await post(checkout, '/api/stripe/checkout', { paywallPreviewId: previewId, paywallTest: activeTest, returnPath: '/rbt/dashboard' }, 'tok-' + buyer.uid, 'tt-cc=US', previewHeaders);
  const id = [...sessions.keys()].pop();
  pay(id, buyer.email);
  await fireWebhook(id, 'checkout.session.async_payment_succeeded', Math.ceil(Date.now() / 1000) + 7 * 86400);
  await flushAfterResponse();
  assert.equal(rows.get('payments/pi_' + id).status, 'succeeded');
  assert.equal(rows.get('payments/pi_' + id).paywallPreviewArm, undefined);
  assert.equal(premium(buyer.uid), true);
});

test('experiment measurements exclude test, native, child/class, internal, foreign and denied requests', async () => {
  const internal = addUser('me@johnbrophy.net');
  const student = addUser('student@example.com');
  rows.set('users/' + student.uid, { classMemberships: ['class'] });
  for (const [cookie, moreHeaders, token] of [
    ['tt-cc=US; tt-consent=denied', {}], ['tt-cc=GB', {}], ['', {}],
    ['tt-cc=US', { 'user-agent': previewHeaders['user-agent'] + ' TigerTestApp/4.3' }],
    ['tt-cc=US', { 'user-agent': 'some testing bot' }],
    ['tt-cc=US', { referer: 'https://outside.example.com/rbt/test/4' }],
    ['tt-cc=US', { referer: 'https://www.tigertest.io/cogat/dashboard' }],
    ['tt-cc=US', { referer: 'https://www.tigertest.io/upgrade?redirect=%2Fks2-sats%2Fdashboard' }],
    ['tt-cc=US', {}, 'tok-' + internal.uid], ['tt-cc=US', {}, 'tok-' + student.uid],
  ]) {
    assert.equal((await expose('exposed', cookie, { ...previewHeaders, ...moreHeaders }, token)).status, 403);
  }
  assert.equal(rows.has('paywallApplePayExposures/' + previewId), false);
});

test('desktop browsers enroll in the new Classic arm independently from the archived cohort', async () => {
  const id = '11353b1e-c5d5-444e-a238-23ea214ad660';
  const headers = { ...previewHeaders, 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) Firefox/150' };
  const archived = { test: 'paywallPreview1', arm: 'classic', exposedAt: '2026-06-01T01:00:00.000Z' };
  rows.set('paywallPreviewExposures/' + id, archived);
  const analytics = body => post(previewExposure, '/api/analytics/paywall-preview', { id, ...body }, undefined, 'tt-cc=US', headers);
  for (const paywallTest of [undefined, 'paywallPreview1', 'unknown']) {
    for (const kind of ['exposed', 'continued']) assert.equal((await analytics({ paywallTest, kind })).status, 204);
    const response = await post(checkout, '/api/stripe/checkout', { paywallTest, paywallPreviewId: id }, undefined, 'tt-cc=US', headers);
    assert.equal(response.status, 200);
    assert.equal(created.at(-1).metadata.paywallPreviewTest, undefined);
  }
  await flushAfterResponse();
  assert.equal(rows.has('paywallApplePayExposures/' + id), false);
  assert.equal((await analytics({ paywallTest: activeTest, kind: 'exposed' })).status, 204);
  const active = rows.get('paywallApplePayExposures/' + id);
  assert.equal(active.test, activeTest);
  assert.equal(active.arm, 'classic');
  assert.deepEqual(rows.get('paywallPreviewExposures/' + id), archived);
});

test('already-open and recovered historical Stripe sessions still settle in the archived Preview cohort', async () => {
  for (const recovered of [false, true]) {
    const sessionId = await startGuest();
    const session = sessions.get(sessionId);
    const linkId = recovered ? 'cs_historical_origin' : sessionId;
    const buyerEmail = recovered ? 'recovered@example.com' : 'inflight@example.com';
    if (recovered) session.recovered_from = linkId;
    else session.metadata.paywallPreviewTest = 'paywallPreview1';
    rows.set('paywallPreviewCheckouts/' + linkId, { id: previewId, exposedAt: new Date().toISOString() });
    pay(sessionId, buyerEmail);
    assert.equal((await fireWebhook(sessionId)).status, 200);
    const receipt = rows.get('payments/pi_' + sessionId);
    assert.equal(receipt.paywallPreviewTest, 'paywallPreview1');
    assert.equal(receipt.paywallPreviewArm, 'preview');
    assert.equal(receipt.paywallPreviewId, previewId);
  }
  assert.equal(rows.has('paywallApplePayExposures/' + previewId), false);
});

test('only a matching historical wallet interaction updates its archived exposure', async () => {
  const sessionId = 'cs_old_wallet';
  const exposedAt = new Date().toISOString();
  const oldKey = 'paywallPreviewExposures/' + previewId;
  const newKey = 'paywallApplePayExposures/' + previewId;
  rows.set(oldKey, { test: 'paywallPreview1', arm: 'preview', exposedAt });
  rows.set('paywallPreviewCheckouts/' + sessionId, { id: previewId, exposedAt, wallet: true });
  await expose('exposed');
  const interaction = paywallTest => post(previewExposure, '/api/analytics/paywall-preview',
    { paywallTest, id: previewId, kind: 'wallet_started', sessionId }, undefined, 'tt-cc=US', previewHeaders);
  assert.equal((await interaction(activeTest)).status, 204);
  assert.equal(rows.get(oldKey).checkoutAt, undefined);
  assert.equal((await interaction(undefined)).status, 204);
  assert.ok(rows.get(oldKey).checkoutAt);
  assert.equal(rows.get(newKey).checkoutAt, undefined);
});

test('settlement before the background checkout write still attributes the paid browser', async () => {
  const response = await post(checkout, '/api/stripe/checkout', { paywallPreviewId: previewId, paywallTest: activeTest }, undefined, 'tt-cc=US', previewHeaders);
  assert.equal(response.status, 200);
  const id = [...sessions.keys()].pop();
  const payment = 'payments/pi_' + id;
  pay(id, 'early@example.com');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(rows.get(payment).paywallPreviewId, undefined);
  await flushAfterResponse();
  assert.equal(rows.get(payment).paywallPreviewId, previewId);
  assert.equal(rows.get(payment).status, 'succeeded');
  assert.equal(rows.get('paywallApplePayExposures/' + previewId).arm, 'john');
});

const fireRefund = async (intent, amount) => {
  event = { type: 'charge.refunded', created: Math.floor(Date.now() / 1000),
    data: { object: { payment_intent: intent, amount: 999, amount_refunded: amount } } };
  const req = new NextRequest('https://www.tigertest.io/api/stripe/webhook', { method: 'POST', headers: {'stripe-signature': 's'}, body: '{}' });
  assert.equal((await webhook(req)).status, 200);
};

test('a recovered Premium checkout counts once by settlement time and loses credit after a full refund', async () => {
  const seconds = Math.floor(Date.now() / 1000) - 10;
  const buyer = addUser('recovery@example.com');
  const landingExposure = { group: 'b_desktop', at: seconds * 1000 - 60_000, browserId: 'sample-guest' };
  await post(checkout, '/api/stripe/checkout', { landingExposure }, 'tok-' + buyer.uid, 'tt-cc=US', previewHeaders);
  await flushAfterResponse();
  const original = [...sessions.keys()].at(-1);
  assert.deepEqual(await readLandingPremium(db), {});
  const id = 'cs_recovery';
  sessions.set(id, { ...sessions.get(original), id, payment_intent: 'pi_recovery',
    metadata: { userId: buyer.uid }, recovered_from: original });
  pay(id, buyer.email);
  await fireWebhook(id, 'checkout.session.async_payment_succeeded', seconds);
  await fireWebhook(id, 'checkout.session.async_payment_succeeded', seconds + 1);
  const payment = rows.get('payments/pi_recovery');
  assert.equal(payment.landingCheckoutId, original);
  assert.equal(payment.landingPaidAt, new Date(seconds * 1000).toISOString());
  assert.equal(payment.priceTest, undefined);
  assert.deepEqual(await readLandingPremium(db), { b_desktop: 1 });
  await fireRefund('pi_recovery', 250);
  assert.deepEqual(await readLandingPremium(db), { b_desktop: 1 });
  await fireRefund('pi_recovery', 999);
  assert.deepEqual(await readLandingPremium(db), {});
});

test('landing purchases need a real paid link in the original 24 hours, in any currency', async () => {
  const at = Math.floor(Date.now() / 1000) * 1000 - 2 * 86400000;
  const add = (id, time, override) => {
    rows.set(LANDING_CHECKOUTS + '/cs_' + id, { id, at, group: 'b_mobile' });
    rows.set('payments/' + id, { landingTest: LANDING_PREMIUM_TEST, status: 'succeeded', amount: 1299,
      currency: 'cad', landingCheckoutId: 'cs_' + id, landingPaidAt: new Date(time).toISOString(), ...override });
  };
  add('tooearly', at - 1000);
  add('late', at + 86400000);
  add('staff', at, { userId: 'internal' });
  add('gift', at, { gift: true });
  add('pending', at, { status: 'pending' });
  add('free', at, { amount: 0 });
  add('foreign', at, { landingTest: 'other' });
  add('missing', at, { landingCheckoutId: 'cs_absent' });
  add('future', Date.now() + 3600000);
  assert.deepEqual(await readLandingPremium(db), {});
  add('first', at);
  add('last', at + 86400000 - 1000);
  assert.deepEqual(await readLandingPremium(db), { b_mobile: 2 });
});

test('ineligible or malformed landing links never block checkout or reach Stripe', async () => {
  const exposure = { group: 'a_mobile', at: Date.now() - 1000, browserId: 'original-browser' };
  for (const [overrides, cookie, referer] of [
    [{}, 'tt-cc=US; tt-consent=denied'], [{}, 'tt-cc=GB'],
    [{}, 'tt-cc=US', 'https://www.tigertest.io/upgrade?redirect=%2Fks2-sats%2Fdashboard'],
    [{ group: 'bad.key' }], [{ at: Date.now() + 3600000 }], [{ at: Date.now() - 86400000 }], [{ browserId: '/' }],
  ]) {
    const response = await post(checkout, '/api/stripe/checkout', { landingExposure: { ...exposure, ...overrides } },
      undefined, cookie ?? 'tt-cc=US', { ...previewHeaders, ...(referer && { referer }) });
    assert.equal(response.status, 200);
    assert.equal(created.at(-1).metadata.landingTest, undefined);
  }
  await flushAfterResponse();
  assert.ok(![...rows.keys()].some(key => key.startsWith(LANDING_CHECKOUTS + '/')));
});

test('gift delivery uses the recipient preference at delivery, then keeps that language on retry', async () => {
  const recipientEmail = 'recipient@example.com';
  const sendAt = new Date(Date.now() + 86400000).toISOString();
  const response = await post(giftCheckout, '/api/gift/checkout', {
    recipientEmail, fromName: 'Ana', language: 'hu', occasion: 'birthday',
    sendNow: false, sendAt, timeZone: 'Europe/Budapest',
  });
  assert.equal(response.status, 200);
  assert.equal(created[0].locale, 'hu');
  const id = [...sessions.keys()][0];
  const { giftId } = created[0].metadata;
  const key = 'gifts/' + giftId;
  pay(id, 'buyer@example.com');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(receipts.length, 1);
  assert.match(receipts[0].html, /<html lang="hu">/);
  assert.match(receipts[0].subject, /ajándék/);
  assert.equal(rows.get(key).recipientLanguage, undefined);
  assert.equal(users.size, 0);
  const user = addUser(recipientEmail);
  rows.set('users/' + user.uid, { language: 'es' });
  rows.get(key).sendAt = new Date(0).toISOString();
  assert.equal(await deliverGift(giftId), 'sent');
  assert.match(receipts[1].html, /<html lang="es">/);
  assert.match(receipts[1].subject, /¡Feliz cumpleaños!/);
  rows.get(key).deliveredAt = null; // Uncertain delivery. Keep the idempotency key and payload paired.
  rows.set('users/' + user.uid, { language: 'ko' });
  assert.equal(await deliverGift(giftId), 'sent');
  assert.deepEqual(receipts[1], receipts[2]);
});

test('immediate gifts use checkout language for a guest recipient without creating an account', async () => {
  await post(giftCheckout, '/api/gift/checkout', { recipientEmail: 'friend@example.com', fromName: 'Ana', language: 'ja' });
  const id = [...sessions.keys()][0];
  pay(id, 'buyer@example.com');
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(receipts.length, 2);
  for (const msg of receipts) assert.match(msg.html, /<html lang="ja">/);
  assert.equal(users.size, 0);
});

for (const amount of [400, 999]) {
  test(`a ${amount}-cent gift refund before payment is counted once, including after a retry`, async () => {
    const { summarizeGifts } = require('../lib/giftAdmin.ts');
    const id = 'cs_gift', intent = 'pi_gift', giftId = 'example';
    const now = new Date().toISOString();
    rows.set('gifts/' + giftId, {
      status: 'pending', stripeSessionId: id, buyerUid: 'buyer', source: 'welcome', code: 'K7QM9XPDRT3W',
      fromName: 'A', recipientEmail: 'recipient@example.com', recipientName: 'B', message: '',
      sendNow: true, sendAt: now, createdAt: now,
    });
    sessions.set(id, { id, metadata: { gift: '1', giftId }, payment_intent: intent, currency: 'usd', amount_total: 999 });
    pay(id, 'buyer@example.com');
    await fireRefund(intent, amount);
    const pending = rows.get('pendingStripeRefunds/' + intent);
    assert.equal((await fireWebhook(id)).status, 200);
    assert.equal(rows.has('pendingStripeRefunds/' + intent), false);
    await fireRefund(intent, 100); // An older partial amount must never reduce the refund.
    assert.equal((await fireWebhook(id)).status, 200);

    const payment = rows.get('payments/' + intent);
    assert.equal(payment.status, amount === 999 ? 'refunded' : 'partially_refunded');
    assert.equal(payment.refundedCents, amount);
    assert.equal(payment.refundedAt, pending.refundedAt);
    const gift = rows.get('gifts/' + giftId);
    assert.equal(gift.status, 'paid');
    assert.equal(receipts.length, 2); // One buyer receipt and one delivery, even on replay.
    const report = summarizeGifts([{ id: giftId, ...gift }], [payment], new Set());
    assert.equal(report.revenueCents, 999 - amount);
    assert.equal(report.bySource.find(row => row.source === 'welcome').revenueCents, 999 - amount);
  });
}

test('full refund before purchase confirmation remains fully refunded after older partial events and purchase retries', async () => {
  await post(checkout, '/api/stripe/checkout', { paywallPreviewId: previewId, paywallTest: activeTest }, undefined, 'tt-cc=US', previewHeaders);
  const id = [...sessions.keys()].pop();
  const intent = 'pi_' + id;
  const payment = 'payments/' + intent;
  await fireRefund(intent, 999);
  await fireRefund(intent, 500);
  assert.equal(rows.has(payment), false);
  pay(id, 'refunded@example.com');
  assert.equal((await fireWebhook(id)).status, 200);
  await flushAfterResponse();
  await fireRefund(intent, 500);
  assert.equal((await fireWebhook(id)).status, 200);
  assert.equal(rows.get(payment).paywallPreviewId, previewId);
  assert.equal(rows.get(payment).status, 'refunded');
  assert.equal(rows.get(payment).refundedCents, 999);
  assert.equal(rows.has('pendingStripeRefunds/' + intent), false);
});

const walletBody = { checkoutMode: 'wallet', returnPath: '/ccat/stats?tab=community', checkoutDevice: 'mobile', checkoutItem: 'ccat_stats', paywallPreviewId: previewId, paywallTest: activeTest };
const startWallet = (token, cookies = 'tt-cc=US', fields = {}) =>
  post(checkout, '/api/stripe/checkout', { ...walletBody, ...fields }, token, cookies, previewHeaders);
const walletClick = (id, sessionId, cookies = 'tt-cc=US') =>
  post(previewExposure, '/api/analytics/paywall-preview', { id, sessionId, kind: 'wallet_started', paywallTest: activeTest }, undefined, cookies, previewHeaders);

const walletCookie = response => {
  const set = response.headers.get('set-cookie');
  assert.match(set, /^__Host-tt-wallet-[a-f0-9]{20}=[A-Za-z0-9_-]{32};/);
  assert.match(set, /; Path=\/;/i);
  assert.match(set, /; Secure/i);
  assert.match(set, /; HttpOnly/i);
  return set.split(';')[0];
};

test('the inline wallet returns an Elements session and a safe success path; hosted keeps its redirect', async () => {
  const buyer = addUser('wallet@example.com');
  const wallet = await startWallet('tok-' + buyer.uid, 'tt-cc=US', { returnUrl: 'https://outside.example', email: 'different@example.com' });
  assert.equal(wallet.status, 200);
  const data = await wallet.json();
  const params = created[0];
  assert.equal(params.ui_mode, 'custom');
  assert.deepEqual(params.payment_method_types, ['card']);
  assert.deepEqual(params.adaptive_pricing, { enabled: false });
  assert.equal(params.customer, undefined);
  assert.equal(params.customer_email, buyer.email);
  assert.equal(params.customer_creation, 'always');
  assert.equal(params.metadata.userId, buyer.uid);
  assert.equal(params.after_expiration, undefined, 'unopened wallets must not send recovery emails');
  // A wallet session lives about as long as Stripe allows at minimum, not the default day.
  const ttl = params.expires_at - Math.floor(Date.now() / 1000);
  assert.ok(ttl >= 30 * 60 && ttl <= 32 * 60, `wallet session expires in ${ttl}s`);
  assert.equal(params.success_url, undefined);
  assert.equal(params.cancel_url, undefined);
  assert.equal(params.line_items[0].price, 'price_usd');
  assert.equal(data.clientSecret, data.sessionId + '_secret_test');
  assert.equal(data.returnUrl, 'https://www.tigertest.io/ccat/stats?tab=community&session_id=' + data.sessionId + '&success=true');
  assert.equal(params.return_url, data.returnUrl.replace(data.sessionId, '{CHECKOUT_SESSION_ID}'));
  assert.equal(wallet.headers.get('set-cookie'), null);

  const hosted = await post(checkout, '/api/stripe/checkout', {}, 'tok-' + buyer.uid);
  assert.match((await hosted.json()).checkoutUrl, /^https:\/\/checkout\.stripe\.test/);
  assert.equal(created[1].after_expiration.recovery.enabled, true);
  assert.equal(created[1].ui_mode, undefined);
  assert.equal(created[1].expires_at, undefined, 'hosted checkout keeps Stripe\'s default expiry');
});

test('wallet preparation consumes neither real checkout starts nor the hosted guest checkout allowance', async () => {
  const wallet = await startWallet();
  const data = await wallet.json();
  assert.equal(wallet.status, 200);
  const exp = 'paywallApplePayExposures/' + previewId;
  assert.ok(rows.has(exp));
  assert.equal(rows.get(exp).checkoutAt, undefined);
  assert.equal(created[0].after_expiration, undefined);
  assert.equal((await walletClick(previewId, '../bad')).status, 400);
  assert.equal((await walletClick('e1353b1e-c5d5-444e-a238-23ea214ad660', data.sessionId)).status, 204);
  assert.equal((await walletClick(previewId, 'cs_other')).status, 204);
  assert.equal((await walletClick(previewId, data.sessionId, 'tt-cc=US; tt-consent=denied')).status, 403);
  assert.equal(rows.get(exp).checkoutAt, undefined);
  assert.equal((await walletClick(previewId, data.sessionId)).status, 204);
  const first = rows.get(exp).checkoutAt;
  assert.ok(first);
  assert.equal((await walletClick(previewId, data.sessionId)).status, 204);
  assert.equal(rows.get(exp).checkoutAt, first);
  const { GUEST_CHECKOUTS_PER_IP_PER_DAY } = require('../lib/server/guestCheckout.ts');
  for (let i = 1; i < GUEST_CHECKOUTS_PER_IP_PER_DAY; i++) assert.equal((await startWallet()).status, 200);
  assert.equal((await startWallet()).status, 429);
  assert.equal((await post(checkout, '/api/stripe/checkout', {})).status, 200);
});

test('guest wallet claim reuses a browser key across mounts, salts every session, and accepts either first tab', async () => {
  const first = await startWallet();
  const tab1 = walletCookie(first);
  const firstId = (await first.json()).sessionId;
  const concurrent = await startWallet();
  const tab2 = walletCookie(concurrent);
  assert.notEqual(tab1.split('=')[0], tab2.split('=')[0]);
  const jar = tab1 + '; ' + tab2;
  const next = await startWallet(undefined, jar);
  assert.equal(walletCookie(next), tab1);
  assert.notEqual(created[0].metadata.guestKey, created[2].metadata.guestKey);
  assert.notEqual(created[0].metadata.walletGuestSalt, created[2].metadata.walletGuestSalt);

  const latest = (await next.json()).sessionId;
  pay(firstId, 'first@example.com');
  await fireWebhook(firstId);
  assert.ok(rows.get('paywallApplePayExposures/' + previewId).checkoutAt, 'paying covers a lost start beacon');
  assert.equal(rows.get('payments/pi_' + firstId).paywallPreviewId, previewId);
  assert.equal((await post(purchaseReceipt, '/api/stripe/purchase-receipt', { sessionId: firstId }, undefined, jar)).status, 200);
  assert.equal((await post(purchaseReceipt, '/api/stripe/purchase-receipt', { sessionId: firstId }, undefined, tab2)).status, 202);
  assert.equal((await back(firstId, tab2)).body.status, 'other_browser');
  assert.equal((await back(firstId, jar)).body.status, 'sign_in');
  pay(latest, 'second@example.com');
  assert.equal((await back(latest, jar)).body.status, 'sign_in');
});

// Route the real browser reporter's request through the receipt API, including
// the original guest browser's cookie or the signed-in buyer's bearer token.
function purchaseBrowser(t) {
  const events = [], reads = [];
  const storage = new Map();
  let claimCookie;
  const globals = {
    window: { location: { pathname: '/rbt/dashboard' }, setTimeout: fn => fn(), gtag: (...args) => events.push(args) },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    fetch: async (path, init) => {
      const headers = new Headers(init.headers);
      if (claimCookie) headers.set('cookie', claimCookie);
      const response = await purchaseReceipt(new NextRequest('https://www.tigertest.io' + path, { ...init, headers }));
      reads.push([path, response.status]);
      return response;
    },
  };
  for (const [name, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]);
  }
  t.after(() => { browserAuth.currentUser = null; });
  return async (sessionId, token, cookies, value) => {
    claimCookie = cookies;
    browserAuth.currentUser = token ? { getIdToken: async () => token } : null;
    await Promise.all([reportConfirmedPurchase(sessionId), reportConfirmedPurchase(sessionId)]);
    await reportConfirmedPurchase(sessionId);
    assert.deepEqual(reads.splice(0), [['/api/stripe/purchase-receipt', 200]]);
    assert.deepEqual(events.splice(0), [['event', 'purchase', {
      transaction_id: sessionId, value, currency: 'USD',
      items: [{ item_id: 'tigertest_premium', item_name: 'Tigertest Premium', price: value, currency: 'USD', quantity: 1 }],
      exam_id: 'rbt', paywall_location: 'rbt_dashboard', checkout_item: 'exam_rbt_set_4',
      checkout_device: 'mobile', buyer_state: token ? 'signed_in' : 'guest',
    }]]);
  };
}

test('card and wallet both use the US server quote, report one confirmed GA purchase per guest or signed-in buyer and reject stale quotes', async t => {
  const assertPurchase = purchaseBrowser(t);
  const { priceAssignment, PRICE_TESTS } = require('../lib/server/usPremiumPrice.ts');
  const old = process.env.US_PREMIUM_PRICE_TEST;
  try {
    process.env.US_PREMIUM_PRICE_TEST = 'split';
    const test = PRICE_TESTS.split;
    const saw = new Set();
    for (let i = 0; i < 100 && saw.size < 2; i++) {
      const browserId = 'price-test-browser-' + i;
      const assigned = priceAssignment(test, browserId);
      if (saw.has(assigned.arm)) continue;
      saw.add(assigned.arm);
      const body = {
        location: 'rbt_dashboard', returnPath: '/rbt/dashboard', checkoutDevice: 'mobile', checkoutItem: 'exam_rbt_set_4',
        priceOffer: { test, browserId }, displayedPrice: assigned.price,
        landingExposure: { group: 'a_mobile', at: Date.now() - 1000, browserId },
      };
      const launch = (params, cookies = 'tt-cc=US', token) => post(checkout, '/api/stripe/checkout', params, token, cookies, previewHeaders);
      for (const checkoutMode of [undefined, 'wallet']) {
        for (const signedIn of [false, true]) {
          const email = 'price' + created.length + '@example.com';
          const token = signedIn ? 'tok-' + addUser(email).uid : undefined;
          const response = await launch({ ...body, checkoutMode }, 'tt-cc=US', token);
          assert.equal(response.status, 200);
          assert.deepEqual((await response.json()).checkoutPrice, assigned.price);
          const params = created.at(-1);
          const cents = assigned.arm === 'higher' ? 1699 : 999;
          assert.equal(params.line_items[0].price_data.unit_amount, cents);
          assert.equal(params.line_items[0].price_data.currency, 'usd');
          assert.equal(params.line_items[0].price_data.product, 'prod');
          assert.equal(params.adaptive_pricing.enabled, false);
          assert.equal(params.metadata.priceTest, test);
          assert.equal(params.metadata.landingTest, LANDING_PREMIUM_TEST);
          assert.equal(params.metadata.checkoutDevice, 'mobile');
          assert.ok(!JSON.stringify(params).includes(browserId));
          assert.ok(!JSON.stringify(params).includes(assigned.id));
          const sessionId = [...sessions.keys()].at(-1);
          const cookies = response.headers.get('set-cookie')?.split(';')[0];
          pay(sessionId, email);
          assert.equal((await readReceipt(sessionId, token, cookies)).status, 202);
          assert.equal((await fireWebhook(sessionId)).status, 200);
          await flushAfterResponse();
          assert.deepEqual(rows.get('premiumPriceCheckouts/' + sessionId), { id: assigned.id, test });
          const link = rows.get(LANDING_CHECKOUTS + '/' + sessionId);
          assert.match(link.id, /^[a-f0-9]{64}$/);
          assert.notEqual(link.id, assigned.id);
          assert.deepEqual(link, { id: link.id, group: 'a_mobile', at: body.landingExposure.at });
          for (const field of Object.values(link)) assert.ok(!JSON.stringify(params).includes(String(field)));
          const payment = rows.get('payments/pi_' + sessionId);
          assert.equal(payment.landingCheckoutId, sessionId);
          assert.equal(payment.landingTest, LANDING_PREMIUM_TEST);
          assert.equal(payment.landingPaidAt, payment.pricePaidAt);
          assert.equal(payment.priceCheckoutId, sessionId);
          assert.equal(payment.priceTest, test);
          assert.ok(Number.isFinite(Date.parse(payment.pricePaidAt)));
          assert.equal(payment.amount, cents);
          assert.equal(payment.currency, 'usd');
          await assertPurchase(sessionId, token, cookies, cents / 100);
        }
      }
      const before = created.length;
      assert.equal((await launch({ ...body, displayedPrice: { currency: 'usd', amount: 0.99 } })).status, 409);
      assert.equal((await launch(body, 'tt-cc=US; tt-consent=denied')).status, 409);
      assert.equal((await launch({ ...body, displayedPrice: undefined })).status, 409);
      assert.equal((await launch({ displayedPrice: { currency: 'cad', amount: 9.99 } })).status, 409);
      process.env.US_PREMIUM_PRICE_TEST = 'off';
      assert.equal((await launch(body)).status, 409);
      assert.equal(created.length, before);
      process.env.US_PREMIUM_PRICE_TEST = 'split';
    }
    assert.equal(saw.size, 2);
    assert.deepEqual(await readLandingPremium(db), { a_mobile: 2 }, 'only one buyer per exposed browser, across both prices');
    await startGuest();
    assert.equal(created.at(-1).line_items[0].price, 'price_usd', 'an old browser that saw no experimental quote keeps the original price');
    assert.equal(created.at(-1).metadata.priceTest, undefined);
  } finally {
    if (old === undefined) delete process.env.US_PREMIUM_PRICE_TEST;
    else process.env.US_PREMIUM_PRICE_TEST = old;
  }
});
