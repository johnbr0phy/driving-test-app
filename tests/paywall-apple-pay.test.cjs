require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { mountPaywallApplePay, canOfferApplePay } = require("../lib/paywallApplePay.ts");

const nextTurn = () => new Promise(resolve => setImmediate(resolve));
function deferred() {
  let resolve, reject;
  const promise = new Promise((ok, fail) => { resolve = ok; reject = fail; });
  return { promise, resolve, reject };
}

function fixture() {
  const events = {};
  const totals = [];
  const errors = [];
  const completed = [];
  const confirms = [];
  const busy = [];
  const payment = {
    sessionId: "cs_wallet", clientSecret: "secret", returnUrl: "/dmv/dashboard?session_id=cs_wallet&success=true",
    quote: { currency: "cad", minorUnitsAmount: 1399 },
    isCurrentOffer: () => true,
    isGuest: true, isCurrentBuyer: () => true, onClick: test.mock.fn(), onConfirm: test.mock.fn(), onError: test.mock.fn(),
    alreadyPremium: test.mock.fn(async () => false),
  };
  const session = { id: "cs_wallet", status: {type: "open"}, currency: "cad", email: null,
    total: { total: { amount: "CA$13.99", minorUnitsAmount: 1399 } } };
  const actions = {
    getSession: () => session,
    confirm: async input => {
      confirms.push(input);
      return { type: "success", session };
    },
  };
  const element = {
    on(name, callback) { events[name] = callback; },
    mount: test.mock.fn(),
    destroy: test.mock.fn(),
  };
  const checkout = {
    changeAppearance: test.mock.fn(),
    loadActions: async () => ({ type: "success", actions }),
    createExpressCheckoutElement: test.mock.fn(() => element),
  };
  const stripe = { initCheckout: test.mock.fn(() => checkout) };
  const view = {
    load: async () => stripe,
    available: test.mock.fn(async () => true),
    prepare: test.mock.fn(async () => payment),
    alreadyPremium: () => false,
    premium: test.mock.fn(),
    disabled: () => false,
    show: total => totals.push(total),
    error: message => errors.push(message),
    busy: value => busy.push(value),
    complete: url => completed.push(url),
  };
  const event = { expressPaymentType: "apple_pay", billingDetails: {email: "learner@example.test"}, paymentFailed: test.mock.fn() };
  return { events, totals, errors, completed, confirms, busy, payment, session, event, actions, element, checkout, stripe, view };
}

test("preflight skips insecure, unsupported and native browsers, including a throwing Apple API", () => {
  const savedWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const savedNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  try {
    const win = { isSecureContext: true };
    const nav = { userAgent: "Safari" };
    Object.defineProperty(globalThis, "window", {configurable: true, value: win});
    Object.defineProperty(globalThis, "navigator", {configurable: true, value: nav});
    assert.equal(canOfferApplePay(), false);
    win.ApplePaySession = {canMakePayments() { throw Error("Unavailable"); }};
    assert.equal(canOfferApplePay(), false);
    win.ApplePaySession.canMakePayments = () => true;
    assert.equal(canOfferApplePay(), true);
    nav.userAgent = "Safari TigerTestApp/1.0 (ios)";
    assert.equal(canOfferApplePay(), false);
    nav.userAgent = "Safari";
    win.isSecureContext = false;
    assert.equal(canOfferApplePay(), false);
  } finally {
    delete globalThis.window;
    delete globalThis.navigator;
    if (savedWindow) Object.defineProperty(globalThis, "window", savedWindow);
    if (savedNavigator) Object.defineProperty(globalThis, "navigator", savedNavigator);
  }
});

test("ready only shows an available Apple Pay wallet and presents Stripe's exact total", async () => {
  const f = fixture();
  const unmount = mountPaywallApplePay({}, f.view, "light").destroy;
  await nextTurn();
  assert.equal(f.element.mount.mock.callCount(), 1);
  const options = f.checkout.createExpressCheckoutElement.mock.calls[0].arguments[0];
  assert.equal(options.paymentMethods.applePay, "auto");
  assert.ok(Object.entries(options.paymentMethods).filter(([key]) => key !== "applePay").every(([, v]) => v === "never"));
  f.events.ready({availablePaymentMethods: null});
  f.events.ready({availablePaymentMethods: {applePay: true}});
  assert.deepEqual(f.totals, [null, "CA$13.99"]);
  assert.equal(f.payment.onClick.mock.callCount(), 0);
  unmount();
  assert.equal(f.element.destroy.mock.callCount(), 1);
});

