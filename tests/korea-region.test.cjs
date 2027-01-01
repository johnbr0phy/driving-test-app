require("tsx/cjs");
require.extensions[".css"] = (module) => { module.exports = {}; };
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { config, middleware } = require("../middleware.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const { regionFromCountry, regionInfo, regionHomePath } = require("../lib/region.ts");
const { urlLanguage } = require("../lib/urlLanguage.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { countryNameIn } = require("../components/home/homeCopy.ts");
const { FLAGS } = require("../components/CountryPills.tsx");
const { metadata } = require("../app/kr/page.tsx");
const { premiumPriceFor } = require("../lib/pricing.ts");

test("South Korea has its own country route and keeps the Korean test language", () => {
  assert.equal(regionFromCountry("kr"), "KR");
  assert.equal(regionHomePath("KR"), "/kr");
  assert.equal(regionInfo("KR").locale, "ko-KR");
  assert.ok(config.matcher.includes("/kr"));
  const visit = (path, cookie = "") => middleware(new NextRequest(SITE_URL + path, {
    headers: { "x-vercel-ip-country": "KR", cookie },
  }));
  assert.equal(visit("/?q=aws").headers.get("location"), SITE_URL + "/kr?q=aws");
  assert.equal(visit("/kr", "tt-lang=en").headers.get("x-middleware-rewrite"), SITE_URL + "/home-lang/KR/en");
  assert.equal(metadata.alternates.canonical, SITE_URL + "/kr");
  assert.equal(metadata.alternates.languages["ko-KR"], SITE_URL + "/kr");
  assert.equal(urlLanguage("/ko/moui-gosa/az-900"), "ko");
  assert.equal(pageLanguage("/kr", "en", false), "ko");
  assert.equal(pageLanguage("/kr", "en", true), "en");
  assert.equal(pageLanguage("/ko/moui-gosa/az-900", "en"), "ko");
  assert.equal(FLAGS.KR, "🇰🇷");
  assert.equal(countryNameIn("KR", "ko"), "대한민국");
  assert.equal(premiumPriceFor("KR").currency, "krw");
});
