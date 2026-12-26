// Last week's money in the Monday owner digest (lib/server/weeklyMoney.ts,
// lib/server/weeklyMoneyRead.ts, /api/cron/owner-digest): Eastern-time weeks,
// refunds, missing cost sources, profit and the Google line. Made-up numbers only.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");
const { weeklyMoney, moneyWeeks, paymentsSinceIso, lastWeekSection, easternDay } = require("../lib/server/weeklyMoney.ts");
const { buildOwnerDigest } = require("../lib/ownerWatch.ts");
const { COST_SOURCES } = require("../lib/costs.ts");

// Monday Jan 11 2027, 7:10am Eastern (EST, UTC-5). Last week is Jan 4 to 10.
const NOW = Date.parse("2027-01-11T12:10:00Z");
const ok = Object.fromEntries(COST_SOURCES.map((s) => [s, { state: "ok" }]));
const pay = (createdAt, over = {}) => ({ userId: "u1", email: "buyer@example.com", status: "succeeded", amount: 999, currency: "usd", createdAt, ...over });
const costDay = (day, cents) => ({ day, vercel: cents, firebase: cents, claude: cents, openai: 0, stripe: cents, total: 4 * cents });
const days = (from, n) => Array.from({ length: n }, (_, i) => new Date(Date.parse(`${from}T12:00:00Z`) + i * 86_400_000).toISOString().slice(0, 10));

test("weeks are 7 full Eastern days ending yesterday", () => {
  assert.deepEqual(moneyWeeks(NOW), { cur: { from: "2027-01-04", to: "2027-01-10" }, prev: { from: "2026-12-28", to: "2027-01-03" } });
  // 11:30pm Eastern on Sunday is still Sunday, though it is Monday in UTC.
  assert.equal(easternDay(Date.parse("2027-01-11T04:30:00Z")), "2027-01-10");
  // The query reaches a day further back than the earliest Eastern day.
  assert.equal(paymentsSinceIso(NOW), "2026-12-27T00:00:00.000Z");
});

test("payments fall in the week of their Eastern day", () => {
  const m = weeklyMoney({
    now: NOW,
    costDays: [],
    costSources: ok,
    payments: [
      pay("2027-01-11T04:30:00Z"), // Sun Jan 10, 11:30pm Eastern: last week
      pay("2027-01-04T05:00:00Z"), // Mon Jan 4, midnight Eastern: last week
      pay("2027-01-04T04:59:00Z"), // Sun Jan 3, 11:59pm Eastern: the week before
      pay("2027-01-11T05:00:00Z"), // Mon Jan 11, today: neither
      pay("2026-12-28T04:00:00Z"), // Sun Dec 27, 11pm Eastern: too early
    ],
  });
  assert.equal(m.cur.purchases, 2);
  assert.equal(m.cur.revenueCents, 1998);
  assert.equal(m.prev.purchases, 1);
  assert.equal(m.prev.revenueCents, 999);
});

test("refunds reduce revenue; full refunds, other statuses and internal accounts do not count", () => {
  const at = "2027-01-06T15:00:00Z";
  const m = weeklyMoney({
    now: NOW,
    costDays: [],
    costSources: ok,
    internalUids: new Set(["staff"]),
    payments: [
      pay(at),
      pay(at, { status: "partially_refunded", refundedCents: 400 }),
      pay(at, { status: "refunded", refundedCents: 999 }),
      pay(at, { status: "pending" }),
      pay(at, { userId: "staff" }),
      pay(at, { userId: null, email: "tester@johnbrophy.net" }),
      // A local price: the stored US cents, less the independent USD refund.
      pay(at, { currency: "gbp", amount: 800, amountUsdCents: 1000, status: "partially_refunded", refundedCents: 200, refundedUsdCents: 257 }),
    ],
  });
  assert.equal(m.cur.purchases, 3);
  assert.equal(m.cur.revenueCents, 999 + 599 + 743);
});

test("profit is revenue minus the costs of the same days", () => {
  const m = weeklyMoney({
    now: NOW,
    costSources: ok,
    costDays: days("2026-12-27", 16).map((d) => costDay(d, 10)),
    payments: [pay("2027-01-05T15:00:00Z"), pay("2027-01-06T15:00:00Z"), pay("2026-12-30T15:00:00Z")],
  });
  assert.equal(m.cur.costCents, 7 * 40);
  assert.equal(m.cur.profitCents, 1998 - 280);
  assert.equal(m.prev.costCents, 280);
  assert.equal(m.prev.profitCents, 999 - 280);
  assert.equal(m.prev.profitCents < m.cur.profitCents, true);
  assert.deepEqual(m.cur.missingSources, []);
});

