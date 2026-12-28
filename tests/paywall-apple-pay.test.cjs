require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { mountPaywallWallet, canOfferWallet } = require("../lib/paywallWallet.ts");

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
    assert.equal(canOfferWallet(), false);
    win.ApplePaySession = {canMakePayments() { throw Error("Unavailable"); }};
    assert.equal(canOfferWallet(), false);
    win.ApplePaySession.canMakePayments = () => true;
    assert.equal(canOfferWallet(), true);
    nav.userAgent = "Safari TigerTestApp/1.0 (ios)";
    assert.equal(canOfferWallet(), false);
    nav.userAgent = "Safari";
    win.isSecureContext = false;
    assert.equal(canOfferWallet(), false);
  } finally {
    delete globalThis.window;
    delete globalThis.navigator;
    if (savedWindow) Object.defineProperty(globalThis, "window", savedWindow);
    if (savedNavigator) Object.defineProperty(globalThis, "navigator", savedNavigator);
  }
});

test("Google Pay uses the secure web capability check, skips native and supports rollback", () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const previousFlag = process.env.NEXT_PUBLIC_PAYWALL_GOOGLE_PAY;
  const win = { isSecureContext: true };
  const nav = { userAgent: "Android Chrome" };
  try {
    Object.defineProperty(globalThis, "window", { configurable: true, value: win });
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: nav });
    assert.equal(canOfferWallet(), true, "Android lets Stripe check even without PaymentRequest");
    nav.userAgent = "Desktop Chrome";
    assert.equal(canOfferWallet(), false);
    win.PaymentRequest = class {};
    assert.equal(canOfferWallet(), true);
    nav.userAgent = "Android Chrome";
    assert.equal(canOfferWallet(), true);
    win.isSecureContext = false;
    assert.equal(canOfferWallet(), false);
    win.isSecureContext = true;
    nav.userAgent += " TigerTestApp/1.0 (android)";
    assert.equal(canOfferWallet(), false);
    nav.userAgent = "Android Chrome";
    process.env.NEXT_PUBLIC_PAYWALL_GOOGLE_PAY = "off";
    assert.equal(canOfferWallet(), false);
    win.ApplePaySession = { canMakePayments: () => true };
    assert.equal(canOfferWallet(), true);
    const { walletOptions, availableWallets } = require("../lib/paywallWallet.ts");
    assert.equal(walletOptions().paymentMethods.googlePay, "never");
    assert.deepEqual(availableWallets({ applePay: true, googlePay: true }), ["apple_pay"]);
  } finally {
    if (previousFlag === undefined) delete process.env.NEXT_PUBLIC_PAYWALL_GOOGLE_PAY;
    else process.env.NEXT_PUBLIC_PAYWALL_GOOGLE_PAY = previousFlag;
    delete globalThis.window;
    delete globalThis.navigator;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    if (previousNavigator) Object.defineProperty(globalThis, "navigator", previousNavigator);
  }
});

test("ready only offers the two supported wallets and presents Stripe's exact total", async () => {
  const f = fixture();
  const unmount = mountPaywallWallet({}, f.view, "light").destroy;
  await nextTurn();
  assert.equal(f.element.mount.mock.callCount(), 1);
  const options = f.checkout.createExpressCheckoutElement.mock.calls[0].arguments[0];
  assert.equal(options.paymentMethods.applePay, "auto");
  assert.equal(options.paymentMethods.googlePay, "auto");
  assert.ok(Object.entries(options.paymentMethods).filter(([key]) => !["applePay", "googlePay"].includes(key)).every(([, v]) => v === "never"));
  assert.deepEqual(options.paymentMethodOrder, ["apple_pay", "google_pay"]);
  f.events.ready({availablePaymentMethods: null});
  f.events.ready({availablePaymentMethods: {applePay: true}});
  assert.deepEqual(f.totals, [null, "CA$13.99"]);
  assert.equal(f.payment.onClick.mock.callCount(), 0);
  unmount();
  assert.equal(f.element.destroy.mock.callCount(), 1);
});

