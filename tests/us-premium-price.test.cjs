require("tsx/cjs");
const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { activePriceTest, priceAssignment, PRICE_TESTS } = require("../lib/server/usPremiumPrice.ts");
const { priceReport, historicalPriceSummary } = require("../lib/server/usPremiumPriceReport.ts");
const store = new Map();
const db = {
  collection: name => ({ doc: id => ({
    key: name + "/" + id,
    get: async () => ({ exists: store.has(name + "/" + id), data: () => store.get(name + "/" + id) }),
  }) }),
  // ref.create() hangs on an existing document over REST, so the route must use createOnce().
  runTransaction: async fn => fn({ get: ref => ref.get(), create: (ref, value) => { store.set(ref.key, value); } }),
};
const filename = require.resolve('../lib/firebase-admin.ts');
require.cache[filename] = { id: filename, filename, loaded: true, exports: {
  getAdminDb: () => db, getAdminAuth: () => ({ verifyIdToken: async () => ({ uid: "abc", email: "learner@example.org" }) }),
} };
const { GET, POST } = require("../app/api/price/route.ts");
const original = process.env.US_PREMIUM_PRICE_TEST;
beforeEach(() => { delete process.env.US_PREMIUM_PRICE_TEST; store.clear(); });
afterEach(() => {
  if (original === undefined) delete process.env.US_PREMIUM_PRICE_TEST;
  else process.env.US_PREMIUM_PRICE_TEST = original;
});

function req(headers = {}, body) {
  return new NextRequest('https://www.tigertest.io/api/price', {
    headers: {
      referer: "https://www.tigertest.io/rbt/dashboard", cookie: "tt-cc=US",
      "x-vercel-ip-country": "US", "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15", ...headers,
    },
    ...(body && { method: "POST", body: JSON.stringify(body) }),
  });
}

test("inactive by default, fail closed and keep gifts, native, non-US and unmeasured requests outside the test", async () => {
  assert.deepEqual(await GET(req()).json(), { country: "US", currency: "usd", amount: 9.99 });
  process.env.US_PREMIUM_PRICE_TEST = "unknown";
  assert.equal(activePriceTest(req()), null);
  process.env.US_PREMIUM_PRICE_TEST = "split";
  assert.equal(activePriceTest(req()), PRICE_TESTS.split);
  assert.equal(activePriceTest(req(), "dev@johnbrophy.net"), null);
  assert.equal(activePriceTest(req(), null, true), null);
  for (const headers of [
    { "x-vercel-ip-country": "KW" }, { "x-vercel-ip-country": "CA" }, { "x-vercel-ip-country": "" },
    { referer: "https://www.tigertest.io/gift?occasion=goodluck" },
    { referer: "https://www.tigertest.io/ks2-sats/dashboard" },
    { referer: "https://example.org/rbt/test" }, { referer: "" }, { cookie: "tt-cc=US; tt-consent=denied" },
    { "user-agent": "Mozilla/5.0 Chrome TigerTestApp/1 (ios)" }, { "user-agent": "Googlebot/3" },
  ]) assert.equal(activePriceTest(req(headers)), null);
  assert.deepEqual(await GET(req({ "x-vercel-ip-country": "KW" })).json(), { country: "KW", currency: "usd", amount: 9.99 });
  assert.equal((await GET(req({ "x-vercel-ip-country": "CA" })).json()).currency, "cad");
});