test("a missing quote or a different Stripe currency or amount can never be paid through a wallet", async () => {
  for (const reason of ["unknown", "currency", "amount", "late change", "offer withdrawn"]) {
    const f = fixture();
    if (reason === "unknown") f.payment.quote = null;
    if (reason === "currency") f.session.currency = "usd";
    if (reason === "amount") f.session.total.total.minorUnitsAmount = 1199;
    const close = mountPaywallApplePay({}, f.view, "light").destroy;
    await nextTurn();
    f.events.ready?.({ availablePaymentMethods: { applePay: true } });
    if (reason === "late change" || reason === "offer withdrawn") {
      assert.equal(f.totals.at(-1), "CA$13.99");
      f.event.expressPaymentType = "apple_pay";
      if (reason === "late change") f.session.total.total.minorUnitsAmount = 1499;
      else f.payment.isCurrentOffer = () => false;
      await f.events.confirm(f.event);
      assert.equal(f.event.paymentFailed.mock.callCount(), 1);
    }
    assert.equal(f.totals.at(-1), null, reason);
    assert.equal(f.payment.onConfirm.mock.callCount(), 0, reason);
    assert.equal(f.confirms.length, 0, reason);
    close();
  }
});

test("a successful payment still claims Premium if the offer changes after authorization", async () => {
  const f = fixture();
  const close = mountPaywallApplePay({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { applePay: true } });
  f.event.expressPaymentType = "apple_pay";
  f.actions.confirm = async () => {
    f.payment.isCurrentOffer = () => false;
    return { type: "success", session: f.session };
  };
  await f.events.confirm(f.event);
  assert.deepEqual(f.completed, [f.payment.returnUrl]);
  close();
});

test("an unmounted paywall cannot start preparing or mount its stale wallet", async () => {
  const f = fixture();
  mountPaywallApplePay({}, f.view, "light").destroy();
  await nextTurn();
  assert.equal(f.view.prepare.mock.callCount(), 0);
  let release;
  f.view.prepare = () => new Promise(resolve => { release = resolve; });
  const close = mountPaywallApplePay({}, f.view, "light").destroy;
  await nextTurn();
  close();
  release(f.payment);
  await nextTurn();
  assert.equal(f.element.mount.mock.callCount(), 0);
});

test("guest approval includes wallet email and hands off only once to the verified purchase return", async () => {
  const f = fixture();
  const close = mountPaywallApplePay({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { applePay: true } });
  f.events.cancel();
  assert.deepEqual(f.completed, []);
  assert.equal(f.payment.onClick.mock.callCount(), 1);
  assert.equal(f.payment.onConfirm.mock.callCount(), 0, "a cancelled sheet is not a checkout start");
  await Promise.all([f.events.confirm(f.event), f.events.confirm(f.event)]);
  await f.events.confirm(f.event);
  assert.equal(f.payment.onClick.mock.callCount(), 1);
  assert.equal(f.payment.onConfirm.mock.callCount(), 1);
  assert.equal(f.confirms.length, 1);
  assert.equal(f.confirms[0].email, f.event.billingDetails.email);
  assert.equal(f.confirms[0].expressCheckoutConfirmEvent, f.event);
  assert.equal(f.confirms[0].redirect, "if_required");
  assert.deepEqual(f.completed, [f.payment.returnUrl]);
  close();
  assert.deepEqual(f.busy, [true, false]);
});

test("guest without wallet contact and a buyer whose account changed cannot confirm", async () => {
  for (const change of ["email", "buyer", "disabled"]) {
    const f = fixture();
    const close = mountPaywallApplePay({}, f.view, "light").destroy;
    await nextTurn();
    f.events.ready({ availablePaymentMethods: { applePay: true } });
    if (change === "email") f.event.billingDetails = {};
    if (change === "buyer") f.payment.isCurrentBuyer = () => false;
    if (change === "disabled") f.view.disabled = () => true;
    await f.events.confirm(f.event);
    assert.equal(f.confirms.length, 0, change);
    assert.deepEqual(f.completed, []);
    assert.equal(f.event.paymentFailed.mock.callCount(), 1);
    close();
  }
});

