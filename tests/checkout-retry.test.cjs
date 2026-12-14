require("tsx/cjs");
const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { rememberCheckout, takeCheckoutRetry } = require("../lib/checkoutRetry.ts");
const path = "/cdl/stats?tab=community";
const options = { location: "cdl_stats", itemId: "community_wrong_questions", returnPath: path };
let storage;

beforeEach(() => {
  storage = new Map();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    setItem: (k, v) => storage.set(k, v), getItem: k => storage.get(k), removeItem: k => storage.delete(k),
  }});
});
afterEach(() => { delete globalThis.sessionStorage; });

test("one retry, scoped to the matching buyer type, exam and tab, preserving only checkout fields", () => {
  rememberCheckout({ ...options, email: "private@example.com", checkoutUrl: "https://example.com", amount: 0 }, true);
  assert.doesNotMatch([...storage.values()][0], /private|example|amount/);
  assert.deepEqual(takeCheckoutRetry(path, true), options);
  assert.equal(takeCheckoutRetry(path, true), null);
  for (const [dest, guest] of [["/cdl/stats", true], ["/stats", true], [path, false]]) {
    rememberCheckout(options, true);
    assert.equal(takeCheckoutRetry(dest, guest), null);
  }
});

test("DMV dashboard, signed in, keeps the original item and creates no payment credential", () => {
  rememberCheckout({ location: "practice_test_4", itemId: "test_3" }, false);
  assert.deepEqual(takeCheckoutRetry("/dmv/dashboard", false), {
    location: "practice_test_4", itemId: "test_3", returnPath: "/dmv/dashboard",
  });
});

test("invalid, expired and blocked storage are safe no-ops", () => {
  for (const fields of [{ returnPath: "//example.com" }, { returnPath: "/stats?token=123" }, { location: "gift" }]) {
    rememberCheckout({ ...options, ...fields }, true);
    assert.equal(storage.size, 0);
  }
  rememberCheckout(options, true);
  const key = [...storage.keys()][0];
  storage.set(key, JSON.stringify({ ...options, guest: true, at: Date.now() - 86400001 }));
  assert.equal(takeCheckoutRetry(path, true), null);
  storage.set(key, "{");
  assert.equal(takeCheckoutRetry(path, true), null);
  delete globalThis.sessionStorage;
  rememberCheckout(options, true);
  assert.equal(takeCheckoutRetry(path, true), null);
});
