require("tsx/cjs");
// The landing component imports styles that Next bundles in the browser.
require.extensions[".css"] = (module) => { module.exports = {}; };
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { config, middleware } = require("../middleware.ts");
const { regionFromCountry, regionInfo, regionHomePath } = require("../lib/region.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const { urlLanguage, urlLanguageHeaders } = require("../lib/urlLanguage.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { examUi } = require("../lib/examUi.ts");
const { answerFirstCopy } = require("../lib/landingAnswerFirstCopy.ts");
const { countryNameIn, homeCopy } = require("../components/home/homeCopy.ts");
const { searchCopy } = require("../components/home/searchCopy.ts");
const { FLAGS } = require("../components/CountryPills.tsx");
const { metadata } = require("../app/br/page.tsx");
const { premiumPriceFor, premiumPriceInCurrency } = require("../lib/pricing.ts");
const { translatedLandingCurrency } = require("../components/exam/TranslatedExamLanding.tsx");

function visit(path, headers = {}) {
  return middleware(new NextRequest(SITE_URL + path, {
    headers: { "x-vercel-ip-country": "BR", ...headers },
  }));
}

test("a first visit from Brazil keeps the query, a saved country takes precedence and bots stay on /", () => {
  assert.equal(regionFromCountry("br"), "BR");
  assert.equal(regionHomePath("BR"), "/br");
  assert.ok(config.matcher.includes("/br"));
  const first = visit("/?q=oab");
  assert.equal(first.status, 307);
  assert.equal(first.headers.get("location"), SITE_URL + "/br?q=oab");
  assert.equal(first.cookies.get("tt-region").value, "BR");
  assert.equal(first.cookies.get("tt-region-src").value, "geo");
  assert.equal(visit("/", { cookie: "tt-region=PT" }).headers.get("location"), SITE_URL + "/pt");
  const bot = visit("/", { "user-agent": "Googlebot" });
  assert.equal(bot.headers.get("location"), null);
  assert.equal(bot.cookies.has("tt-region"), false);
});

test("Brazil and Portugal share Portuguese but have distinct page metadata and landing headers", () => {
  assert.equal(regionInfo("BR").locale, "pt-BR");
  assert.equal(regionInfo("PT").locale, "pt-PT");
  assert.equal(metadata.alternates.canonical, SITE_URL + "/br");
  assert.equal(metadata.alternates.languages["pt-BR"], SITE_URL + "/br");
  assert.equal(metadata.alternates.languages["pt-PT"], SITE_URL + "/pt");
  assert.equal(metadata.openGraph.locale, "pt_BR");
  assert.equal(urlLanguage("/br/landing"), "pt-BR");
  assert.equal(urlLanguage("/pt/landing"), "pt");
  const rule = urlLanguageHeaders().find((r) => r.source === "/br/:path+");
  assert.equal(rule.headers[0].value, "pt-BR");
  assert.equal(pageLanguage("/br", "en", false), "pt");
  assert.equal(pageLanguage("/br", "en", true), "en");
  const picked = visit("/br", { cookie: "tt-lang=en" });
  assert.equal(picked.headers.get("x-middleware-rewrite"), SITE_URL + "/home-lang/BR/en");
});

test("the Brazilian Portuguese home and trial use local wording without changing Portugal", () => {
  assert.equal(FLAGS.BR, "🇧🇷");
  assert.equal(countryNameIn("BR", "pt"), "o Brasil");
  const br = homeCopy("pt", "BR");
  const copy = JSON.stringify(br.faqs({ local: 0, others: 1, authority: "a OAB nem com a FGV" }));
  assert.match(copy, /1ª fase/);
  assert.match(copy, /Premium/);
  assert.doesNotMatch(copy, /condução|IMT|registo/);
  assert.equal(homeCopy("pt", "PT"), homeCopy("pt"));
  assert.equal(searchCopy("pt", "pt-PT"), searchCopy("pt"));
  assert.match(searchCopy("pt", "pt-BR").testsTaken(2), /simulados/);
  assert.match(answerFirstCopy("pt-BR").instruction, /cadastro/);
  assert.match(answerFirstCopy("pt").instruction, /registo/);
  assert.equal(examUi("pt", "pt-BR").dateLocale, "pt-BR");
  assert.equal(examUi("pt").dateLocale, "pt-PT");
});

test("the Brazilian landing quotes the existing BRL offer and Portugal retains EUR", () => {
  const currency = translatedLandingCurrency("BR");
  assert.equal(currency, "BRL");
  assert.deepEqual(premiumPriceInCurrency(currency), premiumPriceFor("BR"));
  assert.equal(translatedLandingCurrency("PT"), "EUR");
});

test("Brazilian practice controls preserve every placeholder and leave other dictionaries intact", () => {
  const { createT } = require("../i18n/index.ts");
  const { ptBR } = require("../i18n/ptBR.ts");
  const brazil = createT("pt", "pt-BR");
  const portugal = createT("pt");
  const tokens = (s) => (s.match(/\{\{?\w+\}?\}/g) || []).sort();
  for (const [key, value] of Object.entries(ptBR)) {
    assert.notEqual(portugal(key), key);
    assert.equal(brazil(key), value);
    assert.deepEqual(tokens(value), tokens(portugal(key)), key);
  }
  assert.equal(brazil("testPage.submitTest"), "Finalizar simulado");
  assert.equal(portugal("testPage.submitTest"), "Entregar o teste");
  assert.equal(brazil("common.back"), portugal("common.back"));
  assert.equal(createT("en", "pt-BR")("common.signIn"), createT("en")("common.signIn"));
});

test("Brazilian dashboard variants use the local wording across all progress stages", () => {
  const { heroLine, HERO_VARIANTS } = require("../lib/heroCopy.ts");
  assert.equal(examUi("pt", "pt-BR").heroTitle(0, 9), "Complete as 9 etapas");
  assert.equal(examUi("pt").heroTitle(0, 9), "Concluir os 9 passos");
  for (const done of [0, 1, 4, 7, 8, 9]) {
    for (let variant = 1; variant < HERO_VARIANTS; variant++) {
      const local = heroLine([], done, 9, variant, "pt", "pt-BR");
      assert.notEqual(local, heroLine([], done, 9, variant, "pt", "pt-PT"));
      assert.doesNotMatch(local, /[{}]|deixa-o|à primeira/);
    }
  }
});
