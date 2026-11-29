require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { mountPaywallApplePay, canOfferApplePay } = require("../lib/paywallApplePay.ts");

const nextTurn = () => new Promise(resolve => setImmediate(resolve));

function fixture() {
  const events = {};
  const totals = [];
  const errors = [];
  const completed = [];
  const confirms = [];
  const busy = [];
  const payment = {
    sessionId: "cs_wallet", clientSecret: "secret", returnUrl: "/dmv/dashboard?session_id=cs_wallet&success=true",
    isGuest: true, isCurrentBuyer: () => true, onClick: test.mock.fn(), onError: test.mock.fn(),
  };
  const session = { id: "cs_wallet", status: {type: "open"}, email: null, total: { total: { amount: "CA$13.99" } } };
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
    loadActions: async () => ({ type: "success", actions }),
    createExpressCheckoutElement: test.mock.fn(() => element),
  };
  const stripe = { initCheckout: () => checkout };
  const view = {
    load: async () => stripe,
    prepare: test.mock.fn(async () => payment),
    disabled: () => false,
    show: total => totals.push(total),
    error: message => errors.push(message),
    busy: value => busy.push(value),
    complete: url => completed.push(url),
  };
  const event = { expressPaymentType: "apple_pay", billingDetails: {email: "learner@example.test"}, paymentFailed: test.mock.fn() };
  return { events, totals, errors, completed, confirms, busy, payment, session, event, actions, element, checkout, view };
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
  const unmount = mountPaywallApplePay({}, f.view);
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

test("an unmounted paywall cannot start preparing or mount its stale wallet", async () => {
  const f = fixture();
  mountPaywallApplePay({}, f.view)();
  await nextTurn();
  assert.equal(f.view.prepare.mock.callCount(), 0);
  let release;
  f.view.prepare = () => new Promise(resolve => { release = resolve; });
  const close = mountPaywallApplePay({}, f.view);
  await nextTurn();
  close();
  release(f.payment);
  await nextTurn();
  assert.equal(f.element.mount.mock.callCount(), 0);
});

test("guest approval includes wallet email and hands off only once to the verified purchase return", async () => {
  const f = fixture();
  const close = mountPaywallApplePay({}, f.view);
  await nextTurn();
  f.events.cancel();
  assert.deepEqual(f.completed, []);
  await Promise.all([f.events.confirm(f.event), f.events.confirm(f.event)]);
  await f.events.confirm(f.event);
  assert.equal(f.payment.onClick.mock.callCount(), 1);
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
    const close = mountPaywallApplePay({}, f.view);
    await nextTurn();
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
  const close = mountPaywallApplePay({}, f.view);
  await nextTurn();
  await f.events.confirm(f.event);
  assert.equal("email" in received, false);
  assert.deepEqual(f.errors, ["Try another payment method."]);
  assert.deepEqual(f.completed, []);
  assert.deepEqual(f.busy, [true, false]);
  close();
});
