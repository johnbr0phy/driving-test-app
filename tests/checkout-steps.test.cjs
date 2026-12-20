// Exercise the real checkout click handler without sending a payment or analytics.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { beforeEach, test } = require('node:test');
const Module = require('node:module');
const { checkoutDeviceFor, checkoutItemId, checkoutExamId } = require('../lib/checkoutSteps.ts');

const auth = {};
const originalLoad = Module._load;
let startCheckout, prepareWalletCheckout, trackPaywallDismissed, paywall, landingExposure;
try {
  Module._load = function(request, parent, main) {
    if (request === '@/lib/firebase') return { auth };
    if (request === '@/lib/funnel') return { checkoutAttribution: () => ({}), layoutActivityExposure: () => landingExposure };
    if (request === '@/lib/enrollment') return { getBrowserId: () => 'example-browser-42' };
    return originalLoad.call(this, request, parent, main);
  };
  ({ startCheckout, prepareWalletCheckout } = require('../lib/startCheckout.ts'));
  paywall = require('../lib/paywallExperiment.ts');
  ({ trackPaywallDismissed } = require('../lib/analytics.ts'));
} finally { Module._load = originalLoad; }

const opts = { location: 'rbt_dashboard', feature: 'rbt_premium', itemId: 'exam_rbt_test_5' };
const mobileUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1';
let events, requests, storage, response;
beforeEach(() => {
  events = []; requests = []; storage = new Map();
  landingExposure = undefined;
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
  assert.equal(events[2].params.value, undefined, 'a missing session total must not become a $9.99 checkout');
  assert.equal(requests[0].checkoutItem, opts.itemId);
  assert.equal(requests[0].checkoutDevice, 'mobile');
  assert.equal(requests[0].landingExposure, undefined);
  assert.equal(window.location.href, 'https://checkout.stripe.test/');
});

test('checkout sends the interface language independently of exam or analytics consent', async () => {
  document.cookie = 'tt-lang=hu; tt-consent=denied';
  await startCheckout(opts);
  assert.equal(requests.at(-1).language, 'hu');
  assert.equal(events.length, 0);
});

test('an unresolved paywall quote has no guessed value and checkout uses the Stripe session currency', async () => {
  const { trackViewItem } = require('../lib/analytics.ts');
  trackViewItem(opts.feature);
  assert.equal(events[0].name, 'view_item');
  assert.equal(events[0].params.value, undefined);
  assert.equal(events[0].params.currency, undefined);
  assert.equal(events[0].params.items[0].price, undefined);
  response = () => Response.json({
    checkoutUrl: 'https://checkout.stripe.test/',
    checkoutPrice: { amount: 12.99, currency: 'cad' },
  });
  await startCheckout(opts);
  const { name, params } = events.at(-1);
  assert.equal(name, 'begin_checkout');
  assert.equal(params.currency, 'CAD');
  assert.equal(params.value, 12.99);
  assert.equal(params.items[0].price, 12.99);
  assert.equal(params.items[0].currency, 'CAD');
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
  landingExposure = { group: 'b_mobile', at: Date.now() };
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
    assert.ok(!('landingExposure' in requests.at(-1)));
    assert.equal(window.location.href, 'https://checkout.stripe.test/');
  }
});