test("Google Pay alone can complete both guest and signed-in purchases, with no double confirmation", async () => {
  for (const guest of [true, false]) {
    const f = fixture();
    f.payment.isGuest = guest;
    f.event.expressPaymentType = "google_pay";
    f.payment.quote = { currency: "usd", minorUnitsAmount: 1199 };
    f.session.currency = "usd";
    f.session.total.total = { amount: "$11.99", minorUnitsAmount: 1199 };
    const close = mountPaywallWallet({}, f.view, "light").destroy;
    await nextTurn();
    f.events.ready({ availablePaymentMethods: { applePay: false, googlePay: true } });
    assert.deepEqual(f.totals, ["$11.99"]);
    assert.equal(f.payment.onClick.mock.callCount(), 0);
    f.events.cancel();
    assert.equal(f.payment.onClick.mock.calls[0].arguments[0], "google_pay");
    assert.equal(f.payment.onConfirm.mock.callCount(), 0);
    await Promise.all([f.events.confirm(f.event), f.events.confirm(f.event)]);
    assert.equal(f.payment.onConfirm.mock.calls[0].arguments[0], "google_pay");
    assert.equal(f.confirms.length, 1);
    assert.equal(f.confirms[0].email, guest ? f.event.billingDetails.email : undefined);
    assert.deepEqual(f.completed, [f.payment.returnUrl]);
    close();
  }
});

test("unsupported or unreported wallets cannot be confirmed", async () => {
  const f = fixture();
  const close = mountPaywallWallet({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { link: true } });
  assert.deepEqual(f.totals, [null]);
  f.events.ready({ availablePaymentMethods: { applePay: true } });
  f.event.expressPaymentType = "google_pay";
  await f.events.confirm(f.event);
  assert.equal(f.event.paymentFailed.mock.callCount(), 1);
  assert.equal(f.confirms.length, 0);
  assert.equal(f.payment.onClick.mock.callCount(), 0);
  close();
});

