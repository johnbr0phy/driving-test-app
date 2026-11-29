require("tsx/cjs");
const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { getSiteTigerAsset, getTigerAsset } = require("../lib/tigerAssets.ts");
const { paywallTheme } = require("../lib/paywallTheme.ts");

test("the active designs can use the originating exam palette, including state-specific exams", () => {
  assert.equal(paywallTheme("rbt").id, "rbt");
  const state = paywallTheme("realestate-ca");
  assert.equal(getTigerAsset(state.id, 1), getTigerAsset("realestate", 1));
  assert.equal(getTigerAsset("site", 1), getSiteTigerAsset(1));
  assert.ok(paywallTheme("ccat").style);
});

test("neither the customer modal nor the design gallery can present the retired contextual offer", () => {
  for (const path of ["app/admin/preview/paywall/page.tsx", "components/PaywallModal.tsx"]) {
    const component = readFileSync(path, "utf8");
    assert.doesNotMatch(component, /ContextualPremiumOffer|Try a free question/);
  }
});