test("assignment is stable and independent of the baseline, and only an explicit exposure writes a record", async () => {
  const browserId = "example-browser-42";
  const id = priceAssignment(PRICE_TESTS.split, browserId);
  assert.equal(id.id.length, 64);
  assert.deepEqual(priceAssignment(PRICE_TESTS.split, browserId), id);
  assert.equal(priceAssignment(PRICE_TESTS.split, "../bad/path"), null);
  assert.notEqual(priceAssignment(PRICE_TESTS.baseline, browserId).id, id.id);
  const arms = new Set();
  for (let i = 0; i < 50; i++) {
    const browser = browserId + i;
    assert.equal(priceAssignment(PRICE_TESTS.baseline, browser).price.amount, 9.99);
    arms.add(priceAssignment(PRICE_TESTS.split, browser).price.amount);
  }
  assert.deepEqual(arms, new Set([9.99, 16.99]));
  const body = { browserId, test: PRICE_TESTS.split };
  assert.equal((await POST(req({}, body))).status, 403);
  process.env.US_PREMIUM_PRICE_TEST = "split";
  assert.deepEqual(await (await POST(req({}, body))).json(), { test: PRICE_TESTS.split, ...id.price });
  assert.equal(store.size, 0);
  const expose = () => POST(req({}, { ...body, exposed: true }));
  assert.equal((await expose()).status, 204);
  const first = store.get("premiumPriceExposures/" + id.id);
  assert.equal(first.arm, id.arm);
  assert.equal((await expose()).status, 204);
  assert.equal(store.size, 1);
  assert.strictEqual(store.get("premiumPriceExposures/" + id.id), first);
  store.set("users/abc", { classMemberships: ["a"] });
  assert.equal((await POST(req({ authorization: "Bearer test" }, body))).status, 403);
});

test("revenue is net of full and partial refunds for unique browsers with a full seven days, even on webhook retries", () => {
  const t = PRICE_TESTS.split;
  const at = "2026-12-01T00:00:00.800Z";
  const exp = (key, arm = "control", exposedAt = at) => ({ key, arm, test: t, exposedAt });
  const exposures = [exp("a"), exp("a"), exp("b"), exp("c", "higher"), exp("new", "higher", "2026-12-08")];
  const checkouts = exposures.map(e => ({ key: "session-" + e.key, id: e.key, test: t }));
  const payment = (key, other) => ({ key, country: "US", currency: "usd", status: "succeeded", priceTest: t,
    priceCheckoutId: "session-" + key, pricePaidAt: "2026-12-01T00:00:00Z", amount: 999, ...other });
  const payments = [
    payment("a", { status: "partially_refunded", refundedCents: 199 }), payment("a"),
    payment("b", { status: "refunded" }), payment("c", { amount: 1699 }),
    payment("new", { amount: 1699, pricePaidAt: "2026-12-08T01:00:00Z" }),
    payment("late", { priceCheckoutId: "session-b", pricePaidAt: "2026-12-08T00:00:01Z" }),
    payment("internal", { userId: "staff" }), payment("missing"), payment("badprice", { priceCheckoutId: "session-c" }),
  ];
  const report = priceReport(t, exposures, checkouts, payments, new Set(["staff"]), Date.parse("2026-12-09"));
  assert.equal(report.control.exposedBrowsers, 2);
  assert.equal(report.control.matureBrowsers, 2);
  // b was fully refunded: still a buyer, but worth nothing in net revenue.
  assert.equal(report.control.payingBrowsers, 2);
  assert.equal(report.control.conversion, 1);
  assert.equal(report.control.settledPurchases, 2);
  assert.equal(report.control.fullyRefunded, 1);
  assert.equal(report.control.netCents, 800);
  assert.equal(report.control.refundsCents, 1198);
  assert.equal(report.control.netCentsPer1000Exposed, 400000);
  assert.equal(report.higher.exposedBrowsers, 2);
  assert.equal(report.higher.matureBrowsers, 1);
  assert.equal(report.higher.netCents, 1699);
  assert.equal(report.unmatchedPurchases, 1);
  assert.equal(report.priceMismatches, 1);
  assert.equal(priceReport(t, [], [], [], new Set()).control.conversion, null);
});

test("the split check recomputes arms for US guests and counts each browser once", () => {
  const t = PRICE_TESTS.split;
  const pick = arm => Array.from({ length: 60 }, (_, i) => "guest-browser-" + i).filter(id => priceAssignment(t, id).arm === arm);
  const [c1, c2, c3, c4] = pick("control");
  const [h1, h2] = pick("higher");
  const shown = [c1, h1].map(id => ({ key: priceAssignment(t, id).id, arm: priceAssignment(t, id).arm, test: t, exposedAt: "2026-12-01" }));
  const us = { c: "US", ua: "Mozilla/5.0 (iPhone)" };
  const days = [
    { guests: [c1, c2, c3, h1, "../bad"], guestMeta: { [c1]: us, [c2]: us, [c3]: { c: "CA" }, [h1]: us, "../bad": us } },
    { guests: [c1, h2, c4], guestMeta: { [c1]: us, [h2]: us, [c4]: { c: "US", ua: "Googlebot/2.1" } } }, {},
  ];
  const report = priceReport(t, shown, [], [], new Set(), Date.parse("2026-12-03"), days);
  assert.deepEqual([report.control.assignedGuests, report.control.assignedGuestsShown], [2, 1]);
  assert.deepEqual([report.higher.assignedGuests, report.higher.assignedGuestsShown], [2, 1]);
});

