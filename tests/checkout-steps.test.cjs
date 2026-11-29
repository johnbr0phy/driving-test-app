// Exercise the real checkout click handler without sending a payment or analytics.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { beforeEach, test } = require('node:test');
const Module = require('node:module');
const { checkoutDeviceFor, checkoutItemId, checkoutExamId } = require('../lib/checkoutSteps.ts');

const auth = {};
const originalLoad = Module._load;
let startCheckout, prepareApplePayCheckout, trackPaywallDismissed, paywall;
try {
  Module._load = function(request, parent, main) {
    if (request === '@/lib/firebase') return { auth };
    if (request === '@/lib/funnel') return { checkoutAttribution: () => ({}) };
    if (request === '@/lib/enrollment') return {};
    return originalLoad.call(this, request, parent, main);
  };
  ({ startCheckout, prepareApplePayCheckout } = require('../lib/startCheckout.ts'));
  paywall = require('../lib/paywallExperiment.ts');
  ({ trackPaywallDismissed } = require('../lib/analytics.ts'));
} finally { Module._load = originalLoad; }

const opts = { location: 'rbt_dashboard', feature: 'rbt_premium', itemId: 'exam_rbt_test_5' };
const mobileUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1';
let events, requests, storage, response;
beforeEach(() => {
  events = []; requests = []; storage = new Map();
  auth.authStateReady = async () => {};
  auth.currentUser = null;
  global.window = { location: { hostname: 'www.tigertest.io', pathname: '/rbt/dashboard', origin: 'https://www.tigertest.io' },
    gtag(_type, name, params) { events.push({ name, params }); } };
  Object.defineProperty(global, 'navigator', { configurable: true, value: { userAgent: mobileUA, maxTouchPoints: 5 } });
  global.document = { cookie: 'tt-cc=US' };
  global.localStorage = { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) };
  global.alert = () => {};
  response = () => Response.json({ checkoutUrl: 'https://checkout.stripe.test/' });
  global.fetch = async (url, options) => { requests.push(JSON.parse(options.body)); return response(); };
});

test('preserves the tapped RBT step and feature on dismissal, click and successful handoff', async () => {
  trackPaywallDismissed(opts.location, opts.itemId);
  await startCheckout(opts);
  assert.deepEqual(events.map(e => e.name), ['paywall_dismissed', 'checkout_click', 'begin_checkout']);
  for (const { params } of events) {
    assert.equal(params.exam_id, 'rbt');
    assert.equal(params.paywall_location, opts.location);
    assert.equal(params.checkout_item, opts.itemId);
    assert.equal(params.buyer_state, 'guest');
    assert.equal(params.checkout_device, 'mobile');
  }
  assert.equal(events[2].params.location, opts.feature);
  assert.equal(requests[0].checkoutItem, opts.itemId);
  assert.equal(requests[0].checkoutDevice, 'mobile');
  assert.equal(window.location.href, 'https://checkout.stripe.test/');
});

test('reports bounded failure reasons and only one click per attempt', async t => {
  t.mock.method(console, 'error', () => {});
  for (const [expected, fail] of [
    ['auth_restore', () => { auth.authStateReady = async () => { throw Error('sensitive'); }; }],
    ['auth_token', () => { auth.currentUser = { getIdToken: async () => { throw Error('sensitive'); } }; }],
    ['network', () => { response = () => { throw Error('sensitive'); }; }],
    ['rate_limited', () => { response = () => Response.json({ error: 'sensitive' }, { status: 429 }); }],
    ['server', () => { response = () => new Response('sensitive', { status: 503 }); }],
    ['invalid_response', () => { response = () => Response.json({}); }],
  ]) {
    auth.authStateReady = async () => {}; auth.currentUser = null; events.length = 0;
    fail();
    await startCheckout(opts);
    assert.deepEqual(events.map(e => e.name), ['checkout_click', 'checkout_error']);
    assert.equal(events[1].params.error_reason, expected);
    assert.equal(events[1].params.buyer_state, expected === 'auth_restore' ? 'unknown' : expected === 'auth_token' ? 'signed_in' : 'guest');
    assert.ok(!JSON.stringify(events).includes('sensitive'));
  }
});

