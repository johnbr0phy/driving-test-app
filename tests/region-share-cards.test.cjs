require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { REGIONS } = require("../lib/region.ts");
const { getShareCard } = require("../lib/shareCards.ts");

// Each country homepage sets og:image to /og/<code>. Saudi Arabia, Norway,
// Poland and the Netherlands shipped without a card, so their share image
// returned 404 and the weekly SEO audit failed (Nov 2026).
test("every country homepage has a share card", () => {
  const missing = REGIONS.filter((r) => r.code !== "US" && !getShareCard(r.code.toLowerCase())).map((r) => r.code);
  assert.deepEqual(missing, []);
});
