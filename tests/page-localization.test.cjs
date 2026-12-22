require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { pageLanguage, testPageLanguage, pageEnglishLocale } = require("../lib/pageLanguage.ts");
const { getExamById, examPracticeLanguages } = require("../lib/exams.ts");
const { testOnlyCopy } = require("../i18n/testOnly.ts");
const { createT, isLanguage, LANGUAGES } = require("../i18n/index.ts");

test("national choices never override a state bank or its landing page", () => {
  const picks = { cna: "es", "cna-ca": "es" };
  assert.equal(testPageLanguage("/cna/dashboard", "en", picks, null), "es");
  for (const route of ["dashboard", "practice/1", "test/1", "test/1/results", "stats"]) {
    assert.equal(testPageLanguage("/cna/ca/" + route, "es", picks, null), "en");
  }
  for (const path of ["/cna-practice-test", "/cna-practice-test/california"]) {
    assert.equal(testPageLanguage(path, "es", picks, null), null);
    assert.equal(pageLanguage(path, "es"), "en");
  }
  assert.equal(pageLanguage("/es/examen-cna", "en"), "es");
  assert.equal(testPageLanguage("/es/examen-cna", "en", picks, null), null);
});

test("v2 follows its runner language and DMV checks the selected state", () => {
  assert.equal(testPageLanguage("/sat/dashboard", "es", { sat: "es" }, null), "en");
  assert.equal(testPageLanguage("/sat-practice-test", "es", {}, null), null);
  assert.equal(testPageLanguage("/hogskoleprovet/test/1", "es", {}, null), "sv");
  assert.equal(testPageLanguage("/dmv/dashboard", "es", { dmv: "zh" }, "CA"), "zh");
  assert.equal(testPageLanguage("/dmv/dashboard", "es", { dmv: "zh" }, "TX"), "es");
  assert.equal(pageEnglishLocale("/dmv/dashboard", "UK"), "en-US");
  assert.equal(pageEnglishLocale("/settings", "UK"), "en-GB");
});

test("the document and controls use the active bank without changing the site preference", t => {
  const state = { language: "es", languageChosen: true, region: "US", testLanguages: {} };
  let path;
  global.React = React;
  t.after(() => { delete global.React; });
  function mock(name, exports) {
    const id = require.resolve(name);
    const original = require.cache[id];
    t.after(() => {
      if (original) require.cache[id] = original;
      else delete require.cache[id];
    });
    require.cache[id] = { id, filename: id, loaded: true, exports };
  }
  mock("next/navigation", { useParams: () => ({}), usePathname: () => path, useRouter: () => ({}) });
  const useStore = select => select(state);
  useStore.getState = () => state;
  state.setTestLanguage = (examId, lang) => { state.testLanguages[examId] = lang; };
  mock("../store/useStore", { useStore });
  const { selectLandingLanguage } = require("../hooks/useTestLanguage.ts");
  const { LanguageProvider, useTranslation } = require("../contexts/LanguageContext.tsx");
  const exam = getExamById("nycfood");
  let context;
  function Probe() {
    context = useTranslation();
    return null;
  }
  function render(url) {
    path = url;
    return renderToStaticMarkup(React.createElement(LanguageProvider, { documentRoot: true }, React.createElement(Probe)));
  }
  for (const lang of examPracticeLanguages(exam)) {
    state.testLanguages.nycfood = lang;
    assert.match(render(exam.slug + "/dashboard"), new RegExp('lang="' + (lang === "en" ? "en-US" : lang) + '"'));
    assert.equal(context.testLanguage, lang);
    assert.equal(context.preferredLanguage, "es");
    const signIn = { ru: "Войти", bn: "লগ ইন" }[lang] ?? createT(lang)("common.signIn");
    assert.equal(context.t("common.signIn"), signIn);
    if (lang === "ru" || lang === "bn") {
      assert.equal(context.language, "en");
      assert.equal(context.t("landing.heroTitle"), createT("en")("landing.heroTitle"));
      assert.equal(isLanguage(lang), false);
      assert.ok(!LANGUAGES.some(item => item.code === lang));
    }
    state.testLanguages.nycfood = "en";
    const landing = lang === "en" ? exam.landingPath : "/" + lang + exam.landingPath;
    const expected = { en: "en-US", zh: "zh-Hans" }[lang] ?? lang;
    assert.match(render(landing), new RegExp('lang="' + expected + '"'));
    assert.equal(context.testLanguage, null);
    assert.equal(context.preferredLanguage, "es");
    assert.equal(context.t("common.signIn"), signIn);
  }
  selectLandingLanguage("nycfood", "bn");
  assert.equal(state.testLanguages.nycfood, "bn");
  selectLandingLanguage("nycfood", "de");
  assert.equal(state.testLanguages.nycfood, "bn");
  selectLandingLanguage("nycfood");
  assert.equal(state.testLanguages.nycfood, "en");
  selectLandingLanguage("detheorie", "en");
  assert.equal(state.testLanguages.detheorie, "en");
  selectLandingLanguage("detheorie");
  assert.equal(state.testLanguages.detheorie, "de");
  assert.equal(state.language, "es");
  assert.match(render("/settings"), /lang="es"/);
  assert.equal(context.testLanguage, null);
  assert.equal(context.t("common.signIn"), createT("es")("common.signIn"));
  assert.equal(testOnlyCopy("constructor"), undefined);
});
