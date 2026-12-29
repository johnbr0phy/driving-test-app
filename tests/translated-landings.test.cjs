require("tsx/cjs");
require("./fixtures/spanish-switch.cjs").showAllSpanish(); // hidden translations keep being checked
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXAMS, examPracticeLanguages, examLandingPath, getExamByPath, localizeExam } = require("../lib/exams.ts");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { getCatalogEntry, landingIn } = require("../lib/testCatalog.ts");
const { examLandingAlternates } = require("../lib/examSeo.ts");
const { buildSegment, SITE_URL } = require("../lib/sitemaps.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { dmvLanguagesFor } = require("../lib/testLanguage.ts");
const { HELD_FROM_INDEX, isHeld } = require("../lib/indexHold.ts");
const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
const { getExamQuestions } = require("../lib/examData.ts");
const { SAMPLE_COPY } = require("../components/exam/ExamSampleQuestions.tsx");
const { EXAM_FACTS } = require("../lib/examFacts.ts");
const { states } = require("../data/states.ts");

function setupLandingRender(t) {
  const css = require.extensions[".css"];
  require.extensions[".css"] = () => {};
  t.after(() => {
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
  });
  global.React = require("react");
  t.after(() => { delete global.React; });
}

// Read the actual page exports, so a route left off disk or wired to another
// exam or language fails even when the registry itself is consistent.
test("each selectable registry translation has a matching, reciprocal landing", async t => {
  setupLandingRender(t);
  const { translatedLandingCurrency } = require("../components/exam/TranslatedExamLanding.tsx");
  assert.equal(translatedLandingCurrency("CA"), "CAD");
  assert.equal(translatedLandingCurrency("AU"), "AUD");
  assert.equal(translatedLandingCurrency("US"), "USD");
  const sitemap = (await buildSegment("exams")).map(entry => entry.url);
  for (const exam of EXAMS.filter(e => e.translations)) {
    const choices = examPracticeLanguages(exam);
    const catalog = getCatalogEntry(exam.id);
    assert.deepEqual(catalog.languages, choices);
    const alternates = examLandingAlternates(exam.id);
    const urls = choices.map(lang => SITE_URL + landingIn(catalog, lang));
    assert.equal(new Set(urls).size, choices.length, exam.id);
    const live = urls.filter(url => !isHeld(url));
    const { ["x-default"]: fallback, ...languages } = alternates;
    assert.ok(live.includes(fallback), exam.id);
    assert.deepEqual(Object.values(languages).sort(), live.sort(), exam.id);
    for (const [i, lang] of choices.entries()) {
      const path = landingIn(catalog, lang);
      const url = urls[i];
      assert.equal(path, i ? exam.translations[lang].landingPath : examLandingPath(exam));
      assert.equal(getExamByPath(path)?.id, exam.id, path);
      assert.equal(pageLanguage(path, "en"), lang, path);
      const { metadata, default: Page } = require("../app" + path + "/page.tsx");
      assert.equal(metadata.alternates.canonical, url, path);
      assert.equal(sitemap.filter(link => link === url).length, isHeld(path) ? 0 : 1, path);
      if (isHeld(path)) {
        assert.equal(metadata.robots?.index, false, path);
        assert.equal(metadata.alternates.languages, undefined, path);
      } else {
        assert.deepEqual(metadata.alternates.languages, alternates, path);
        assert.notEqual(metadata.robots?.index, false, path);
      }
      assert.ok(metadata.title && metadata.description, path);
      assert.equal(getExamRoutes(exam.id, lang).examLabel, localizeExam(exam, lang).examLabel, path);
      if (i) {
        const { props } = Page();
        const content = require("../lib/landings/" + exam.id + "." + lang + ".json");
        assert.equal(props.examId, exam.id, path);
        assert.equal(props.lang, lang, path);
        assert.deepEqual(props.content, content, path);
        assert.equal(metadata.title, content.metaTitle, path);
        assert.equal(metadata.description, content.metaDescription, path);
        assert.ok(content.facts.source?.url || EXAM_FACTS[exam.id]?.source?.url, path);
        assert.ok(props.samples && SAMPLE_COPY[lang], "missing localized examples at " + path);
        const first = pickLandingTryQuestion(catalog.dashboardHref, lang);
        assert.ok(first, "missing practice question at " + path);
        const row = getExamQuestions(exam.id, lang).find(q => q.questionId === first.questionId);
        assert.equal(first.stem, row.question, path);
        assert.equal(first.explanation, row.explanation, path);
        const copy = require("../lib/examTranslations/" + exam.id + "." + lang + ".json");
        assert.deepEqual(copy, exam.translations[lang]);
        assert.deepEqual(Object.keys(copy.categoryLabels).sort(), Object.keys(exam.categoryLabels).sort(), path);
      }
    }
  }
  // An unpublished translation may be usable while it is held out of search.
  const held = "/bn/nyc-food-protection-practice-test";
  HELD_FROM_INDEX.push(held);
  try {
    const { translatedLandingMetadata } = require("../components/exam/TranslatedExamLanding.tsx");
    const content = require("../lib/landings/nycfood.bn.json");
    const metadata = translatedLandingMetadata("nycfood", "bn", content);
    assert.equal(metadata.robots.index, false);
    assert.equal(metadata.alternates.languages, undefined);
    assert.equal(examLandingAlternates("nycfood").bn, undefined);
    assert.equal((await buildSegment("exams")).some(e => e.url === SITE_URL + held), false);
  } finally {
    HELD_FROM_INDEX.pop();
  }
});

test("released translated batches are listed with their release date, one state per trade", async () => {
  const { TRANSLATED_RELEASES } = require("../lib/translatedReleases.ts");
  const entries = new Map((await buildSegment("exams")).map(e => [e.url, e]));
  const paths = TRANSLATED_RELEASES.flatMap(r => r.paths);
  assert.equal(new Set(paths).size, paths.length);
  for (const { date, paths } of TRANSLATED_RELEASES) {
    for (const path of paths) {
      const entry = entries.get(SITE_URL + path);
      assert.ok(entry && !isHeld(path), path);
      assert.ok(entry.lastModified >= date, path);
    }
  }
  const trades = TRANSLATED_RELEASES[0].paths.flatMap(path => {
    const exam = getExamByPath(path);
    return exam.jurisdiction ? [path.split("/")[1] + (exam.variantOf ?? exam.id)] : [];
  });
  assert.equal(new Set(trades).size, trades.length);
});

// An "ar-CA" or "fr-CA" page is for some of Canada, not the default for everyone.
test("x-default leaves the base landing only for the exam country's main language", () => {
  const fallback = id => examLandingAlternates(id)["x-default"].slice(SITE_URL.length);
  assert.equal(fallback("cabc"), "/icbc-practice-test");
  assert.equal(fallback("aunsw"), "/nsw-dkt-practice-test");
  assert.equal(fallback("nlvca"), "/vca-basic-safety-practice-test");
  assert.equal(fallback("cacit"), "/canadian-citizenship-test");
  assert.equal(fallback("sacme1b"), "/ar/saudi-cme-1b-practice-test");
  assert.equal(fallback("dkteori"), "/da/teoriproeve-bil");
});

test("DMV has a localized landing for exactly the languages available in each state", async () => {
  const localized = (await buildSegment("dmv-es-vi-ko")).map(e => e.url);
  const endings = { es: "examen-practica-dmv", vi: "thi-thu-dmv", ko: "dmv-pilgi-siheom", zh: "dmv-bishi-lianxi" };
  for (const state of states) {
    const available = dmvLanguagesFor(state.code);
    for (const [lang, ending] of Object.entries(endings)) {
      const url = SITE_URL + "/" + lang + "/" + state.slug + "-" + ending;
      assert.equal(localized.includes(url), available.includes(lang), url);
    }
  }
});

test("Canadian citizenship and Arabic practice samples and Quiz answers use guest rows", t => {
  setupLandingRender(t);
  const { ExamSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
  const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
  const { TranslatedExamLanding } = require("../components/exam/TranslatedExamLanding.tsx");
  const findSample = node => {
    if (node?.type === ExamSampleQuestions) return node;
    if (!node?.props) return;
    for (const child of React.Children.toArray(node.props.children)) {
      const found = findSample(child);
      if (found) return found;
    }
  };
  for (const [id, lang] of [["cacit", "en"], ["cacit", "fr"], ["cabc", "ar"], ["aunsw", "ar"], ["caab", "ar"], ["auvic", "ar"], ["nyctlc", "ar"], ["nzroad", "en"], ["nzroad", "ar"], ["cam1", "ar"], ["sacme1b", "ar"], ["auhr", "ar"], ["aumotonsw", "ar"], ["nlvca", "ar"], ["camb", "ar"], ["cams", "ar"], ["ai200", "ar"]]) {
    const exam = EXAMS.find(e => e.id === id);
    const path = landingIn(getCatalogEntry(exam.id), lang);
    const page = require("../app" + path + "/page.tsx").default();
    const sample = findSample(lang === "en" ? page : TranslatedExamLanding(page.props));
    assert.ok(sample, path);
    const guest = v1BankForAccess(exam, false);
    const rows = lang === "en" ? guest.questions : guest.translations[lang];
    if (lang === "ar") {
      const opener = pickLandingTryQuestion(exam.slug + "/dashboard", lang);
      const row = rows.find(q => q.questionId === opener.questionId);
      assert.ok(row?.question && row.explanation, opener.questionId);
      assert.ok(opener.practiceHref.startsWith(exam.slug + "/practice/"));
    }
    const visible = rows.filter(q => q.question);
    const section = ExamSampleQuestions(sample.props);
    const children = React.Children.toArray(section.props.children);
    const quiz = JSON.parse(children.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    const list = children.find(e => e.type === "ol").props.children;
    // The picker takes at most one question per category.
    const count = Math.min(6, Object.keys(exam.categoryLabels).length);
    assert.equal(quiz.hasPart.length, count, path);
    assert.equal(list.length, count, path);
    for (const [i, item] of quiz.hasPart.entries()) {
      const q = visible.find(row => row.questionId === list[i].key);
      assert.ok(q, list[i].key);
      assert.equal(item.text, q.question);
      assert.equal(item.acceptedAnswer.text, q["option" + q.correctAnswer]);
      assert.equal(item.comment.text, q.explanation);
    }
  }
});

test("Chinese practice pages start the selected exam and expose only guest questions and Quiz answers", t => {
  setupLandingRender(t);
  const { ExamSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
  const { ExamLandingHero, ExamLandingCTA } = require("../components/exam/ExamLandingHero.tsx");
  const { ExamLandingHeroClient } = require("../components/exam/ExamLandingHeroClient.tsx");
  const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
  const { TranslatedExamLanding } = require("../components/exam/TranslatedExamLanding.tsx");
  function find(node, type) {
    if (node?.type === type) return node.props;
    if (!node?.props) return;
    for (const child of React.Children.toArray(node.props.children)) {
      const props = find(child, type);
      if (props) return props;
    }
  }
  const { EXAM_VARIANTS } = require("../lib/exams.ts");
  const exams = [...EXAMS, ...EXAM_VARIANTS].filter(e => e.translations?.zh?.landingPath.startsWith("/zh/moni-kaoshi/"));
  assert.ok(exams.length);
  for (const exam of exams) {
    const path = exam.jurisdiction ? exam.translations.zh.landingPath : landingIn(getCatalogEntry(exam.id), "zh");
    const page = require("../app" + path + "/page.tsx");
    if (exam.jurisdiction) {
      const { stateDashboardHref } = require("../lib/stateForward.ts");
      assert.equal(stateDashboardHref(exam, "zh"), exam.slug + "/dashboard?lang=zh");
      const routes = getExamRoutes(exam.id, "zh");
      const { examTestQuestions } = require("../lib/examTestGenerator.ts");
      for (const id of routes.testIds) {
        assert.match(routes.stateTestLabel(id), /完整模拟试卷|短卷/);
        const n = routes.displayTestNumber(id);
        const ids = lang => examTestQuestions(exam, n, lang).map(q => q.questionId);
        assert.deepEqual(ids("zh"), ids("en"));
      }
    }
    assert.equal(page.metadata.robots?.index === false, isHeld(path), path);
    const tree = TranslatedExamLanding(page.default().props);
    const hero = find(ExamLandingHero(find(tree, ExamLandingHero)), ExamLandingHeroClient);
    const cta = find(tree, ExamLandingCTA);
    assert.equal(hero.lang, "zh");
    assert.equal(cta.lang, "zh");
    assert.equal(cta.dashboardHref, exam.slug + "/dashboard?lang=zh");
    assert.equal(hero.dashboardHref, cta.dashboardHref);
    const first = hero.tryQuestion;
    assert.equal(first.examId, exam.id);
    assert.ok(first.practiceHref.startsWith(exam.slug + "/practice/"));
    assert.equal(new URL(first.practiceHref, SITE_URL).searchParams.get("lang"), "zh");
    const guest = v1BankForAccess(exam, false).translations.zh;
    const visible = new Map(guest.filter(q => q.question).map(q => [q.questionId, q]));
    const row = visible.get(first.questionId);
    assert.equal(first.stem, row.question);
    assert.equal(first.options[first.correctIndex], row["option" + row.correctAnswer]);
    assert.equal(first.explanation, row.explanation);
    const sample = find(tree, ExamSampleQuestions);
    assert.equal(sample.guestOnly, true);
    const children = React.Children.toArray(ExamSampleQuestions(sample).props.children);
    const quiz = JSON.parse(children.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    const list = children.find(e => e.type === "ol").props.children;
    assert.ok(list.length);
    assert.equal(quiz.hasPart.length, list.length);
    for (const [i, item] of quiz.hasPart.entries()) {
      const q = visible.get(list[i].key);
      assert.ok(q, list[i].key);
      assert.equal(item.text, q.question);
      assert.equal(item.acceptedAnswer.text, q["option" + q.correctAnswer]);
      assert.equal(item.comment.text, q.explanation);
    }
  }
});
