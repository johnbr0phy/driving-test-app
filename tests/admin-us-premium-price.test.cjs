require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { ADMIN_EMAILS } = require("../lib/admin.ts");
const { PRICE_TESTS, PRICE_CHECKOUTS, PRICE_EXPOSURES } = require("../lib/server/usPremiumPrice.ts");
const { priceReport } = require("../lib/server/usPremiumPriceReport.ts");

const split = PRICE_TESTS.split;
const start = Date.parse("2026-12-01T00:00:00.800Z");
const day = 86_400_000;
const at = offset => new Date(start + offset).toISOString();
const exposure = { test: split, arm: "higher", exposedAt: at(0) };
const checkout = { test: split, id: "browser-hash" };
const payment = {
  priceTest: split, priceCheckoutId: "session-id", pricePaidAt: at(day), amount: 1699,
  currency: "usd", country: "US", status: "partially_refunded", refundedCents: 300,
};

test("settled payments move from early activity to the seven-day results exactly once", () => {
  const sale = { key: "sale", ...payment };
  const reportAt = elapsed => priceReport(split,
    [{ key: checkout.id, ...exposure }],
    [{ key: payment.priceCheckoutId, ...checkout }],
    [sale, sale, { ...sale, key: "late", pricePaidAt: at(day * 7) }],
    new Set(), start + elapsed).higher;
  assert.equal(reportAt(0).pendingPurchases, 0);
  const early = reportAt(7 * day - 1);
  assert.equal(early.pendingPurchases, 1);
  assert.equal(early.pendingNetCents, 1399);
  assert.equal(early.pendingRefundsCents, 300);
  assert.equal(early.settledPurchases, 0);
  assert.equal(early.netCents, 0);
  assert.equal(early.conversion, null);
  assert.equal(early.netCentsPer1000Exposed, null);
  const complete = reportAt(7 * day);
  assert.equal(complete.pendingPurchases, 0);
  assert.equal(complete.pendingNetCents, 0);
  assert.equal(complete.pendingRefundsCents, 0);
  assert.equal(complete.settledPurchases, 1);
  assert.equal(complete.refundsCents, 300);
  assert.equal(complete.netCents, 1399);
  assert.equal(complete.conversion, 1);
  assert.equal(complete.netCentsPer1000Exposed, 1399000);
});

test("admin price results are private, cached by mode and scoped to the split", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: start + 10 * day });
  const original = process.env.US_PREMIUM_PRICE_TEST;
  t.after(() => {
    if (original === undefined) delete process.env.US_PREMIUM_PRICE_TEST;
    else process.env.US_PREMIUM_PRICE_TEST = original;
  });
  const data = {
    [PRICE_EXPOSURES]: {
      [checkout.id]: exposure,
      baseline: { ...exposure, test: PRICE_TESTS.baseline, arm: "control", exposedAt: at(-day) },
      staff: { ...exposure, exposedAt: at(-day) },
    },
    [PRICE_CHECKOUTS]: {
      [payment.priceCheckoutId]: checkout,
      internal: { ...checkout, id: "staff" },
    },
    payments: {
      sale: { ...payment, email: "guest@example.org" },
      internal: { ...payment, userId: "staff-uid", priceCheckoutId: "internal" },
    },
  };
  let reads = 0;
  const learnerDays = [];
  const db = {
    collection(name) {
      reads++;
      if (name === "adminCache") return { doc: () => ({
        get: async () => ({ get: () => undefined }), set: async () => {},
      }) };
      if (name === "learnerDays") return { doc: day => ({ get: async () => {
        learnerDays.push(day);
        return { data: () => day === "2026-12-01" ? { guests: ["guest-browser-1"], guestMeta: { "guest-browser-1": { c: "US" } } } : undefined };
      } }) };
      return { where: (field, op, value) => {
        assert.equal(field, name === "payments" ? "priceTest" : "test");
        assert.equal(op, "==");
        assert.equal(value, split);
        return { select: (...fields) => ({ get: async () => ({
          docs: Object.entries(data[name]).filter(([, row]) => row[field] === value).map(([id, row]) => ({
            id, data: () => Object.fromEntries(fields.map(key => [key, row[key]])),
          })),
        }) }) };
      } };
    },
  };
  const filename = require.resolve("../lib/firebase-admin.ts");
  require.cache[filename] = { id: filename, filename, loaded: true, exports: {
    getAdminDb: () => db,
    getAdminAuth: () => ({
      verifyIdToken: async token => ({ email: token === "admin" ? ADMIN_EMAILS[0] : "guest@example.org" }),
      listUsers: async () => ({ users: [{ uid: "staff-uid", email: ADMIN_EMAILS[0] }] }),
    }),
  } };
  const { GET } = require("../app/api/admin/us-premium-price/route.ts");
  const request = (token, suffix = "") => GET(new NextRequest("https://example.org/api/admin/us-premium-price" + suffix, {
    headers: token ? { authorization: "Bearer " + token } : {},
  }));

  process.env.US_PREMIUM_PRICE_TEST = "baseline";
  assert.equal((await request()).status, 401);
  assert.equal((await request("guest")).status, 403);
  assert.equal(reads, 0);
  const inactive = await (await request("admin")).json();
  assert.equal(inactive.running, false);
  assert.equal(inactive.test, split);
  process.env.US_PREMIUM_PRICE_TEST = "split";
  const response = await request("admin");
  assert.equal(response.headers.get("x-cache"), "MISS");
  assert.equal(response.headers.get("cache-control"), "no-store");
  const report = await response.json();
  assert.equal(report.running, true);
  assert.equal(report.firstExposureAt, at(0));
  assert.equal(report.control.exposedBrowsers, 0);
  assert.equal(report.higher.exposedBrowsers, 1);
  assert.equal(report.higher.netCents, 1399);
  assert.equal(report.control.assignedGuests + report.higher.assignedGuests, 1);
  assert.deepEqual([...new Set(learnerDays)], ["2026-11-30", "2026-12-01"]);
  assert.equal(report.higher.pendingNetCents, 0);
  assert.doesNotMatch(JSON.stringify(report), /guest@|guest-browser|browser-hash|session-id|staff-uid/);
  assert.equal((await request("guest")).status, 403);
  assert.equal((await request("admin")).headers.get("x-cache"), "HIT");
  data[PRICE_EXPOSURES] = {};
  const refreshed = await request("admin", "?refresh=true");
  assert.equal(refreshed.headers.get("x-cache"), "MISS");
  assert.equal((await refreshed.json()).firstExposureAt, null);
});