test("a missing cost source is named, never counted as zero", () => {
  const m = weeklyMoney({
    now: NOW,
    costSources: { ...ok, firebase: { state: "off", note: "Turn on the export." }, vercel: { state: "error", note: "Vercel answered 500." } },
    costDays: days("2026-12-27", 16).map((d) => costDay(d, 10)),
    payments: [pay("2027-01-05T15:00:00Z")],
  });
  assert.deepEqual(m.cur.missingSources, [{ source: "vercel", why: "could not be read" }, { source: "firebase", why: "not set up" }]);
  assert.equal(m.cur.costCents, 7 * 20);
  const s = lastWeekSection(m, null, NOW);
  assert.match(s.lines[1], /Not counted: Vercel \(could not be read\), Firebase \(not set up\)/);
  assert.match(s.lines[2], /^Profit before fixed bills and the costs not counted: \$8\.59 /);
});

test("Claude and OpenAI count as missing for days before their daily record", () => {
  const monday = Date.parse("2026-12-14T12:10:00Z");
  const m = weeklyMoney({ now: monday, costSources: ok, costDays: [], payments: [] });
  assert.deepEqual(m.cur.missingSources.map((x) => x.source), ["claude", "openai"]);
  assert.match(lastWeekSection(m, null, monday).lines[1], /Claude API \(no daily record before Dec 9\)/);
});

test("costs that cannot be read leave profit out; payments that cannot be read say so", () => {
  const m = weeklyMoney({ now: NOW, costDays: null, payments: [pay("2027-01-05T15:00:00Z")] });
  assert.equal(m.cur.costCents, null);
  assert.equal(m.cur.profitCents, null);
  const s = lastWeekSection(m, null, NOW);
  assert.equal(s.lines.length, 2);
  assert.match(s.lines[0], /^Sales: 1 sale, \$9\.99 \(week before: 0, \$0\.00\)$/);
  assert.equal(s.lines[1], "Costs: could not be read, so profit is not worked out.");
  assert.deepEqual(lastWeekSection(null, null, NOW).lines, ["Sales, costs and profit could not be read this week."]);
});

test("the section reads plainly, with the Google line only when there is a report", () => {
  const m = weeklyMoney({
    now: NOW,
    costSources: ok,
    costDays: days("2026-12-27", 16).map((d) => costDay(d, 25)),
    payments: [...Array(12)].map(() => pay("2027-01-05T15:00:00Z")).concat([...Array(9)].map(() => pay("2026-12-30T15:00:00Z"))),
  });
  const s = lastWeekSection(m, { clicks: 5430, prevClicks: 4900 }, NOW);
  assert.equal(s.title, "Last week (Jan 4 to Jan 10)");
  assert.deepEqual(s.lines, [
    "Sales: 12 sales, $119.88 (week before: 9, $89.91)",
    "Costs: $7.00 (week before: $7.00)",
    "Profit before fixed bills: $112.88 (week before: $82.91)",
    "Google: 5,430 clicks in the last 28 days (previous 28: 4,900)",
  ]);
  assert.equal(lastWeekSection(m, null, NOW).lines.some((l) => l.startsWith("Google")), false);
  for (const text of [JSON.stringify(s), JSON.stringify(lastWeekSection(null, null, NOW))]) assert.doesNotMatch(text, /\u2014/);
});

test("the digest shows last week first and does not count it as something that needs John", () => {
  const handled = { fixed: 0, kept: 0, replies: 0, sources: 0, upkeep: 0 };
  const lastWeek = { title: "Last week (Jan 4 to Jan 10)", lines: ["Sales: 1 sale, $9.99 (week before: 0, $0.00)", "Google: 10 clicks in the last 28 days (previous 28: 5)"] };
  const d = buildOwnerDigest({ now: NOW, siteUrl: "https://www.tigertest.io", prs: [], jobs: [], handled, lastWeek });
  assert.equal(d.count, 0);
  assert.equal(d.subject, "Tigertest: nothing needs you this week");
  assert.ok(d.html.startsWith("<p><strong>Last week (Jan 4 to Jan 10)</strong></p><ul><li>Sales: 1 sale"));
  assert.ok(d.html.indexOf("Last week") < d.html.indexOf("Nothing needs you"));
  assert.deepEqual(d.lastWeek, lastWeek);
  assert.doesNotMatch(d.html, /\u2014/);
  const without = buildOwnerDigest({ now: NOW, siteUrl: "https://www.tigertest.io", prs: [], jobs: [], handled });
  assert.equal(without.lastWeek, null);
  assert.doesNotMatch(without.html, /Last week/);
});