test("a missing quote or a different Stripe currency or amount can never be paid through a wallet", async () => {
  for (const reason of ["unknown", "currency", "amount", "late change", "offer withdrawn"]) {
    const f = fixture();
    if (reason === "unknown") f.payment.quote = null;
    if (reason === "currency") f.session.currency = "usd";
    if (reason === "amount") f.session.total.total.minorUnitsAmount = 1199;
    const close = mountPaywallWallet({}, f.view, "light").destroy;
    await nextTurn();
    f.events.ready?.({ availablePaymentMethods: { googlePay: true } });
    if (reason === "late change" || reason === "offer withdrawn") {
      assert.equal(f.totals.at(-1), "CA$13.99");
      f.event.expressPaymentType = "google_pay";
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
  const close = mountPaywallWallet({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { googlePay: true } });
  f.event.expressPaymentType = "google_pay";
  f.actions.confirm = async () => {
    f.payment.isCurrentOffer = () => false;
    return { type: "success", session: f.session };
  };
  await f.events.confirm(f.event);
  assert.deepEqual(f.completed, [f.payment.returnUrl]);
  close();
});

test("closing a paywall prevents preparation or destroys the pending wallet without exposing a stale secret", async () => {
  const f = fixture();
  mountPaywallWallet({}, f.view, "light").destroy();
  await nextTurn();
  assert.equal(f.view.prepare.mock.callCount(), 0);
  let release;
  f.view.prepare = () => new Promise(resolve => { release = resolve; });
  const close = mountPaywallWallet({}, f.view, "light").destroy;
  await nextTurn();
  assert.equal(f.element.mount.mock.callCount(), 1);
  const { clientSecret } = f.stripe.initCheckout.mock.calls[0].arguments[0];
  close();
  release(f.payment);
  await assert.rejects(clientSecret, /Wallet offer unavailable/);
  await nextTurn();
  assert.equal(f.element.destroy.mock.callCount(), 1);
  assert.deepEqual(f.totals, []);
  assert.equal(f.confirms.length, 0);
});

test("guest approval includes wallet email and hands off only once to the verified purchase return", async () => {
  const f = fixture();
  const close = mountPaywallWallet({}, f.view, "light").destroy;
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
    const close = mountPaywallWallet({}, f.view, "light").destroy;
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
  const close = mountPaywallWallet({}, f.view, "light").destroy;
  await nextTurn();
  f.events.ready({ availablePaymentMethods: { applePay: true } });
  await f.events.confirm(f.event);
  assert.equal("email" in received, false);
  assert.deepEqual(f.errors, ["Try another payment method."]);
  assert.deepEqual(f.completed, []);
  assert.deepEqual(f.busy, [true, false]);
  close();
});

test("after a positive probe, Stripe mounts the wallet while the server prepares the checkout", async () => {
  const f = fixture();
  const script = deferred(), probe = deferred(), payment = deferred(), actions = deferred();
  f.view.load = test.mock.fn(() => script.promise);
  f.view.available = test.mock.fn(() => probe.promise);
  f.view.prepare = test.mock.fn(() => payment.promise);
  f.checkout.loadActions = test.mock.fn(() => actions.promise);
  const wallet = mountPaywallWallet({}, f.view, "dark");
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
  assert.equal(f.checkout.loadActions.mock.callCount(), 1);
  assert.equal(f.element.mount.mock.callCount(), 1);
  const { clientSecret } = f.stripe.initCheckout.mock.calls[0].arguments[0];
  assert.ok(clientSecret instanceof Promise);
  f.events.ready({ availablePaymentMethods: {applePay: true} });
  assert.deepEqual(f.totals, []);
  f.events.cancel();
  await f.events.confirm(f.event);
  assert.equal(f.confirms.length, 0);
  payment.resolve(f.payment);
  assert.equal(await clientSecret, f.payment.clientSecret);
  assert.ok(f.totals.every(value => value === null));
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

test("early Google Pay readiness cannot show a button before the server validates the offer", async () => {
  for (const failure of ["request", "buyer", "offer", "init"]) {
    const f = fixture(), pending = deferred();
    f.view.prepare = () => pending.promise;
    if (failure === "init") f.stripe.initCheckout.mock.mockImplementation(() => { throw Error("SDK failed"); });
    const wallet = mountPaywallWallet({}, f.view, "light");
    await nextTurn();
    f.events.ready?.({ availablePaymentMethods: { googlePay: true } });
    f.events.cancel?.();
    if (failure === "buyer") f.payment.isCurrentBuyer = () => false;
    if (failure === "offer") f.payment.isCurrentOffer = () => false;
    if (failure === "request" || failure === "init") pending.reject(Error("Server failed"));
    else pending.resolve(f.payment);
    await nextTurn();
    assert.deepEqual(f.totals, [null], failure);
    assert.equal(f.payment.onClick.mock.callCount(), 0);
    assert.equal(f.confirms.length, 0);
    wallet.destroy();
  }
});

test("an early ready signal cannot expose an unavailable or invalid session", async () => {
  for (const reason of ["id", "status", "buyer", "loaderror", "actions", "close"]) {
    const f = fixture(), result = deferred();
    f.checkout.loadActions = () => result.promise;
    const wallet = mountPaywallWallet({}, f.view, "light");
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
  mountPaywallWallet({}, f.view, "light").destroy();
  const wallet = mountPaywallWallet({}, f.view, "light");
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
    const wallet = mountPaywallWallet({}, f.view, "light");
    await nextTurn(); await nextTurn();
    assert.equal(f.view.available.mock.callCount(), 1);
    assert.equal(f.view.prepare.mock.callCount(), 0, String(answer));
    assert.equal(f.stripe.initCheckout.mock.callCount(), 0);
    assert.deepEqual(f.totals, [null]);
    wallet.destroy();
  }
});

test("Android requests Google Pay setup in both the retryable probe and the live GBP checkout", async () => {
  const helper = require.resolve("../lib/paywallStripe.ts");
  const oldWindow = globalThis.window, oldDocument = globalThis.document;
  const oldNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const events = {};
  const host = { setAttribute() {}, style: {}, remove: test.mock.fn() };
  const element = {
    on(name, callback) { events[name] = callback; },
    mount: test.mock.fn(),
    destroy: test.mock.fn(),
  };
  const create = test.mock.fn(() => element);
  const f = fixture();
  f.stripe.elements = test.mock.fn(() => ({ create }));
  globalThis.window = { isSecureContext: true, setTimeout, clearTimeout };
  globalThis.document = { createElement: () => host, body: { appendChild() {} } };
  try {
    Object.defineProperty(globalThis, "navigator", {
      configurable: true, value: { userAgent: "Mozilla/5.0 (Linux; Android 14) Chrome/131.0 Mobile Safari/537.36" },
    });
    const { probePaywallWallet } = require(helper);
    assert.equal(canOfferWallet(), true);
    const first = probePaywallWallet(f.stripe);
    events.loaderror();
    assert.equal(await first, false);
    assert.equal(host.remove.mock.callCount(), 1);
    assert.match(host.style.cssText, /visibility:hidden/);
    assert.equal(create.mock.calls[0].arguments[0], "expressCheckout");
    const probeOptions = create.mock.calls[0].arguments[1];
    const methods = probeOptions.paymentMethods;
    assert.equal(methods.googlePay, "always");
    assert.equal(methods.applePay, "auto");
    const retry = probePaywallWallet(f.stripe);
    events.ready({ availablePaymentMethods: { googlePay: true } });
    assert.equal(await retry, true);

    f.view.available = probePaywallWallet;
    f.payment.quote = { currency: "gbp", minorUnitsAmount: 799 };
    f.session.currency = "gbp";
    f.session.total.total = { amount: "£7.99", minorUnitsAmount: 799 };
    const wallet = mountPaywallWallet({}, f.view, "light");
    await nextTurn();
    assert.equal(element.mount.mock.callCount(), 2, "the live checkout reuses the cached probe");
    assert.equal(element.destroy.mock.callCount(), 2);
    assert.equal(host.remove.mock.callCount(), 2);
    const options = f.checkout.createExpressCheckoutElement.mock.calls[0].arguments[0];
    assert.deepEqual(options, probeOptions);
    assert.deepEqual(options.layout, { maxColumns: 1, maxRows: 0, overflow: "never" });
    assert.equal(options.buttonHeight, 48);
    f.events.ready({ availablePaymentMethods: null });
    assert.deepEqual(f.totals, [null]);
    f.events.ready({ availablePaymentMethods: { googlePay: true } });
    assert.deepEqual(f.totals, [null, "£7.99"]);
    wallet.destroy();
  } finally {
    delete require.cache[helper];
    if (oldNavigator) Object.defineProperty(globalThis, "navigator", oldNavigator);
    else delete globalThis.navigator;
    if (oldDocument === undefined) delete globalThis.document;
    else globalThis.document = oldDocument;
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  }
});

test("an account that became Premium after the session was made is stopped before Stripe charges it", async () => {
  for (const where of ["store", "account"]) {
    const f = fixture();
    f.payment.isGuest = false;
    if (where === "store") f.view.alreadyPremium = () => true;
    else f.payment.alreadyPremium = test.mock.fn(async () => true);
    const close = mountPaywallWallet({}, f.view, "light").destroy;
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
    const {warmPaywallWallet, loadPaywallStripe} = require(helperPath);
    warmPaywallWallet();
    assert.equal(load.mock.callCount(), 0);
    win.ApplePaySession = {canMakePayments: () => true};
    warmPaywallWallet();
    warmPaywallWallet();
    const waiting = loadPaywallStripe();
    assert.equal(load.mock.callCount(), 1);
    blocked.reject(new Error("Script blocked"));
    assert.equal(await waiting, null);
    const stripe = {};
    load.mock.mockImplementation(() => Promise.resolve(stripe));
    assert.equal(await loadPaywallStripe(), stripe);
    warmPaywallWallet();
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
