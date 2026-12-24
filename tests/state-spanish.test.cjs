const test = require("node:test");
const assert = require("node:assert/strict");
const { existsSync } = require("node:fs");
const { join } = require("node:path");
require("tsx/cjs");
require("./fixtures/spanish-switch.cjs").showAllSpanish(); // hidden translations keep being checked

const {
  EXAM_VARIANTS, examLandingPath, examPracticeLanguages, examTestTotal,
  getExamById, getExamByPath, localizeExam, stateBankTotal,
} = require("../lib/exams.ts");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { examTestQuestions, getExamTrainingSetQuestions } = require("../lib/examTestGenerator.ts");
const { getExamQuestions, translateAttempt } = require("../lib/examData.ts");
const { shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { stateDashboardHref } = require("../lib/stateForward.ts");
const { stateSpanishTranslation } = require("../lib/stateSpanish.ts");
const { catalogHitName } = require("../components/home/catalogLabels.ts");
const { getCatalogEntry } = require("../lib/testCatalog.ts");
const { stateSpanishLanding } = require("../lib/stateSpanishLanding.ts");
const { stateLandingPath } = require("../lib/stateLandings.ts");
const { v1FreeCounts } = require("../lib/examFreeCounts.ts");
const { pageLanguage, testPageLanguage } = require("../lib/pageLanguage.ts");
const { examLandingAlternates } = require("../lib/examSeo.ts");
const { isHeld } = require("../lib/indexHold.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const formats = require("../lib/stateExamFormats.es.json");
const active = EXAM_VARIANTS.filter(v => v.translations?.es);

test("state copy uses local facts, complete topic labels and live practice counts", () => {
  const paths = new Set();
  assert.equal(new Set(Object.values(formats)).size, Object.keys(formats).length);
  for (const [id, summary] of Object.entries(formats)) {
    const source = getExamById(id);
    assert.ok(source?.variantOf, id);
    const es = stateSpanishTranslation(source);
    const variant = { ...source, translations: { es } };
    const localized = localizeExam(variant, "es");
    assert.equal(localized.name, es.name, id);
    assert.deepEqual(Object.keys(es.categoryLabels), Object.keys(variant.categoryLabels));
    for (const [index, set] of variant.trainingSets.entries()) {
      assert.equal(localized.trainingSets[index].id, set.id);
      assert.notEqual(localized.trainingSets[index].name, set.name);
    }
    for (const [i, paper] of (source.statePapers ?? []).entries()) {
      assert.notEqual(localized.statePapers[i].label, paper.label);
      assert.equal(localized.statePapers[i].minutes, paper.minutes);
    }
    assert.match(es.landingPath, /^\/es\/examen-[a-z-]+\/[a-z-]+$/);
    assert.ok(!paths.has(es.landingPath));
    paths.add(es.landingPath);
    const c = stateSpanishLanding(variant);
    const counts = v1FreeCounts(source);
    assert.equal(c.facts.answer, summary);
    assert.ok(c.facts.source.url.startsWith("https://"), id);
    assert.ok(c.facts.tigertest.includes(String(variant.questionsPerTest)));
    assert.equal(c.topics.items.length, Object.keys(source.blueprint).length);
    assert.match(c.subtitle, /Empieza gratis/);
    assert.ok(c.faqs.at(-1).a.includes(counts.freeQuestions + " preguntas"), id);
    assert.doesNotMatch(JSON.stringify(c), /undefined|null%|NaN/);
    if (source.passIsTarget) assert.match(c.faqs[1].a, /meta de práctica/);
    if (source.jurisdiction.code === "VA") assert.match(c.faqs[0].a, /solo se presentan en inglés/);
  }
});

test("state routes and the picker offer Spanish only with an installed overlay", async t => {
  const css = require.extensions[".css"];
  require.extensions[".css"] = () => {};
  global.React = require("react");
  t.after(() => {
    delete global.React;
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
  });
  const route = require("../app/es/[slug]/[state]/page.tsx");
  const { stateLandingMetadata } = require("../components/exam/StateExamLanding.tsx");
  const { stateOptions } = require("../components/exam/ExamStatePicker.tsx");
  const { ExamLanguageLinks } = require("../components/exam/ExamRelatedTests.tsx");
  const { renderToStaticMarkup } = require("react-dom/server");
  const pages = route.generateStaticParams().map(p => `/es/${p.slug}/${p.state}`);
  assert.equal(pages.length, active.length);
  for (const exam of EXAM_VARIANTS) {
    const installed = existsSync(join(__dirname, "../i18n", exam.id, "es.json"));
    assert.equal(examPracticeLanguages(exam).includes("es"), installed, exam.id);
    const state = stateOptions(exam.variantOf, "es").find(s => s.code === exam.jurisdiction.code);
    assert.equal(state.name.includes("(en inglés)"), !installed, exam.id);
    const hit = { key: exam.id, test: getCatalogEntry(exam.variantOf), title: exam.name };
    assert.equal(catalogHitName(hit, "es"), installed ? exam.translations.es.name : hit.title);
    assert.equal(catalogHitName(hit, "en"), hit.title);
    assert.equal(stateDashboardHref(exam, "es"), exam.slug + "/dashboard" + (installed ? "?lang=es" : ""));
    if (!installed) continue;
    const path = exam.translations.es.landingPath;
    assert.ok(pages.includes(path));
    assert.equal(getExamByPath(path).id, exam.id);
    assert.equal(getExamByPath(stateLandingPath(exam)).id, exam.id);
    assert.equal(getExamByPath(exam.slug + "/dashboard").id, exam.variantOf);
    assert.equal(pageLanguage(path, "en"), "es");
    assert.equal(testPageLanguage(exam.slug + "/test/1", "en", { [exam.id]: "es" }, null), "es");
    assert.equal(examLandingPath(exam), stateLandingPath(exam));
    const [, , slug, stateSlug] = path.split("/");
    const metadata = await route.generateMetadata({ params: Promise.resolve({ slug, state: stateSlug }) });
    const alternates = examLandingAlternates(exam.id);
    assert.equal(metadata.alternates.canonical, SITE_URL + path);
    assert.equal(alternates.en, SITE_URL + stateLandingPath(exam));
    assert.equal(alternates["x-default"], alternates.en);
    assert.deepEqual(stateLandingMetadata(exam).alternates.languages, alternates);
    const links = lang => renderToStaticMarkup(ExamLanguageLinks({ examId: exam.id, lang }));
    assert.ok(links("en").includes(`href="${path}"`), exam.id);
    assert.ok(links("es").includes(`href="${stateLandingPath(exam)}"`), exam.id);
    if (isHeld(path)) {
      assert.equal(metadata.robots.index, false);
      assert.equal(metadata.alternates.languages, undefined);
      assert.equal(alternates.es, undefined);
    } else {
      assert.equal(alternates.es, SITE_URL + path);
      assert.deepEqual(metadata.alternates.languages, alternates);
    }
  }
  await assert.rejects(route.generateMetadata({ params: Promise.resolve({ slug: "examen-cna", state: "invalid" }) }), /404/);
});

const ids = list => list.map(q => q.questionId);

for (const exam of active) {
  test(`${exam.id} keeps the same free rows, keys, forms and training groups in Spanish`, () => {
    require(`../lib/banks/states/${exam.id}.ts`);
    const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
    const paid = v1BankForAccess(exam, true);
    const free = v1BankForAccess(exam, false);
    const spanish = getExamQuestions(exam.id, "es");
    assert.equal(spanish.length, stateBankTotal(exam));
    assert.deepEqual(ids(spanish), ids(paid.questions));
    for (const [i, row] of spanish.entries()) {
      assert.equal(row.sourceQuestionId, paid.questions[i].sourceQuestionId);
      assert.equal(row.correctAnswer, paid.questions[i].correctAnswer);
      assert.equal(row.correctIndex, paid.questions[i].correctIndex);
      assert.deepEqual(free.translations.es[i], free.questions[i].question ? row : free.questions[i]);
    }
    const saved = paid.questions.map(shuffleQuestionOptions);
    const shown = translateAttempt(exam.id, saved, "es");
    assert.deepEqual(shown.map(q => q.question), spanish.map(q => q.question));
    assert.deepEqual(translateAttempt(exam.id, shown, "en"), saved);
    const routes = getExamRoutes(exam.id, "es");
    for (let n = 1; n <= examTestTotal(exam); n++) {
      assert.deepEqual(ids(examTestQuestions(exam, n, "es")), ids(examTestQuestions(exam, n)));
      if (exam.statePracticeCount) assert.doesNotMatch(routes.stateTestLabel(exam.idBase + n), /Practice test|Full-length|Combined practice/);
    }
    for (const set of exam.trainingSets) {
      assert.deepEqual(ids(getExamTrainingSetQuestions(exam, set.setNumber, undefined, "es")), ids(getExamTrainingSetQuestions(exam, set.setNumber)));
    }
    const first = pickLandingTryQuestion(routes.dashboard, "es", { examId: exam.id, mention: exam.jurisdiction.name });
    assert.equal(first?.examId, exam.id);
    assert.equal(first.stem, free.translations.es.find(q => q.questionId === first.questionId).question);
    assert.ok(first.practiceHref.startsWith(exam.slug + "/"));
  });
}