test('an upgrade from a child exam or unreadable landing data never blocks checkout or links the layout', async () => {
  landingExposure = { group: 'b_mobile', at: Date.now() };
  window.location.pathname = '/upgrade';
  window.location.search = '?redirect=%2Fks2-sats%2Fdashboard';
  await startCheckout(opts);
  window.location.search = '';
  await startCheckout({ ...opts, originExamId: 'ks2' });
  await startCheckout({ ...opts, returnPath: '/times-tables/dashboard' });
  landingExposure = { get group() { throw Error('unavailable'); } };
  await startCheckout(opts);
  assert.equal(requests.length, 4);
  assert.ok(requests.every(body => !('landingExposure' in body)));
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

test('after the John test ended, an eligible English modal shows Classic, reports nothing and checks out without experiment fields', async () => {
  const tick = () => new Promise(resolve => setImmediate(resolve));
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
  const visit = await paywall.openPaywallExperiment('en');
  assert.deepEqual(visit, {arm: 'classic', hit: 1});
  window.location.pathname = '/ccat/dashboard';
  assert.deepEqual(await paywall.openPaywallExperiment('en'), visit);
  await tick();
  assert.deepEqual(requests, [], 'no exposure or free-exit beacons');
  assert.equal(paywall.recordPaywallFreeExit, undefined);
  assert.equal(paywall.paywallExperimentIdForCheckout, undefined);
  await startCheckout(opts);
  assert.equal(requests.at(-1).paywallTest, undefined);
  assert.equal(requests.at(-1).paywallPreviewId, undefined);
  document.cookie = 'tt-cc=GB; tt-consent=denied';
  assert.equal(await paywall.openPaywallExperiment('en'), null);
});

test('both former halves now see Classic and keep the return-copy schedule across English web devices', async () => {
  const { applePayPaywallArm } = require('../lib/paywallPreviewTestIds.ts');
  const testId = 'paywallJohnClassicApplePay1';
  const gap = 10 * 60_000;
  const now = Date.now();
  navigator.userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X)';
  navigator.maxTouchPoints = 0;
  const oldId = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  storage.set('tigertest-paywallPreview1', oldId);
  storage.set('tigertest-paywall-test', JSON.stringify({test: 'paywallJohn1', variant: 'john', seen: true, hits: 3}));
  assert.deepEqual(await paywall.openPaywallExperiment('en', 'rbt', now), {arm: 'classic', hit: 1});
  // The archived arm split is unchanged for reading old results.
  const arms = [...'0123456789abcdef'].map(hex => applePayPaywallArm(hex + oldId.slice(1)));
  assert.deepEqual(arms, [...Array(8).fill('classic'), ...Array(8).fill('john')]);
  for (const id of ['0' + oldId.slice(1), oldId]) {
    storage.set('tigertest-' + testId, JSON.stringify({id, hit: 1, hitAt: now}));
    navigator.maxTouchPoints = 5; // iPad desktop user agent.
    navigator.userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X)';
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'ccat', now + gap), {arm: 'classic', hit: 1});
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'ccat', now + gap + 1), {arm: 'classic', hit: 2});
    navigator.userAgent = mobileUA;
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'rbt', now + 3 * gap), {arm: 'classic', hit: 3});
    assert.deepEqual(await paywall.openPaywallExperiment('en', 'rbt', now + 4 * gap), {arm: 'classic', hit: 3});
    await startCheckout(opts);
    assert.equal(requests.at(-1).paywallTest, undefined, 'a browser enrolled before the end checks out outside the test');
    assert.equal(requests.at(-1).paywallPreviewId, undefined);
  }
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(requests.every(body => !('kind' in body)), 'no experiment beacons');
});

test('two concurrent first opens share one visit count and a closed waiting dialog stores nothing', async () => {
  let queue = Promise.resolve();
  navigator.locks = { request(_key, _options, callback) { return queue = queue.then(callback); } };
  const controller = new AbortController();
  const canceled = paywall.openPaywallExperiment('en', 'rbt', Date.now(), controller.signal);
  controller.abort();
  assert.equal(await canceled, null);
  assert.equal(storage.size, 0);
  const visits = await Promise.all([paywall.openPaywallExperiment('en'), paywall.openPaywallExperiment('en')]);
  assert.deepEqual(visits, [{arm: 'classic', hit: 1}, {arm: 'classic', hit: 1}]);
  assert.equal(storage.size, 1);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(requests, []);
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

test('an ineligible audience never stores a visit count or sends a beacon', async () => {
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
  const checkout = await prepareWalletCheckout({ ...opts, returnPath: '/rbt/dashboard' });
  assert.equal(requests[0].checkoutMode, 'wallet');
  // The John test has ended: a browser enrolled before the end prepares its wallet outside it.
  assert.equal(requests[0].paywallTest, undefined);
  assert.equal(requests[0].paywallPreviewId, undefined);
  assert.equal(requests[0].checkoutItem, opts.itemId);
  assert.equal(checkout.isGuest, true);
  assert.equal(window.location.href, undefined);
  assert.deepEqual(events, []);
  // A cancelled wallet sheet is a click only: no begin_checkout.
  checkout.onClick('google_pay');
  assert.deepEqual(events.map(e => e.name), ['checkout_click']);
  assert.equal(events[0].params.checkout_item, opts.itemId);
  assert.equal(events[0].params.payment_type, 'google_pay');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests.length, 1, 'cancel records no wallet_started');
  checkout.onConfirm('google_pay');
  assert.deepEqual(events.map(e => e.name), ['checkout_click', 'begin_checkout']);
  assert.equal(events[1].params.payment_type, 'google_pay');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests.length, 1, 'confirm records no wallet_started either');
  assert.equal(await checkout.alreadyPremium(), false, 'a guest has no account to check');
  auth.currentUser = { uid: 'another-buyer' };
  assert.equal(checkout.isCurrentBuyer(), false);
  checkout.onClick();
  checkout.onConfirm();
  assert.equal(events.length, 2);
});

