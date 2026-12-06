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
