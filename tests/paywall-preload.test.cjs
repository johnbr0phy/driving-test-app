require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

function stub(id, exports) {
  const filename = require.resolve(id);
  require.cache[filename] = { id: filename, filename, loaded: true, exports };
}

// Run the real ref, privacy checks, loader and probe. No Checkout Session is
// available to the preloader, including on a browser with both wallets.
let account, store;
stub('../hooks/useAccountNavigation.ts', { useAccountNavigation: () => account });
stub('../store/useStore.ts', { useStore: select => select(store) });
const loadStripe = test.mock.fn();
stub('@stripe/stripe-js/pure', { loadStripe });

function setup(t) {
  const observed = new Set();
  const storage = new Map();
  let notify;
  const win = Object.assign(new EventTarget(), {
    isSecureContext: true, location: { pathname: '/rbt/dashboard', search: '' },
    PaymentRequest: class {}, setTimeout, clearTimeout,
  });
  const host = { style: {}, setAttribute() {}, remove: test.mock.fn() };
  const doc = Object.assign(new EventTarget(), {
    visibilityState: 'visible', cookie: 'tt-cc=US',
    createElement: () => host, body: { appendChild() {} },
  });
  const events = {};
  const mount = test.mock.fn();
  const create = test.mock.fn(() => ({
    on: (event, handler) => { events[event] = handler; }, mount, destroy() {},
  }));
  const stripe = { elements: () => ({ create }), initCheckout: test.mock.fn() };
  loadStripe.mock.resetCalls();
  loadStripe.mock.mockImplementation(async () => stripe);
  const observer = class {
    constructor(callback) { notify = callback; }
    observe(button) { observed.add(button); }
    unobserve(button) { observed.delete(button); }
    disconnect() { observed.clear(); }
  };
  for (const [name, value] of Object.entries({
    window: win, document: doc, localStorage: { getItem: key => storage.get(key) ?? null },
    IntersectionObserver: observer, navigator: { userAgent: 'Mobile' },
  })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => old ? Object.defineProperty(globalThis, name, old) : delete globalThis[name]);
  }
  const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = 'pk_test';
  t.after(() => {
    if (key === undefined) delete process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    else process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = key;
  });
  for (const path of ['../hooks/useWalletPreload.ts', '../lib/paywallStripe.ts']) delete require.cache[require.resolve(path)];
  const { useWalletPreload } = require('../hooks/useWalletPreload.ts');
  const { walletPlaceholderHeight, probePaywallWallet } = require('../lib/paywallStripe.ts');
  account = { ready: true, user: null };
  store = { isGuest: true };
  function render(exam = 'rbt') {
    let ref;
    function Offer() { ref = useWalletPreload(exam); return null; }
    renderToStaticMarkup(React.createElement(Offer));
    return ref;
  }
  const show = (target, ratio = 1) => notify([{ target, intersectionRatio: ratio, isIntersecting: ratio > 0 }]);
  return { render, show, observed, stripe, mount, create, events, host, win, doc, storage, probePaywallWallet, walletPlaceholderHeight };
}

for (const [name, methods, height] of [
  ['Apple Pay', { applePay: true }, 48],
  ['Google Pay', { googlePay: true }, 48],
  ['both wallets', { applePay: true, googlePay: true }, 104],
  ['no eligible card', null, 0],
]) {
  test('visible Premium controls share one early Stripe check with checkout: ' + name, async t => {
    const f = setup(t);
    if (name === 'Apple Pay') {
      delete f.win.PaymentRequest;
      f.win.ApplePaySession = { canMakePayments: () => true };
    }
    const ref = f.render();
    const first = { isConnected: true, closest: () => null }, second = { ...first };
    const detach = ref(first);
    ref(second);
    f.show(first, 0);
    detach();
    f.show(first);
    assert.equal(loadStripe.mock.callCount(), 0);
    f.show(second);
    f.show(second);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(loadStripe.mock.callCount(), 1);
    assert.equal(f.observed.size, 0);
    assert.equal(f.mount.mock.callCount(), 1);
    assert.equal(f.stripe.initCheckout.mock.callCount(), 0);
    assert.equal(f.walletPlaceholderHeight(), 48);
    const pending = f.probePaywallWallet(f.stripe);
    f.host.offsetHeight = height;
    f.events.ready({ availablePaymentMethods: methods });
    assert.equal(await pending, Boolean(methods));
    assert.equal(await f.probePaywallWallet(f.stripe), Boolean(methods));
    assert.equal(f.walletPlaceholderHeight(), height);
    assert.equal(f.create.mock.callCount(), 1);
    assert.equal(f.host.remove.mock.callCount(), 1);
    assert.equal(f.stripe.initCheckout.mock.callCount(), 0);
  });
}

test('preloading excludes unresolved or paid accounts and sensitive or inactive surfaces', t => {
  const f = setup(t);
  account.ready = false;
  assert.equal(f.render(), undefined);
  account = { ready: true, user: { uid: 'buyer' } };
  store = { userId: 'previous' };
  assert.equal(f.render(), undefined);
  store = { userId: 'buyer', subscription: { isPremium: true } };
  assert.equal(f.render(), undefined);
  store = { userId: 'buyer' };
  const button = { isConnected: true, closest: () => null };
  const check = (exam, target = button) => {
    const detach = f.render(exam)(target);
    f.show(target);
    detach();
    assert.equal(loadStripe.mock.callCount(), 0);
  };
  check('ks2');
  for (const path of ['/admin/preview/paywall', '/upgrade', '/ks2-sats/dashboard']) {
    f.win.location.pathname = path;
    check();
  }
  f.win.location.pathname = '/rbt/dashboard';
  f.win.location.search = '?session_id=returning';
  check();
  f.win.location.search = '';
  check('rbt', { ...button, closest: () => ({ inert: true }) });
  f.doc.visibilityState = 'hidden';
  check();
  f.doc.visibilityState = 'visible';
  for (const cookie of ['', 'tt-cc=GB', 'tt-cc=US; tt-consent=denied']) {
    f.doc.cookie = cookie;
    check();
  }
  f.doc.cookie = 'tt-cc=US';
  f.storage.set('tigertest-classes', '[{}]');
  check();
  f.storage.clear();
  f.storage.set('tigertest-guest-paid', JSON.stringify({ at: Date.now(), email: 'masked' }));
  check();
  f.storage.clear();
  navigator.userAgent = 'TigerTestApp/1.0 (ios)';
  check();
});

test('a first visit rechecks visible controls when consent settles', async t => {
  const f = setup(t);
  f.doc.cookie = '';
  const button = { isConnected: true, closest: () => null };
  const detach = f.render()(button);
  f.show(button);
  assert.equal(loadStripe.mock.callCount(), 0);
  f.doc.cookie = 'tt-cc=GB; tt-consent=granted';
  f.observed.clear();
  f.win.dispatchEvent(new Event('tigertest-analytics-permission'));
  assert.ok(f.observed.has(button));
  f.show(button);
  await new Promise(resolve => setImmediate(resolve));
  f.events.ready({ availablePaymentMethods: { googlePay: true } });
  assert.equal(loadStripe.mock.callCount(), 1);
  detach();
  f.doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(f.observed.size, 0);
});