test('ineligible browsers still buy without sending checkout analytics or metadata', async () => {
  for (const block of [
    () => { document.cookie = 'tt-cc=DE'; },
    () => { document.cookie = ''; },
    () => { document.cookie = 'tt-cc=US; tt-consent=denied'; },
    () => { window.location.pathname = '/cogat-practice-test'; },
    () => { storage.set('tigertest-classes', '[{"code":"class"}]'); },
    () => { storage.set('tigertest-classes', 'malformed'); },
    () => { storage.set('tigertest-internal', '1'); },
    () => { navigator.webdriver = true; },
  ]) {
    document.cookie = 'tt-cc=US'; storage.clear(); window.location.pathname = '/rbt/dashboard'; navigator.webdriver = false;
    block();
    await startCheckout(opts);
    assert.equal(events.length, 0);
    assert.ok(!('checkoutDevice' in requests.at(-1)));
    assert.ok(!('checkoutItem' in requests.at(-1)));
    assert.equal(window.location.href, 'https://checkout.stripe.test/');
  }
});

test('signed-in token and successful navigation survive an analytics exception', async () => {
  auth.currentUser = { getIdToken: async () => 'private-token', email: 'learner@example.test' };
  window.gtag = () => { throw Error('analytics blocked'); };
  await startCheckout(opts);
  assert.equal(window.location.href, 'https://checkout.stripe.test/');
  assert.equal(requests[0].checkoutItem, opts.itemId);
});

test('only predefined feature patterns cross the payment boundary', () => {
  assert.equal(checkoutExamId('practice_test_4'), 'dmv');
  assert.equal(checkoutExamId('rbt_test'), 'rbt');
  assert.equal(checkoutItemId('exam_rbt_set_4', 'rbt_dashboard'), 'exam_rbt_set_4');
  assert.equal(checkoutItemId('exam_other_test_5', 'rbt_dashboard'), undefined);
  assert.equal(checkoutItemId('exam_rbt_learner_name', 'rbt_dashboard'), undefined);
  assert.equal(checkoutItemId('v2_sat_drill_algebra', 'sat_drill'), 'v2_sat_drill');
  assert.equal(checkoutItemId('v2_sat_drill', 'sat_drill'), 'v2_sat_drill');
  assert.equal(checkoutDeviceFor('Mozilla Mac OS X (Macintosh)', 5), 'tablet');
  assert.equal(checkoutDeviceFor('Mozilla/5.0 (Android 14; Tablet)', 5), 'tablet');
  assert.equal(checkoutDeviceFor('Mozilla/5.0 (Windows NT 10.0)', 0), 'desktop');
});

