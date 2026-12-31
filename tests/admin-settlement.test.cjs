// Synthetic amounts only. All services are stubbed.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
global.React = React;

function stub(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}

const now = new Date().toISOString();
const day = now.slice(0, 10);
const doc = (id, fields) => ({ id, data: () => ({ createdAt: now, status: "succeeded", ...fields }), get: k => fields[k] });
const docs = [
  doc("pi_a", { userId: "first", exam: "dmv", amount: 750000, currency: "ngn", country: "NG", amountUsdCents: null }),
  doc("cs_b", { amount: 9900, currency: "zar", country: "ZA", gift: true }),
  doc("pi_c", { amount: 3999, currency: "pln", country: "PL", amountUsdCents: 972 }),
  doc("pi_d", { amount: 1000, currency: "usd", refundedCents: 50 }),
  doc("pi_e", { amount: 9900, currency: "zar", country: "ZA" }),
  doc("pi_f", { amount: 2999, currency: "usd", userId: "internal" }),
  doc("pi_g", { amount: 500, currency: "usd", status: "failed" }),
  doc("pi_h", { amount: 999, currency: "usd", createdAt: "2020-01-01T12:00:00Z" }),
  doc("pi_b", { amount: 9900, currency: "zar", country: "ZA" }),
];
const db = {
  getAll: async () => [doc("first", { language: "pl", testLanguages: { dmv: "es" } })],
  collection: name => ({
    doc: id => ({ id }),
    select() { return this; },
    where() { this.range = true; return this; },
    async get() { return { docs: name === "payments" ? docs.filter(d => !this.range || d.id !== "pi_h") : [] }; },
  }),
  doc: () => ({ get: async () => ({ data: () => undefined }) }),
};
const tx = amount => ({ currency: "usd", amount });
const charge = (id, currency, amount, gross, refunded = 0) => ({
  id, payment_intent: "pi_" + id, status: "succeeded", captured: true, currency,
  amount_captured: amount, amount_refunded: refunded, balance_transaction: tx(gross),
});
const list = rows => ({ async *list() { yield* rows; } });
const stripe = {
  charges: list([charge("a", "ngn", 750000, 497), charge("b", "zar", 9900, 561, 5000)]),
  refunds: list([
    { charge: "b", status: "succeeded", amount: 4000, balance_transaction: tx(-220) },
    { charge: "b", status: "failed", amount: 1000, balance_transaction: tx(-55) },
    { charge: "b", status: "succeeded", amount: 1000, balance_transaction: tx(-56) },
  ]),
  checkout: { sessions: list([{ id: "cs_b", payment_intent: "pi_b" }]) },
  balanceTransactions: list([
    { type: "charge", fee: 51, net: 446 }, { type: "stripe_fee", fee: 0, net: -7 },
    { type: "refund", fee: 0, net: -276 }, { type: "payout", fee: 0, net: -10000 },
  ].map(row => ({ ...row, currency: "usd", created: Date.parse(now) / 1000 }))),
};
process.env.STRIPE_SECRET_KEY = "mock";
stub("../lib/stripe.ts", { getStripe: () => stripe });
stub("../lib/firebase-admin.ts", { getAdminDb: () => db, getAdminAuth: () => ({ getUsers: async () => ({ users: [] }) }) });
stub("../lib/server/internalUsers.ts", { getInternalUids: async () => new Set(["internal"]) });
stub("../lib/server/adminAuth.ts", { requireAdmin: async () => null });
stub("../lib/server/adminCache.ts", {
  cachedAdminPayload: async ({ build }) => ({ payload: await build() }),
  cachedJson: payload => payload, wantsRefresh: () => true,
});
stub("../contexts/AuthContext.tsx", { useAuth: () => ({ user: null }) });
const payload = {};
const path = "../components/admin/AdminTabParts.tsx";
stub(path, { ...require(path), useAdminFetch: url => ({ data: payload[url], loading: !payload[url] }) });

