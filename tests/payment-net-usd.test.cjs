const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
const { paymentNetUsdCents } = require("../lib/pricing.ts");

test("USD payments count as paid, minus refunds", () => {
  assert.equal(paymentNetUsdCents({ amount: 999, currency: "usd" }, 0), 999);
  assert.equal(paymentNetUsdCents({ amount: 999, currency: "usd" }, 999), 0);
});

test("settled USD amount wins and scales with refunds", () => {
  const p = { amount: 49900, currency: "inr", amountUsdCents: 500 };
  assert.equal(paymentNetUsdCents(p, 0), 500);
  assert.equal(paymentNetUsdCents(p, 24950), 250);
});

test("non-USD payment without a settled amount is estimated, never $9.99", () => {
  const inr = paymentNetUsdCents({ amount: 49900, currency: "inr" }, 0);
  assert.ok(inr > 400 && inr < 700, `inr ${inr}`);
  const jpy = paymentNetUsdCents({ amount: 1500, currency: "jpy" }, 0);
  assert.ok(jpy > 800 && jpy < 1100, `jpy ${jpy}`);
  assert.equal(paymentNetUsdCents({ amount: 1000, currency: "xyz" }, 0), 0);
});
