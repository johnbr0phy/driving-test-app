require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { premiumEventProps, shouldTrackPremium, PREMIUM_EVENT, PREMIUM_EVENT_ENDPOINT, pointAtSiteEndpoint } = require("../lib/server/premiumEvent.ts");
const { ADMIN_EMAILS } = require("../lib/admin.ts");

test("the premium event holds only the exam id and its short name", () => {
  assert.equal(PREMIUM_EVENT, "premium");
  assert.deepEqual(premiumEventProps("dmv"), { exam: "dmv", name: "DMV" });
  const props = premiumEventProps("sat");
  assert.deepEqual(Object.keys(props).sort(), ["exam", "name"]);
  assert.equal(props.exam, "sat");
  assert.ok(props.name.length > 0);
});

test("a missing or odd exam id is sent as unknown", () => {
  for (const bad of [null, undefined, "", "a b", "<x>", "x".repeat(200)]) {
    assert.deepEqual(premiumEventProps(bad), { exam: "unknown", name: "Unknown" });
  }
});

test("test mode and internal accounts send no event", () => {
  assert.equal(shouldTrackPremium(true, "buyer@example.com"), true);
  assert.equal(shouldTrackPremium(undefined, null), true);
  assert.equal(shouldTrackPremium(false, "buyer@example.com"), false);
  assert.equal(shouldTrackPremium(true, ADMIN_EMAILS[0]), false);
  assert.equal(shouldTrackPremium(true, "someone@johnbrophy.net"), false);
});

test("the webhook sends the event only on the delivery that writes the payment row", () => {
  const src = fs.readFileSync(path.join(__dirname, "../app/api/stripe/webhook/route.ts"), "utf8");
  assert.match(src, /if \(\(await tx\.get\(paymentRef\)\)\.exists\) return false;/);
  assert.match(src, /if \(ledgerWrote\) \{[\s\S]*?trackPremiumPurchase\(checkoutExam/);
});

test("in production the event goes to the public domain, not the guarded deployment address", () => {
  assert.match(PREMIUM_EVENT_ENDPOINT, /^https:\/\/www\.tigertest\.io\/_vercel\/insights\/event$/);
  const prod = { VERCEL_ENV: "production", VERCEL_URL: "driving-test-x.vercel.app" };
  pointAtSiteEndpoint(prod);
  assert.equal(prod.VERCEL_WEB_ANALYTICS_ENDPOINT, PREMIUM_EVENT_ENDPOINT);
  const set = { VERCEL_ENV: "production", VERCEL_WEB_ANALYTICS_ENDPOINT: "https://example.test/e" };
  pointAtSiteEndpoint(set);
  assert.equal(set.VERCEL_WEB_ANALYTICS_ENDPOINT, "https://example.test/e");
  const preview = { VERCEL_ENV: "preview" };
  pointAtSiteEndpoint(preview);
  assert.equal(preview.VERCEL_WEB_ANALYTICS_ENDPOINT, undefined);
});