test("Admin Money and Conversion read historical settlements, show local gross and exclude gaps", async () => {
  const conversion = payload["/api/admin/conversion"] = await require("../app/api/admin/conversion/route.ts").GET({});
  const revenue = 497 + 561 - 276 + 972 + 950;
  assert.equal(conversion.overview.revenue30dCents, revenue);
  assert.equal(conversion.overview.purchases7d, 5);
  assert.equal(conversion.countries.reduce((sum, c) => sum + c.revenueAllCents, 0), revenue + 999);
  assert.equal(conversion.missingPayments, 1);
  const payer = conversion.recentPayers.find(row => row.currency === "ngn");
  assert.equal(payer.siteLanguage, "Polish");
  assert.equal(payer.testLanguage, "Spanish");
  assert.equal(conversion.recentPayers.find(row => row.currency === "pln").siteLanguage, null);
  const html = renderToStaticMarkup(React.createElement(require("../components/admin/ConversionTab.tsx").ConversionTab));
  for (const value of ["Site language", "Test language", "Polish", "Spanish", "₦7,500", "$4.97", "$5.61", "$9.72", "$10.00", "USD unavailable", "$27.04"]) {
    assert.ok(html.includes(value), value);
  }
  assert.equal(html.match(/Site language/g).length, 1);
  assert.match(html, /R\s*99/);
  assert.match(html, /zł\s*39\.99/);
  const money = payload["/api/admin/money"] = await require("../app/api/admin/money/route.ts").GET({});
  assert.equal(money.revenueByDay[day], revenue);
  assert.equal(money.missingByDay[day], 1);
  assert.equal(money.costByDay.stripe[day], 58);
  const M = require("../lib/money.ts");
  const row = M.profitRow(M.weekPeriods(day, 1)[0], money, []);
  assert.equal(row.profit, revenue - 58);
  assert.equal(M.estimatedTaxReserve({ ...row, missing: [] }, 2000), null);
  const profit = renderToStaticMarkup(React.createElement(require("../components/admin/MoneyPage.tsx").MoneyPage));
  assert.match(profit, /Excludes 1 missing USD/);
});

test("missing FX and incomplete refund data stay unknown even with a USD list price", async () => {
  const { paymentNetUsdCents: net } = require("../lib/pricing.ts");
  const { reportPayments } = require("../lib/server/paymentReports.ts");
  const p = { amount: 5000, currency: "php" };
  assert.equal(net(p), null);
  assert.equal(net({ ...p, amountUsdCents: 511, refundedCents: 2500 }), null);
  assert.equal(net({ ...p, amountUsdCents: 511, status: "refunded", refundedUsdCents: 513 }), -2);
  const rows = await reportPayments(docs.slice(0, 3), null);
  assert.deepEqual(rows.map(net), [null, null, 972]);
});

test("a non-USD balance, unmatched partial refund or mismatched charge cannot supply USD revenue", async () => {
  const { paymentNetUsdCents: net } = require("../lib/pricing.ts");
  const { reportPayments } = require("../lib/server/paymentReports.ts");
  const rows = await reportPayments(docs.slice(0, 3), {
    ...stripe,
    charges: list([
      { ...charge("a", "ngn", 750000, 497), balance_transaction: { currency: "eur", amount: 453 } },
      charge("b", "zar", 9900, 561, 6000),
      charge("c", "pln", 1234, 321),
    ]),
  });
  assert.deepEqual(rows.map(net), [null, null, null]);
});

test("test language follows the paid exam, its own defaults and supported translations", () => {
  const { payerLanguages } = require("../lib/server/conversion.ts");
  const account = { language: "fr", testLanguages: { dmv: "ko", az900: "ar" } };
  assert.deepEqual(payerLanguages(account, "az900"), { siteLanguage: "French", siteLanguageIsDefault: false, testLanguage: "Arabic" });
  assert.equal(payerLanguages({ language: "fr" }, "az900").testLanguage, "English");
  assert.equal(payerLanguages(account, "dmv").testLanguage, "English");
  assert.equal(payerLanguages({ language: "es" }, "dmv").testLanguage, "Spanish");
  assert.equal(payerLanguages(account, "unknown").testLanguage, null);
  assert.deepEqual(payerLanguages(undefined, "dmv"), { siteLanguage: null, siteLanguageIsDefault: false, testLanguage: null });
});

test("a buyer who never picked a language shows the site default, and Unknown only when nothing was saved", () => {
  const { payerLanguages } = require("../lib/server/conversion.ts");
  const { EXAMS } = require("../lib/exams.ts");
  const german = { siteLanguage: "German", siteLanguageIsDefault: true, testLanguage: "English" };
  assert.deepEqual(payerLanguages({ emailLanguage: "de" }, "dmv"), german);
  assert.deepEqual(payerLanguages({ region: "DE" }, "dmv"), german);
  assert.equal(payerLanguages({ emailLanguage: "es" }, "dmv").testLanguage, "Spanish");
  assert.equal(payerLanguages({ language: "en", languageChosen: true }, "dmv").siteLanguageIsDefault, false);
  assert.equal(payerLanguages({ language: "en", emailLanguage: "en" }, "dmv").siteLanguageIsDefault, true);
  // Nothing saved: a multi-language test stays unknown, a one-language test does not.
  assert.deepEqual(payerLanguages({}, "dmv"), { siteLanguage: null, siteLanguageIsDefault: false, testLanguage: null });
  const single = EXAMS.find(exam => !exam.translations && !exam.language);
  assert.equal(payerLanguages({}, single.id).testLanguage, "English");
});