test('the first eligible English modal assigns once, retries failed exposure and joins the fresh checkout experiment', async () => {
  const tick = () => new Promise(resolve => setImmediate(resolve));
  assert.equal(paywall.paywallExperimentIdForCheckout(), undefined);
  assert.equal(await paywall.openPaywallExperiment('fr'), null);
  document.cookie = 'tt-cc=GB';
  assert.equal(await paywall.openPaywallExperiment('en'), null);
  document.cookie = 'tt-cc=US';
  window.location.pathname = '/upgrade';
  window.location.search = '?redirect=%2Fks2-sats%2Fdashboard';
  assert.equal(await paywall.openPaywallExperiment('en'), null);
  window.location.search = '';
  assert.equal(await paywall.openPaywallExperiment('en', 'elevenplus'), null);
  assert.equal(storage.size, 0);
  assert.equal(requests.length, 0);

  document.cookie = 'tt-cc=GB; tt-consent=granted';
  response = () => new Response(null, {status: 503});
  const visit = await paywall.openPaywallExperiment('en');
  assert.ok(['classic', 'john'].includes(visit.arm));
  assert.equal(visit.hit, 1);
  const id = paywall.paywallExperimentIdForCheckout();
  assert.ok(id);
  await tick();
  response = () => Response.json({checkoutUrl: 'https://checkout.stripe.test/'});
  window.location.pathname = '/ccat/dashboard';
  assert.deepEqual(await paywall.openPaywallExperiment('en'), visit);
  assert.deepEqual(await paywall.openPaywallExperiment('en'), visit);
  await tick();
  const paywallTest = 'paywallJohnClassicApplePay1';
  assert.deepEqual(requests, [{paywallTest, id, kind: 'exposed'}, {paywallTest, id, kind: 'exposed'}]);

  paywall.recordPaywallFreeExit();
  paywall.recordPaywallFreeExit();
  await tick();
  assert.deepEqual(requests.at(-1), {paywallTest, id, kind: 'continued'});
  assert.equal(requests.length, 3);
  await startCheckout(opts);
  assert.equal(requests.at(-1).paywallPreviewId, id);
  assert.equal(requests.at(-1).paywallTest, paywallTest);
  assert.ok(!('paywallVariant' in requests.at(-1)));
  assert.equal(paywall.paywallExperimentIdForCheckout('elevenplus'), undefined);
  assert.equal(paywall.paywallExperimentIdForCheckout(undefined, '/cogat/dashboard'), undefined);
  document.cookie = 'tt-cc=GB; tt-consent=denied';
  assert.equal(await paywall.openPaywallExperiment('en'), null);
  assert.equal(paywall.paywallExperimentIdForCheckout(), undefined);
});

test('both halves keep their assignment across English web devices and share the return-copy schedule', async () => {
  const { applePayPaywallArm } = require('../lib/paywallPreviewTestIds.ts');
  const testId = 'paywallJohnClassicApplePay1';
  const gap = 10 * 60_000;
  const now = Date.now();
  navigator.userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X)';
  navigator.maxTouchPoints = 0;
  const oldId = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  storage.set('tigertest-paywallPreview1', oldId);
  storage.set('tigertest-paywall-test', JSON.stringify({test: 'paywallJohn1', variant: 'john', seen: true, hits: 3}));
  assert.equal(paywall.paywallExperimentIdForCheckout(), undefined);
  await startCheckout(opts);
  assert.equal(requests.at(-1).paywallTest, undefined);
  assert.equal(requests.at(-1).paywallPreviewId, undefined);

  const first = await paywall.openPaywallExperiment('en', 'rbt', now);
  const freshId = paywall.paywallExperimentIdForCheckout();
  assert.notEqual(freshId, oldId);
  assert.deepEqual(first, {arm: applePayPaywallArm(freshId), hit: 1});
  const arms = [...'0123456789abcdef'].map(hex => applePayPaywallArm(hex + oldId.slice(1)));
  assert.deepEqual(arms, [...Array(8).fill('classic'), ...Array(8).fill('john')]);
  for (const [id, arm] of [['0' + oldId.slice(1), 'classic'], [oldId, 'john']]) {
    storage.set('tigertest-' + testId, JSON.stringify({id, hit: 1, hitAt: now}));
    navigator.maxTouchPoints = 5; // iPad desktop user agent.
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'ccat', now + gap), {arm, hit: 1});
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'ccat', now + gap + 1), {arm, hit: 2});
    navigator.userAgent = mobileUA;
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'rbt', now + 3 * gap), {arm, hit: 3});
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'rbt', now + 4 * gap), {arm, hit: 3});
  }
  // Flush beacons before the mocks are reset for the next test.
  await new Promise(resolve => setImmediate(resolve));
});