// ── The reads and the route, with Firestore, costs and email faked ───────────

function load(path, mocks) {
  const oldLoad = Module._load;
  Module._load = function (request, parent, main) {
    if (request in mocks) return mocks[request];
    return oldLoad.call(this, request, parent, main);
  };
  try {
    delete require.cache[require.resolve(path)];
    return require(path);
  } finally {
    Module._load = oldLoad;
  }
}

test("payments are read by a createdAt range, and failing costs still give the sales", async () => {
  const queries = [];
  const db = {
    collection: (name) => ({
      where: (field, op, value) => {
        queries.push([name, field, op, value]);
        return { select: () => ({ get: async () => ({ docs: [{ data: () => pay("2027-01-05T15:00:00Z") }] }) }) };
      },
    }),
  };
  const { readWeeklyMoney } = load("../lib/server/weeklyMoneyRead.ts", {
    "@/lib/server/costsAdmin": { buildCostsAdmin: async () => { throw new Error("Vercel is down"); } },
    "@/lib/server/internalUsers": { getInternalUids: async () => new Set() },
  });
  const m = await readWeeklyMoney(db, NOW);
  assert.deepEqual(queries, [["payments", "createdAt", ">=", "2026-12-27T00:00:00.000Z"]]);
  assert.equal(m.cur.purchases, 1);
  assert.equal(m.cur.costCents, null);

  const broken = { collection: () => ({ where: () => ({ select: () => ({ get: async () => { throw new Error("no Firestore"); } }) }) }) };
  const { readWeeklyMoney: again } = load("../lib/server/weeklyMoneyRead.ts", {
    "@/lib/server/costsAdmin": { buildCostsAdmin: async () => ({ days: [], sources: ok }) },
    "@/lib/server/internalUsers": { getInternalUids: async () => new Set() },
  });
  assert.equal(await again(broken, NOW), null);
});

test("?dry=1 includes the section, and a money failure never stops the digest", async () => {
  const { NextRequest } = require("next/server");
  let money = null;
  const sends = [];
  const { GET } = load("../app/api/cron/owner-digest/route.ts", {
    "@/lib/firebase-admin": { getAdminDb: () => ({}) },
    "@/lib/resend": { sendEmail: async (p) => { sends.push(p); return { ok: true }; } },
    "@/lib/server/ownerWatch": {
      readHandledWeek: async () => ({ fixed: 0, kept: 0, replies: 0, sources: 0, upkeep: 0 }),
      readOpenPrs: async () => [],
      readWatchdogState: async () => ({}),
      readGscTotals: async () => ({ clicks: 120, prevClicks: 100 }),
      readHeldReportCount: async () => null,
    },
    "@/lib/server/weeklyMoneyRead": { readWeeklyMoney: async () => money },
  });
  process.env.CRON_SECRET = "cron";
  const realNow = Date.now;
  Date.now = () => NOW;
  try {
    const call = (q) => GET(new NextRequest(`https://www.tigertest.io/api/cron/owner-digest${q}`, { headers: { authorization: "Bearer cron" } }));
    money = weeklyMoney({ now: NOW, costSources: ok, costDays: [], payments: [pay("2027-01-05T15:00:00Z")] });
    const dry = await (await call("?dry=1")).json();
    assert.equal(dry.dry, true);
    assert.equal(dry.lastWeek.title, "Last week (Jan 4 to Jan 10)");
    assert.equal(dry.lastWeek.lines[0], "Sales: 1 sale, $9.99 (week before: 0, $0.00)");
    assert.equal(dry.lastWeek.lines[3], "Google: 120 clicks in the last 28 days (previous 28: 100)");
    assert.equal(sends.length, 0);

    money = null;
    const res = await call("");
    assert.equal(res.status, 200);
    assert.equal(sends.length, 1);
    assert.match(sends[0].html, /Sales, costs and profit could not be read this week\./);
  } finally {
    Date.now = realNow;
  }
});
