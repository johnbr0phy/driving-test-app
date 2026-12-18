require("tsx/cjs");
require.extensions[".css"] = (module) => { module.exports = {}; };
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { config, middleware } = require("../middleware.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const { regionFromCountry, regionInfo, regionHomePath } = require("../lib/region.ts");
const { urlLanguage, urlLanguageHeaders } = require("../lib/urlLanguage.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { examLanguage } = require("../lib/exams.ts");
const { examUi } = require("../lib/examUi.ts");
const { answerFirstCopy } = require("../lib/landingAnswerFirstCopy.ts");
const { hasPositionDependentAnswers } = require("../lib/shuffleOptions.ts");
const { countryNameIn, homeCopy } = require("../components/home/homeCopy.ts");
const { FLAGS } = require("../components/CountryPills.tsx");
const { metadata } = require("../app/jp/page.tsx");
const { premiumPriceFor, premiumPriceInCurrency } = require("../lib/pricing.ts");
const { translatedLandingCurrency } = require("../components/exam/TranslatedExamLanding.tsx");

function visit(path, headers = {}) {
  return middleware(new NextRequest(SITE_URL + path, {
    headers: { "x-vercel-ip-country": "JP", ...headers },
  }));
}

test("visitors in Japan keep their search and can override the detected country", () => {
  assert.equal(regionFromCountry("jp"), "JP");
  assert.equal(regionHomePath("JP"), "/jp");
  assert.ok(config.matcher.includes("/jp"));
  const first = visit("/?q=ip");
  assert.equal(first.status, 307);
  assert.equal(first.headers.get("location"), SITE_URL + "/jp?q=ip");
  assert.equal(first.cookies.get("tt-region").value, "JP");
  assert.equal(first.cookies.get("tt-region-src").value, "geo");
  assert.equal(visit("/", { cookie: "tt-region=NO" }).headers.get("location"), SITE_URL + "/no");
  const bot = visit("/", { "user-agent": "Googlebot" });
  assert.equal(bot.headers.get("location"), null);
  assert.equal(bot.cookies.has("tt-region"), false);
});

test("Japan uses Japanese by default and respects a chosen language on the country home", () => {
  assert.equal(regionInfo("JP").locale, "ja-JP");
  assert.equal(metadata.alternates.canonical, SITE_URL + "/jp");
  assert.equal(metadata.alternates.languages["ja-JP"], SITE_URL + "/jp");
  assert.equal(metadata.openGraph.locale, "ja_JP");
  assert.equal(urlLanguage("/jp/it-passport"), "ja");
  const rule = urlLanguageHeaders().find((r) => r.source === "/jp/:path+");
  assert.equal(rule.headers[0].value, "ja");
  assert.equal(pageLanguage("/jp", "en", false), "ja");
  assert.equal(pageLanguage("/jp", "en", true), "en");
  const picked = visit("/jp", { cookie: "tt-lang=en" });
  assert.equal(picked.headers.get("x-middleware-rewrite"), SITE_URL + "/home-lang/JP/en");
  assert.equal(examLanguage({ language: "ja" }, "en"), "ja");
});

test("the Japanese landing quotes yen and explains the shorter practice format", () => {
  assert.equal(FLAGS.JP, "🇯🇵");
  const inName = countryNameIn("JP", "ja");
  assert.equal(inName, "日本");
  const page = homeCopy("ja", "JP");
  const faq = JSON.stringify(page.faqs({ local: 0, others: 1, inName, authority: "情報処理推進機構（IPA）" }));
  for (const term of ["ITパスポート試験", "100問", "50問", "合否判定は行いません", "Premium"]) {
    assert.ok(faq.includes(term), term);
  }
  assert.match(answerFirstCopy("ja").instruction, /登録は不要/);
  assert.equal(examUi("ja").dateLocale, "ja-JP");
  const currency = translatedLandingCurrency("JP");
  assert.equal(currency, "JPY");
  assert.deepEqual(premiumPriceInCurrency(currency), premiumPriceFor("JP"));
});

test("Japanese references to other choices retain their order without matching ordinary IT expressions", () => {
  function hasReference(optionA) {
    return hasPositionDependentAnswers({ optionA, optionB: "記録", optionC: "運用", optionD: "管理" });
  }
  for (const answer of ["AとB", "ＡまたはＢ", "ア及びエ", "上記のすべて", "該当なし"]) {
    assert.ok(hasReference(answer), answer);
  }
  for (const answer of ["AとBの合計額を求める", "AIを利用する", "データベース", "支店Ａと支店Ｂ"]) {
    assert.ok(!hasReference(answer), answer);
  }
});
