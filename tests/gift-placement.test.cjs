const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
require("tsx/cjs");
const { giftPlacementEligible, giftCareerExam } = require("../lib/giftPlacement.ts");
const { giftSourceFromParams } = require("../lib/giftSource.ts");
const { summarizeGifts } = require("../lib/giftAdmin.ts");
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

// Exercise the real route, substituting only Firebase. No test groups or writes.
const { NextRequest } = require("next/server");
const Module = require("node:module");
const originalLoad = Module._load;
let db, POST;
try {
  Module._load = function(request, parent, main) {
    if (request === "@/lib/firebase-admin") return {
      getAdminDb: () => db,
      getAdminAuth: () => ({ verifyIdToken: async () => ({ uid: "buyer" }) }),
    };
    return originalLoad.call(this, request, parent, main);
  };
  ({ POST } = require("../app/api/gift/placement/route.ts"));
} finally {
  Module._load = originalLoad;
}

async function placement({ position = "welcome", examId = "realestate", teacher, subscribed = true, payment = {}, headers = {} } = {}) {
  const docs = {
    "users/buyer": { ...buyer, subscription: { isPremium: subscribed, stripePaymentId: "pi_1" } },
    "payments/pi_1": payment && { userId: "buyer", status: "succeeded", exam: "realestate", createdAt: new Date().toISOString(), ...payment },
  };
  db = { collection: name => ({
    doc: id => ({ get: async () => ({ data: () => docs[name + "/" + id] }) }),
    where: field => ({ limit: () => ({ select: () => ({ get: async () => ({ empty: field !== teacher }) }) }) }),
  }) };
  const response = await POST(new NextRequest("https://www.tigertest.io/api/gift/placement", {
    method: "POST",
    headers: { authorization: "Bearer token", "user-agent": "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148", "x-vercel-ip-country": "US", cookie: "tt-cc=US", ...headers },
    body: JSON.stringify({ position, examId }),
  }));
  assert.equal(response.status, 200);
  return response.json();
}

test("every eligible thank-you gets the same offer, even for a guest who signed in on return", async () => {
  assert.deepEqual(await placement(), { show: true });
  assert.deepEqual(await placement({ payment: { guestCheckout: "new_account" } }), { show: true });
  assert.deepEqual(await placement({ payment: { guestCheckout: "existing_account" } }), { show: true });
});

test("only a webhook still writing the subscription or payment warrants a retry", async () => {
  assert.deepEqual(await placement({ subscribed: false }), { show: false, pending: true });
  assert.deepEqual(await placement({ payment: null }), { show: false, pending: true });
  for (const input of [
    { position: "settings" }, { examId: "cna" }, { payment: { userId: "someoneElse" } },
    { payment: { status: "refunded" } }, { payment: { createdAt: "invalid" } },
    { payment: { createdAt: new Date(Date.now() - 3600_000).toISOString() } },
    { teacher: "teacherUid" }, { teacher: "coTeacherUids" },
    { headers: { "user-agent": "Mozilla/5.0 (iPhone) TigerTestApp/1" } }, { headers: { cookie: "tt-cc=US; tt-consent=denied" } },
  ]) assert.deepEqual(await placement(input), { show: false }, JSON.stringify(input));
});

test("the thank-you and historical Settings links still have separate sales totals", () => {
  const sources = ["welcome", "settings"];
  const gifts = sources.map(source => ({ id: source, status: "paid", source: giftSourceFromParams(new URLSearchParams({ from: source })) }));
  const report = summarizeGifts(gifts, [], new Set());
  for (const source of sources) assert.equal(report.bySource.find(row => row.source === source).sold, 1);
  assert.equal("placements" in report, false);
});

test("the gift prompt only appears in the two verified welcome banners", () => {
  const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const ui = read("components/gift/GiftPlacement.tsx");
  assert.match(ui, /href="\/gift\?from=welcome"/);
  assert.match(ui, /checkoutMeasurementAllowed\(/);
  assert.match(ui, /isNativeApp\(\)/);
  assert.doesNotMatch(ui + read("app/api/gift/placement/route.ts"), /NEXT_PUBLIC_GIFT_PLACEMENT_TEST|giftPlacements/);
  assert.doesNotMatch(read("app/settings/page.tsx") + read("components/CheckoutRetry.tsx"), /GiftPlacement|\/gift\?from=/);
  assert.match(read("components/exam/ExamDashboard.tsx"), /purchase\.justPurchased && \([\s\S]*?<GiftPlacement examId=/);
  assert.match(read("components/v2/DashboardV2.tsx"), /if \(!justPurchased\) return null;[\s\S]*?exam\.premium && <GiftPlacement examId=/);
  assert.match(read("app/api/account/delete/route.ts"), /collection\("giftPlacements"\).doc\(uid\).delete\(\)/);
});