test("historical opens count repeats and exclude non-US, gifts, unpaid, internal and out-of-window purchases", () => {
  const base = { country: "US", currency: "usd", amount: 999, status: "succeeded", createdAt: "2026-12-04T12:00:00Z" };
  const rows = [base, { ...base, gift: true }, { ...base, country: "MX" }, { ...base, userId: "staff" },
    { ...base, createdAt: "2026-12-30" }, { ...base, status: "pending" },
    { ...base, status: "partially_refunded", refundedCents: 198 }];
  assert.deepEqual(historicalPriceSummary("2026-12-01", "2026-12-04", { "2026-12-01": 4, "2026-12-04": 6, "2026-12-05": 9 }, rows, new Set(["staff"])), {
    start: "2026-12-01", end: "2026-12-04", usPaywallOpens: 10, settledPurchases: 2, fullyRefunded: 0,
    grossCents: 1998, refundsCents: 198, netCents: 1800, netCentsPer1000Opens: 180000,
  });
});

// Exercise the real client cache and API together. Each test gets one page load.
function firstVisit(t) {
  process.env.US_PREMIUM_PRICE_TEST = "baseline";
  const calls = [];
  for (const [name, value] of Object.entries({
    window: { location: new URL("https://www.tigertest.io/rbt/dashboard") },
    document: { cookie: "" },
    navigator: { userAgent: req().headers.get("user-agent") },
    localStorage: { getItem: () => null },
    fetch: async (_url, options) => {
      const body = options.body && JSON.parse(options.body);
      calls.push(body ? (body.exposed ? "exposure" : "quote") : "base");
      return (body ? POST : GET)(req({ cookie: document.cookie }, body));
    },
  })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    t.after(() => old ? Object.defineProperty(globalThis, name, old) : delete globalThis[name]);
  }
  for (const [name, exports] of Object.entries({
    firebase: { auth: { currentUser: null, authStateReady: async () => {} } },
    enrollment: { getBrowserId: () => "example-browser-42" },
  })) {
    const id = require.resolve("../lib/" + name + ".ts");
    const old = require.cache[id];
    require.cache[id] = { id, filename: id, loaded: true, exports };
    t.after(() => old ? require.cache[id] = old : delete require.cache[id]);
  }
  const local = require.resolve("../lib/localPrice.ts");
  delete require.cache[local];
  t.after(() => delete require.cache[local]);
  return { ...require("../lib/localPrice.ts"), calls };
}

test("a first US visit gets a baseline quote once the country cookie arrives", async t => {
  const p = firstVisit(t);
  assert.equal((await p.loadPremiumPrice()).amount, 9.99);
  assert.equal(p.knownPremiumPrice().experiment, undefined);
  document.cookie = "tt-cc=US";
  const [a, b] = await Promise.all([p.loadPremiumPrice(), p.loadPremiumPrice()]);
  assert.strictEqual(a, b);
  assert.equal(a.experiment.test, PRICE_TESTS.baseline);
  assert.equal(a.amount, 9.99);
  assert.equal(store.size, 0);
  await p.recordVisiblePrice();
  await p.recordVisiblePrice();
  assert.equal(p.priceCheckoutFields().priceOffer.test, PRICE_TESTS.baseline);
  assert.deepEqual(p.calls, ["base", "base", "quote", "exposure"]);
  assert.equal(store.size, 1);
});

