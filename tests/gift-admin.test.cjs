// The Gifts card on /admin (lib/giftAdmin.ts, /api/admin/gifts): stages,
// revenue net of refunds, internal accounts left out, abandoned checkouts.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { summarizeGifts, giftStage } = require("../lib/giftAdmin.ts");

const NOW = Date.parse("2026-12-06T12:00:00Z");
const DAY = 86_400_000;
const iso = (daysAgo) => new Date(NOW - daysAgo * DAY).toISOString();

test("each paid gift lands in one stage", () => {
  assert.strictEqual(giftStage({ id: "a", status: "paid" }), "scheduled");
  assert.strictEqual(giftStage({ id: "a", status: "paid", deliveredAt: iso(1) }), "unclaimed");
  assert.strictEqual(giftStage({ id: "a", status: "claimed", claimedAt: iso(1) }), "claimed");
  assert.strictEqual(giftStage({ id: "a", status: "refunded" }), "refunded");
  assert.strictEqual(giftStage({ id: "a", status: "pending" }), null);
});

test("sales, revenue, occasions and internal gifts", () => {
  const gifts = [
    { id: "g1", status: "paid", occasion: "christmas", paidAt: iso(2), sendAt: iso(-10) },
    { id: "g2", status: "claimed", occasion: "christmas", paidAt: iso(5), deliveredAt: iso(5), claimedAt: iso(4), sendNow: true },
    { id: "g3", status: "refunded", occasion: null, paidAt: iso(40) },
    { id: "g4", status: "pending", createdAt: iso(1) },
    { id: "g5", status: "paid", buyerUid: "staff", paidAt: iso(1) },
  ];
  const payments = [
    { giftId: "g1", amount: 999, currency: "usd", country: "US" },
    { giftId: "g2", amount: 799, currency: "gbp", amountUsdCents: 1000, country: "GB" },
    { giftId: "g3", amount: 999, currency: "usd", refundedCents: 999 },
    { giftId: "g5", amount: 999, currency: "usd" },
  ];
  const r = summarizeGifts(gifts, payments, new Set(["staff"]), NOW);
  assert.strictEqual(r.sold, 3);
  assert.strictEqual(r.sold30d, 2);
  assert.strictEqual(r.revenueCents, 1999);
  assert.strictEqual(r.revenue30dCents, 1999);
  assert.deepStrictEqual(r.stages, { scheduled: 1, unclaimed: 0, claimed: 1, refunded: 1 });
  assert.strictEqual(r.abandoned, 1);
  assert.strictEqual(r.internal, 1);
  assert.deepStrictEqual(r.recent.map((g) => g.id), ["g1", "g2", "g3"]);
  assert.deepStrictEqual(r.byOccasion[0], { occasion: "The holidays", sold: 2, claimed: 1, revenueCents: 1999 });
  assert.strictEqual(r.byOccasion[1].occasion, "No occasion");
});

test("the admin route gates, caches and sends no buyer or recipient details", () => {
  const src = fs.readFileSync(path.join(__dirname, "../app/api/admin/gifts/route.ts"), "utf8");
  assert.match(src, /requireAdmin\(/);
  assert.match(src, /cachedAdminPayload\(/);
  const lib = fs.readFileSync(path.join(__dirname, "../lib/giftAdmin.ts"), "utf8");
  for (const field of ["recipientEmail", "buyerEmail", "fromName", "message", "code"]) {
    assert.doesNotMatch(lib, new RegExp(`\\b${field}:`), `${field} must not be in the admin payload`);
  }
});

test("visits, checkouts and sales are split by where the buyer came from", () => {
  const { giftSourceFromParams } = require("../lib/giftSource.ts");
  const q = (s) => new URLSearchParams(s);
  assert.strictEqual(giftSourceFromParams(q("from=footer")), "footer");
  assert.strictEqual(giftSourceFromParams(q("occasion=christmas&from=home")), "home");
  assert.strictEqual(giftSourceFromParams(q("occasion=diwali&utm_source=tigertest&utm_medium=email&utm_campaign=gift_diwali")), "email");
  assert.strictEqual(giftSourceFromParams(q("from=evil")), "other");
  assert.strictEqual(giftSourceFromParams(q("")), "other");

  const gifts = [
    { id: "a", status: "paid", source: "footer", paidAt: iso(1) },
    { id: "b", status: "pending", source: "footer", createdAt: iso(1) },
    { id: "c", status: "claimed", source: "email", paidAt: iso(2), claimedAt: iso(1) },
    { id: "d", status: "paid", paidAt: iso(50) },
  ];
  const payments = [{ giftId: "a", amount: 999, currency: "usd" }, { giftId: "c", amount: 999, currency: "usd" }, { giftId: "d", amount: 999, currency: "usd" }];
  const visits = { bySource: { footer: 40, home: 10, email: 5 }, daily: { [iso(2).slice(0, 10)]: { total: 7, footer: 4, home: 3 }, "2026-01-01": { footer: 36 } } };
  const r = summarizeGifts(gifts, payments, new Set(), NOW, visits);
  const by = Object.fromEntries(r.bySource.map((s) => [s.source, s]));
  assert.deepStrictEqual(Object.keys(by), ["footer", "home", "email", "welcome", "settings", "other", "unknown"]);
  assert.deepStrictEqual([by.footer.visits, by.footer.visits30d, by.footer.checkouts, by.footer.sold, by.footer.revenueCents], [40, 4, 2, 1, 999]);
  assert.deepStrictEqual([by.home.visits, by.home.visits30d, by.home.sold], [10, 3, 0]);
  assert.deepStrictEqual([by.email.visits, by.email.sold], [5, 1]);
  assert.deepStrictEqual([by.unknown.checkouts, by.unknown.sold], [1, 1]);
  assert.strictEqual(r.visitsSince, "2026-01-01");
  assert.strictEqual(r.recent.find((g) => g.id === "a").source, "Footer link");
});

test("the footer, homepage tiger and gift checkout carry the source", () => {
  const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  assert.match(read("components/Footer.tsx"), /href="\/gift\?from=footer"/);
  assert.match(read("lib/giftOccasions.ts"), /&from=home/);
  assert.match(read("components/gift/GiftForm.tsx"), /\/api\/analytics\/gift-visit/);
  assert.match(read("components/gift/GiftForm.tsx"), /isInternalBrowser\(/);
  assert.match(read("app/api/analytics/gift-visit/route.ts"), /isBotRequest\(/);
  assert.match(read("app/api/gift/checkout/route.ts"), /source: isGiftSource\(body\.source\)/);
});