test('a declined analytics choice still lets a guest check out with Google Pay without tracking the wallet', async () => {
  document.cookie = 'tt-cc=US; tt-consent=denied';
  response = () => Response.json({ sessionId: 'cs_wallet', clientSecret: 'cs_wallet_secret_example',
    returnUrl: 'https://www.tigertest.io/rbt/dashboard?session_id=cs_wallet&success=true' });
  const checkout = await prepareWalletCheckout(opts);
  checkout.onClick('google_pay');
  checkout.onConfirm('google_pay');
  checkout.onError('google_pay');
  assert.deepEqual(events, []);
  assert.equal(requests[0].checkoutMode, 'wallet');
  assert.equal(requests[0].checkoutDevice, undefined);
  assert.equal(requests[0].checkoutItem, undefined);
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
  await assert.rejects(prepareWalletCheckout(opts));
  response = () => Response.json({ sessionId: 'cs_bad', clientSecret: 'example', returnUrl: 'https://example.org/' });
  await assert.rejects(prepareWalletCheckout(opts));
  assert.deepEqual(events, []);
  assert.equal(window.location.href, undefined);
});

test('wallet and hosted checkout use the same quoted US offer, and a stale wallet cannot confirm after consent changes', async () => {
  landingExposure = { group: 'a_desktop', at: Date.now() };
  const { loadPremiumPrice, recordVisiblePrice } = require('../lib/localPrice.ts');
  const testId = 'usPriceSplit2';
  const offer = { currency: 'usd', amount: 16.99 };
  const exposures = [];
  global.fetch = async (url, options) => {
    const data = options.body && JSON.parse(options.body);
    if (url === '/api/price') {
      if (!data) return Response.json({ country: 'US', currency: 'usd', amount: 9.99, test: testId });
      if (data.exposed) exposures.push(data);
      return Response.json({ test: testId, ...offer });
    }
    requests.push(data);
    return Response.json(data.checkoutMode === 'wallet' ? {
      sessionId: 'cs_s', clientSecret: 'secret', returnUrl: 'https://www.tigertest.io/rbt/dashboard?success=true', checkoutPrice: offer,
    } : { checkoutUrl: 'https://checkout.stripe.test/', checkoutPrice: offer });
  };
  await loadPremiumPrice();
  assert.equal((await loadPremiumPrice(true)).amount, 9.99, 'gift price is independent');
  const wallet = await prepareWalletCheckout(opts);
  assert.equal(exposures.length, 0, 'wallet preparation alone is not a visible offer');
  assert.equal(wallet.isCurrentBuyer(), true);
  assert.deepEqual(wallet.quote, { currency: 'usd', minorUnitsAmount: 1699 });
  await recordVisiblePrice('rbt');
  require('../lib/analytics.ts').trackViewItem(opts.feature);
  wallet.onConfirm('google_pay');
  await startCheckout(opts);
  const priced = events.filter(e => e.name === 'view_item' || e.name === 'begin_checkout');
  assert.deepEqual(priced.map(e => e.name), ['view_item', 'begin_checkout', 'begin_checkout']);
  for (const { params } of priced) {
    assert.equal(params.value, 16.99);
    assert.equal(params.currency, 'USD');
    assert.equal(params.items[0].price, 16.99);
  }
  assert.equal(exposures.length, 1);
  assert.equal(requests.length, 2);
  for (const body of requests) {
    assert.deepEqual(body.displayedPrice, offer);
    assert.deepEqual(body.priceOffer, { test: testId, browserId: 'example-browser-42' });
    assert.deepEqual(body.landingExposure, { ...landingExposure, browserId: 'example-browser-42' });
  }
  assert.ok(!JSON.stringify(events).includes('example-browser-42'));
  assert.ok(!JSON.stringify(events).includes(landingExposure.group));
  document.cookie = 'tt-cc=US; tt-consent=denied';
  assert.equal(wallet.isCurrentOffer(), false);
  const replacement = await prepareWalletCheckout(opts);
  assert.deepEqual(replacement.quote, { currency: 'usd', minorUnitsAmount: 999 });
  assert.equal(requests[2].priceOffer, undefined);
  assert.equal(requests[2].landingExposure, undefined);
  assert.deepEqual(requests[2].displayedPrice, { currency: 'usd', amount: 9.99 });
});
