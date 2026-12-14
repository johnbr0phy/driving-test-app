const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
require("tsx/cjs");
const { giftAssignment, giftPlacementEligible, giftCareerExam, GIFT_WINDOW_MS, GIFT_ARMS } = require("../lib/giftPlacement.ts");
const { giftSourceFromParams } = require("../lib/giftSource.ts");
const { summarizeGifts } = require("../lib/giftAdmin.ts");
const now = Date.parse("2026-12-14T00:00:00Z");
const iso = (difference) => new Date(now + difference).toISOString();
const buyer = { subscription: { isPremium: true }, primaryExam: "realestate", language: "en" };

test("gift links are limited to eligible paying career learners", () => {
  assert.equal(giftPlacementEligible(buyer), true);
  assert.equal(giftCareerExam("nclex"), true);
  for (const id of ["sat", "act", "ged", "timestables", "dmv", "", undefined]) {
    assert.equal(giftCareerExam(id), false);
  }
  for (const extra of [
    { primaryExam: "sat" }, { firstSignupExamId: "ged" }, { startedExams: ["nclex", "act"] },
    { classMemberships: [{ kind: "quiz" }] }, { classMemberships: [{}] }, { signupOrigin: { teacher: true } },
    { subscription: { isPremium: true, giftId: "gift" } }, { subscription: {} }, { language: "fr" },
  ]) assert.equal(giftPlacementEligible({ ...buyer, ...extra }), false);
});

test("only a fresh return starts the test, assignment survives revisits and ends at seven days", () => {
  const unexpected = () => assert.fail("must not reroll");
  assert.equal(giftAssignment(null, "settings", iso(0), now, unexpected), null);
  for (const purchasedAt of [iso(1), iso(-3600_000), "invalid"]) {
    assert.equal(giftAssignment(null, "welcome", purchasedAt, now, unexpected), null);
  }
  for (const arm of GIFT_ARMS) {
    const first = giftAssignment(null, "welcome", iso(-10), now, () => arm);
    assert.deepEqual(first, { arm, startedAt: iso(0) });
    assert.deepEqual(giftAssignment(first, "settings", iso(-10), now + 1, unexpected), first);
    assert.equal(giftAssignment(first, "settings", iso(-10), now + GIFT_WINDOW_MS, unexpected), null);
    assert.equal(giftAssignment(first, "welcome", iso(-10), now + GIFT_WINDOW_MS, unexpected), null);
  }
});

test("the test credits every link but only completed cohorts and purchases inside their window, net of refunds", () => {
  for (const source of ["welcome", "settings"]) assert.equal(giftSourceFromParams(new URLSearchParams({from: source})), source);
  const completed = { arm: "control", startedAt: iso(-GIFT_WINDOW_MS) };
  const assignments = new Map([
    ["account-1", completed], ["account-2", { ...completed, arm: "settings" }],
    ["staff", completed], ["account-3", { arm: "welcome", startedAt: iso(-100) }],
  ]);
  const gift = { status: "paid", buyerUid: "account-1", source: "footer", paidAt: iso(-50) };
  const gifts = [
    { ...gift, id: "1" },
    { ...gift, id: "2", paidAt: iso(0) },
    { ...gift, id: "3", createdAt: iso(-GIFT_WINDOW_MS - 1) },
    { ...gift, id: "4", buyerUid: "account-2", source: "settings" },
    { ...gift, id: "5", buyerUid: "account-3", source: "welcome" },
    { ...gift, id: "6", buyerUid: "staff" },
  ];
  const payments = gifts.map(g => ({ giftId: g.id, amount: 999, currency: "usd", refundedCents: g.id === "1" ? 500 : 0 }));
  const report = summarizeGifts(gifts, payments, new Set(["staff"]), now, {}, assignments);
  assert.deepEqual(report.placements, [
    { arm: "control", enrolled: 1, complete: 1, sold: 1, revenueCents: 499 },
    { arm: "welcome", enrolled: 1, complete: 0, sold: 0, revenueCents: 0 },
    { arm: "settings", enrolled: 1, complete: 1, sold: 1, revenueCents: 999 },
  ]);
  assert.doesNotMatch(JSON.stringify(report), /account-/);
});

test("both sides require the opt-in flag and checkout analytics eligibility, with server-side teacher and payment checks", () => {
  const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const api = read("app/api/gift/placement/route.ts");
  const ui = read("components/gift/GiftPlacement.tsx");
  for (const source of [api, ui]) {
    assert.match(source, /NEXT_PUBLIC_GIFT_PLACEMENT_TEST !== "on"/);
    assert.match(source, /checkoutMeasurementAllowed\(/);
  }
  assert.match(api, /requireCaller\(/);
  assert.match(api, /"teacherUid", "==", uid/);
  assert.match(api, /"coTeacherUids", "array-contains", uid/);
  assert.match(api, /payment\?\.userId !== uid/);
  assert.match(api, /payment.status !== "succeeded"/);
  assert.match(api, /collection\("giftPlacements"\).doc\(uid\)/);
  assert.match(api, /tx.create\(placementRef, assignment\)/);
  assert.match(read("app/api/admin/gifts/route.ts"), /collection\('giftPlacements'\)/);
  assert.match(read("app/api/account/delete/route.ts"), /collection\("giftPlacements"\).doc\(uid\).delete\(\)/);
  assert.match(ui, /isNativeApp\(\)/);
  assert.match(read("app/settings/page.tsx"), /GiftPlacement position="settings"/);
  assert.match(read("components/exam/ExamDashboard.tsx"), /GiftPlacement position="welcome"/);
  assert.match(read("components/v2/DashboardV2.tsx"), /exam\.premium && <GiftPlacement position="welcome"/);
});