test("a slow initial lookup cannot overwrite the measured offer", async t => {
  const p = firstVisit(t);
  const fetchPrice = global.fetch;
  let release;
  const delayed = new Promise(resolve => { release = resolve; });
  global.fetch = async (...args) => {
    const response = fetchPrice(...args);
    if (p.calls.length === 1) await delayed;
    return response;
  };
  const early = p.loadPremiumPrice();
  document.cookie = "tt-cc=US";
  const updated = p.loadPremiumPrice();
  await new Promise(resolve => setImmediate(resolve));
  release();
  const ready = await updated;
  assert.strictEqual(await early, ready);
  assert.strictEqual(p.knownPremiumPrice(), ready);
  assert.equal(ready.experiment.test, PRICE_TESTS.baseline);
  assert.deepEqual(p.calls, ["base", "base", "quote"]);
});

test("permission changes never reprice a visible offer", async t => {
  const p = firstVisit(t);
  const shown = await p.loadPremiumPrice();
  await p.recordVisiblePrice();
  document.cookie = "tt-cc=US";
  assert.strictEqual(await p.loadPremiumPrice(), shown);
  assert.equal(p.priceCheckoutFields().priceOffer, undefined);
  assert.deepEqual(p.calls, ["base"]);
});

test("a checkout started during the retry keeps its original quote", async t => {
  const p = firstVisit(t);
  const original = await p.loadPremiumPrice();
  document.cookie = "tt-cc=US";
  const retry = p.loadPremiumPrice();
  const sent = p.priceCheckoutFields();
  assert.strictEqual(await retry, original);
  assert.deepEqual(p.priceCheckoutFields(), sent);
  assert.equal(sent.priceOffer, undefined);
  assert.equal(store.size, 0);
});

test("a failed retry keeps the original server price eligible for checkout", async t => {
  const p = firstVisit(t);
  const original = await p.loadPremiumPrice();
  document.cookie = "tt-cc=US";
  global.fetch = async () => new Response(null, { status: 503 });
  assert.strictEqual(await p.loadPremiumPrice(), original);
  assert.deepEqual(p.priceCheckoutFields(), { displayedPrice: { currency: "usd", amount: 9.99 } });
});

test("declining analytics keeps a first visit outside the baseline", async t => {
  const p = firstVisit(t);
  await p.loadPremiumPrice();
  document.cookie = "tt-cc=US; tt-consent=denied";
  await p.loadPremiumPrice();
  await p.recordVisiblePrice();
  assert.equal(p.priceCheckoutFields().priceOffer, undefined);
  assert.deepEqual(p.calls, ["base"]);
});

test("public US price copy and homepage FAQs follow the configured mode", () => {
  const { usPremiumPriceText } = require("../lib/pricing.ts");
  const { homeCopy } = require("../components/home/homeCopy.ts");
  const { HOME_LANGUAGES } = require("../lib/homeLanguages.ts");
  const words = {
    en: "or", de: "oder", es: "o", pt: "ou", fr: "ou", it: "o",
    nl: "of", pl: "lub", vi: "hoặc", ko: "또는", zh: "或",
  };
  const configPath = require.resolve("../next.config.ts");
  const before = process.env.NEXT_PUBLIC_US_PRICE_SPLIT;
  try {
    for (const mode of ["off", "baseline", "split", "unknown"]) {
      process.env.US_PREMIUM_PRICE_TEST = mode;
      delete require.cache[configPath];
      const config = require(configPath);
      process.env.NEXT_PUBLIC_US_PRICE_SPLIT = (config.default ?? config).env.NEXT_PUBLIC_US_PRICE_SPLIT;
      for (const lang of HOME_LANGUAGES) {
        const faq = homeCopy(lang).usFaqs(100).map(item => item.a).join(" ");
        if (!words[lang]) {
          // The remaining translations describe Premium without quoting a price.
          assert.doesNotMatch(faq, /[$€]|\d+[.,]\d{2}/, lang);
          continue;
        }
        const expected = mode === "split" ? `$9.99 ${words[lang]} $16.99` : "$9.99";
        assert.equal(usPremiumPriceText(lang), expected, `${mode} ${lang}`);
        assert.ok(faq.includes(expected), `${mode} ${lang} FAQ should include ${expected}`);
        if (mode !== "split") assert.doesNotMatch(faq, /16[.,]99/, lang);
      }
    }
  } finally {
    delete require.cache[configPath];
    if (before === undefined) delete process.env.NEXT_PUBLIC_US_PRICE_SPLIT;
    else process.env.NEXT_PUBLIC_US_PRICE_SPLIT = before;
  }
});