test("signed-in payment retains the account email and a declined payment keeps other checkout usable", async () => {
  const f = fixture();
  f.payment.isGuest = false;
  let received;
  f.actions.confirm = async args => {
    received = args;
    return { type: "error", error: { message: "Try another payment method." } };
  };
  const close = mountPaywallApplePay({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { applePay: true } });
  await f.events.confirm(f.event);
  assert.equal("email" in received, false);
  assert.deepEqual(f.errors, ["Try another payment method."]);
  assert.deepEqual(f.completed, []);
  assert.deepEqual(f.busy, [true, false]);
  close();
});

test("a session is made only after Stripe.js reports Apple Pay, then iframe and validated Checkout actions overlap", async () => {
  const f = fixture();
  const script = deferred(), probe = deferred(), payment = deferred(), actions = deferred();
  f.view.load = test.mock.fn(() => script.promise);
  f.view.available = test.mock.fn(() => probe.promise);
  f.view.prepare = test.mock.fn(() => payment.promise);
  f.checkout.loadActions = test.mock.fn(() => actions.promise);
  const wallet = mountPaywallApplePay({}, f.view, "dark");
  await nextTurn();
  assert.equal(f.view.load.mock.callCount(), 1);
  assert.equal(f.view.prepare.mock.callCount(), 0);
  assert.equal(f.checkout.createExpressCheckoutElement.mock.callCount(), 0);

  script.resolve(f.stripe);
  await nextTurn();
  assert.equal(f.view.available.mock.callCount(), 1);
  assert.equal(f.view.available.mock.calls[0].arguments[0], f.stripe);
  assert.equal(f.view.prepare.mock.callCount(), 0, "no session before the wallet check");
  probe.resolve(true);
  await nextTurn();
  assert.equal(f.view.prepare.mock.callCount(), 1);
  payment.resolve(f.payment);
  await nextTurn();
  assert.equal(f.checkout.loadActions.mock.callCount(), 1);
  assert.equal(f.element.mount.mock.callCount(), 1);
  f.events.ready({ availablePaymentMethods: {applePay: true} });
  assert.deepEqual(f.totals, []);
  await f.events.confirm(f.event);
  assert.equal(f.confirms.length, 0);
  actions.resolve({ type: "success", actions: f.actions });
  await nextTurn();
  assert.equal(f.totals.at(-1), "CA$13.99");
  assert.equal(f.payment.onClick.mock.callCount(), 0);
  assert.equal(f.payment.onConfirm.mock.callCount(), 0);

  const options = f.stripe.initCheckout.mock.calls[0].arguments[0].elementsOptions;
  assert.deepEqual(options.appearance, {theme: "night", variables: {borderRadius: "24px"}});
  const elementOptions = f.checkout.createExpressCheckoutElement.mock.calls[0].arguments[0];
  assert.equal(elementOptions.buttonHeight, 48);
  assert.equal(elementOptions.buttonTheme, undefined); // Stripe chooses the contrast from Appearance.
  wallet.setTheme("light");
  wallet.setTheme("light");
  assert.equal(f.checkout.changeAppearance.mock.callCount(), 1);
  assert.deepEqual(f.checkout.changeAppearance.mock.calls[0].arguments[0], {theme: "stripe", variables: {borderRadius: "24px"}});
  assert.equal(f.view.prepare.mock.callCount(), 1);
  assert.equal(f.element.mount.mock.callCount(), 1);
  wallet.destroy();
});

test("an early ready signal cannot expose an unavailable or invalid session", async () => {
  for (const reason of ["id", "status", "buyer", "loaderror", "actions", "close"]) {
    const f = fixture(), result = deferred();
    f.checkout.loadActions = () => result.promise;
    const wallet = mountPaywallApplePay({}, f.view, "light");
    await nextTurn();
    f.events.ready({ availablePaymentMethods: {applePay: true} });
    if (reason === "id") f.session.id = "cs_wrong";
    if (reason === "status") f.session.status.type = "complete";
    if (reason === "buyer") f.payment.isCurrentBuyer = () => false;
    if (reason === "loaderror") f.events.loaderror();
    if (reason === "close") wallet.destroy();
    result.resolve(reason === "actions" ? {type: "error"} : {type: "success", actions: f.actions});
    await nextTurn();
    assert.ok(f.totals.every(value => value === null), reason);
    assert.deepEqual(f.completed, []);
    if (reason !== "close") wallet.destroy();
  }
});