test('two concurrent first opens share a browser ID and a closed waiting dialog never enrolls', async () => {
  let queue = Promise.resolve();
  navigator.locks = { request(_key, _options, callback) { return queue = queue.then(callback); } };
  const controller = new AbortController();
  const canceled = paywall.openPaywallExperiment('en', 'rbt', Date.now(), controller.signal);
  controller.abort();
  assert.equal(await canceled, null);
  assert.equal(storage.size, 0);
  const visits = await Promise.all([paywall.openPaywallExperiment('en'), paywall.openPaywallExperiment('en')]);
  assert.deepEqual(visits[0], visits[1]);
  const id = paywall.paywallExperimentIdForCheckout();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(requests, [{paywallTest: 'paywallJohnClassicApplePay1', id, kind: 'exposed'}]);
  document.documentElement = { lang: 'es' };
  await startCheckout(opts);
  assert.equal(requests.at(-1).paywallTest, undefined);
  assert.equal(requests.at(-1).paywallPreviewId, undefined);
});

test('a failed signed-in account read falls back to standard checkout after auth settles', () => {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const account = { user: { uid: 'signed-in' }, loading: true };
  const store = { loadedUid: null, firestoreLoaded: true, isGuest: false };
  let hook;
  try {
    Module._load = function(request, parent, main) {
      if (request === 'next/navigation') return { usePathname: () => '/rbt/dashboard' };
      if (request === '@/contexts/LanguageContext') return { useTranslation: () => ({ language: 'en' }) };
      if (request === '@/contexts/AuthContext') return { useAuth: () => account };
      if (request === '@/store/useStore') return { useStore: selector => selector(store) };
      return originalLoad.call(this, request, parent, main);
    };
    hook = require('../hooks/usePaywallExperiment.ts').usePaywallExperiment;
  } finally { Module._load = originalLoad; }
  const render = () => renderToStaticMarkup(React.createElement(() => hook(true, 'rbt') === null ? 'standard' : 'pending'));
  assert.equal(render(), 'pending');
  account.loading = false;
  assert.equal(render(), 'standard');
  store.loadedUid = account.user.uid;
  assert.equal(render(), 'pending'); // Recovery can now resolve an assignment on the client.
  assert.equal(storage.size, 0);
});

test('an ineligible audience never gets enrolled or spoils a stored eligible assignment', async () => {
  const oldUA = navigator.userAgent;
  for (const [block, reset] of [
    [() => { window.location.pathname = '/admin/preview/paywall'; }, () => { window.location.pathname = '/rbt/dashboard'; }],
    [() => { storage.set('tigertest-classes', '[{"code":"class"}]'); }, () => storage.clear()],
    [() => { navigator.webdriver = true; }, () => { navigator.webdriver = false; }],
    [() => { storage.set('tigertest-internal', '1'); }, () => storage.clear()],
    [() => { navigator.userAgent += ' TigerTestApp'; }, () => { navigator.userAgent = oldUA; }],
  ]) {
    block();
    assert.equal(await paywall.openPaywallExperiment('en'), null);
    assert.equal(paywall.paywallExperimentIdForCheckout(), undefined);
    reset();
  }
  assert.equal(storage.size, 0);
  assert.deepEqual(requests, []);
});

test('shared paywall child-course exclusions match every current exam dashboard', () => {
  const {TEST_CATALOG} = require('../lib/testCatalog.ts');
  const {isChildPath} = require('../lib/privacyRegion.ts');
  const {childPreviewContext} = require('../lib/paywallPreviewContext.ts');
  for (const exam of TEST_CATALOG) {
    assert.equal(childPreviewContext('/upgrade', '', exam.id), isChildPath(exam.dashboardHref), exam.id);
  }
});