test("a Strict Mode replay starts a single session and an SDK failure leaves other checkout available", async () => {
  const f = fixture();
  const script = deferred();
  f.view.load = test.mock.fn(() => script.promise);
  mountPaywallApplePay({}, f.view, "light").destroy();
  const wallet = mountPaywallApplePay({}, f.view, "light");
  await nextTurn();
  assert.equal(f.view.prepare.mock.callCount(), 0);
  assert.equal(f.view.load.mock.callCount(), 1);
  script.reject(new Error("Stripe.js unavailable"));
  await nextTurn();
  assert.deepEqual(f.totals, [null]);
  assert.deepEqual(f.busy, []);
  assert.equal(f.element.mount.mock.callCount(), 0);
  assert.equal(f.view.prepare.mock.callCount(), 0);
  assert.equal(f.payment.onClick.mock.callCount(), 0);
  wallet.destroy();
});

test("a device whose wallet Stripe reports unavailable never creates a Checkout Session", async () => {
  for (const answer of [false, "throw"]) {
    const f = fixture();
    f.view.available = test.mock.fn(async () => { if (answer === "throw") throw Error("probe failed"); return answer; });
    const wallet = mountPaywallApplePay({}, f.view, "light");
    await nextTurn(); await nextTurn();
    assert.equal(f.view.available.mock.callCount(), 1);
    assert.equal(f.view.prepare.mock.callCount(), 0, String(answer));
    assert.equal(f.stripe.initCheckout.mock.callCount(), 0);
    assert.deepEqual(f.totals, [null]);
    wallet.destroy();
  }
});

test("an account that became Premium after the session was made is stopped before Stripe charges it", async () => {
  for (const where of ["store", "account"]) {
    const f = fixture();
    f.payment.isGuest = false;
    if (where === "store") f.view.alreadyPremium = () => true;
    else f.payment.alreadyPremium = test.mock.fn(async () => true);
    const close = mountPaywallApplePay({}, f.view, "light").destroy;
    await nextTurn();
    f.events.ready({ availablePaymentMethods: { applePay: true } });
    await f.events.confirm(f.event);
    assert.equal(f.confirms.length, 0, where);
    assert.equal(f.event.paymentFailed.mock.callCount(), 1);
    assert.equal(f.view.premium.mock.callCount(), 1);
    assert.deepEqual(f.completed, []);
    assert.equal(f.payment.onClick.mock.callCount(), 1);
    assert.equal(f.payment.onConfirm.mock.callCount(), 0, "no begin_checkout for a stopped payment");
    assert.deepEqual(f.busy, [true, false]);
    close();
  }
});

test("eligible prewarming shares just the SDK, retries a blocked script and never prepares a payment", async () => {
  const sdkPath = require.resolve("@stripe/stripe-js/pure");
  const helperPath = require.resolve("../lib/paywallStripe.ts");
  const savedSdk = require.cache[sdkPath], savedWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const savedKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  const blocked = deferred();
  const load = test.mock.fn(() => blocked.promise);
  require.cache[sdkPath] = { id: sdkPath, filename: sdkPath, loaded: true, exports: { loadStripe: load } };
  const win = {isSecureContext: true};
  Object.defineProperty(globalThis, "window", {configurable: true, value: win});
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = "pk_test";
  try {
    const {warmPaywallApplePay, loadPaywallStripe} = require(helperPath);
    warmPaywallApplePay();
    assert.equal(load.mock.callCount(), 0);
    win.ApplePaySession = {canMakePayments: () => true};
    warmPaywallApplePay();
    warmPaywallApplePay();
    const waiting = loadPaywallStripe();
    assert.equal(load.mock.callCount(), 1);
    blocked.reject(new Error("Script blocked"));
    assert.equal(await waiting, null);
    const stripe = {};
    load.mock.mockImplementation(() => Promise.resolve(stripe));
    assert.equal(await loadPaywallStripe(), stripe);
    warmPaywallApplePay();
    assert.equal(load.mock.callCount(), 2);
  } finally {
    delete require.cache[helperPath];
    if (savedSdk) require.cache[sdkPath] = savedSdk;
    else delete require.cache[sdkPath];
    if (savedKey === undefined) delete process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    else process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = savedKey;
    delete globalThis.window;
    if (savedWindow) Object.defineProperty(globalThis, "window", savedWindow);
  }
});