test('wallet preparation stays out of the funnel until the buyer opens the sheet', async () => {
  const paywallTest = 'paywallJohnClassicApplePay1';
  const id = '88888888-8888-4888-8888-888888888888';
  storage.set('tigertest-' + paywallTest, JSON.stringify({id, hit: 1, hitAt: Date.now()}));
  response = () => Response.json({ sessionId: 'cs_wallet', clientSecret: 'cs_wallet_secret_example',
    returnUrl: 'https://www.tigertest.io/rbt/dashboard?session_id=cs_wallet&success=true' });
  const checkout = await prepareApplePayCheckout({ ...opts, returnPath: '/rbt/dashboard' });
  assert.equal(requests[0].checkoutMode, 'apple_pay');
  assert.equal(requests[0].paywallTest, paywallTest);
  assert.equal(requests[0].paywallPreviewId, id);
  assert.equal(requests[0].checkoutItem, opts.itemId);
  assert.equal(checkout.isGuest, true);
  assert.equal(window.location.href, undefined);
  assert.deepEqual(events, []);
  // A cancelled Apple Pay sheet is a click only: no begin_checkout, no experiment checkout start.
  checkout.onClick();
  assert.deepEqual(events.map(e => e.name), ['checkout_click']);
  assert.equal(events[0].params.checkout_item, opts.itemId);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests.length, 1, 'cancel records no wallet_started');
  checkout.onConfirm();
  assert.deepEqual(events.map(e => e.name), ['checkout_click', 'begin_checkout']);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(requests.at(-1), {paywallTest, id, kind: 'wallet_started', sessionId: 'cs_wallet'});
  assert.equal(await checkout.alreadyPremium(), false, 'a guest has no account to check');
  auth.currentUser = { uid: 'another-buyer' };
  assert.equal(checkout.isCurrentBuyer(), false);
  checkout.onClick();
  checkout.onConfirm();
  assert.equal(events.length, 2);
});

test('v1 results and drill paywalls report their own exam, the DMV keeps its bare names', () => {
  const { checkoutLocation } = require('../lib/checkoutSteps.ts');
  const { purchaseExam } = require('../lib/purchaseAttribution.ts');
  assert.equal(checkoutLocation('dmv', 'results'), 'results_page');
  assert.equal(checkoutLocation('dmv', 'drill'), 'drill');
  for (const [where, location] of [['results', 'cdl_results'], ['drill', 'cdl_drill']]) {
    assert.equal(checkoutLocation('cdl', where), location);
    assert.equal(checkoutExamId(location), 'cdl');
    assert.equal(purchaseExam(location), 'cdl');
    assert.equal(checkoutItemId('results_drill_rates', location), 'results_drill_rates');
  }
  assert.equal(checkoutExamId('results_page'), 'dmv');
  assert.equal(checkoutExamId('drill'), 'dmv');
  // The shared v1 components pass the family location and the exam's dashboard.
  const fs = require('node:fs');
  const results = fs.readFileSync('components/exam/ExamResultsPage.tsx', 'utf8');
  assert.match(results, /useUpgradeFlow\(checkoutLocation\(examFamilyId\(exam\), "results"\), routes\.dashboard, exam\.id\)/);
  const drill = fs.readFileSync('components/MissDrill.tsx', 'utf8');
  assert.match(drill, /useUpgradeFlow\(checkoutLocation\(.*, "drill"\), routes\.dashboard, drillExam\?\.id\)/);
  assert.ok(!/useUpgradeFlow\("(results_page|drill)"\)/.test(results + drill));
});

test('unavailable wallet and invalid wallet returns do not redirect, alert or report a checkout', async () => {
  global.alert = () => assert.fail('wallet setup must leave the normal checkout available');
  response = () => new Response(null, { status: 503 });
  await assert.rejects(prepareApplePayCheckout(opts));
  response = () => Response.json({ sessionId: 'cs_bad', clientSecret: 'example', returnUrl: 'https://example.org/' });
  await assert.rejects(prepareApplePayCheckout(opts));
  assert.deepEqual(events, []);
  assert.equal(window.location.href, undefined);
});
