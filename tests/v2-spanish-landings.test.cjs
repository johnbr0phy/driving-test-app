require("tsx/cjs");
require("tsx/esm/api").register();
require("./fixtures/spanish-switch.cjs").showAllSpanish(); // hidden translations keep being checked
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { renderToStaticMarkup } = require("react-dom/server");
const { EXAMS_V2, getExamV2, v2Routes, drillFromParam } = require("../lib/v2/registry.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { getBank } = require("../lib/v2/bank.ts");
const { drillQuestions, heldOutTests } = require("../lib/v2/training.ts");
const { getCatalogEntry, landingIn } = require("../lib/testCatalog.ts");
const { getShareCard } = require("../lib/shareCards.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { isChildPath } = require("../lib/privacyRegion.ts");
const { isHeld, HELD_FROM_INDEX } = require("../lib/indexHold.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const { SPANISH_LANDING_CONTENT } = require("../lib/v2/spanishLandingContent.ts");
const { spanishV2Path, spanishV2Exam, v2LandingAlternates } = require("../lib/v2/spanishLandings.ts");
const ids = require("../lib/v2/spanishIds.json");

const css = require.extensions[".css"];
require.extensions[".css"] = () => {};
global.React = require("react");
after(() => {
  if (css) require.extensions[".css"] = css;
  else delete require.extensions[".css"];
  delete global.React;
});
const page = require("../app/es/practica/[slug]/page.tsx");
const { LandingLanguageLink } = require("../components/v2/LandingLanguageLink.tsx");
const { SampleCardsV2 } = require("../components/v2/SampleQuestionsV2.tsx");
const { ExamLandingHeroClient, ExamLandingCTA } = require("../components/exam/ExamLandingHeroClient.tsx");
const { ExamLandingHero } = require("../components/exam/ExamLandingHero.tsx");

function elements(tree) {
  if (!React.isValidElement(tree)) return [];
  return [tree, ...React.Children.toArray(tree.props.children).flatMap(elements)];
}

test("the Spanish route publishes only registered exams and preserves MAP Growth privacy", async () => {
  assert.ok(ids.length);
  const params = page.generateStaticParams();
  assert.equal(params.length, ids.length);
  assert.deepEqual(params.map(({ slug }) => spanishV2Exam("/es/practica/" + slug)?.id).sort(), [...ids].sort());
  assert.equal(page.dynamicParams, false);
  assert.equal(isChildPath("/es/practica/map-growth"), true);
  for (const exam of EXAMS_V2.filter(e => !ids.includes(e.id))) {
    assert.equal(spanishV2Path(exam), undefined);
    assert.equal(v2LandingAlternates(exam), undefined);
    assert.equal(landingIn(getCatalogEntry(exam.id), "es"), exam.landingPath);
  }
  await assert.rejects(page.default({ params: Promise.resolve({ slug: "not-an-exam" }) }), /404/);
});

test("Spanish and English pages share reciprocal links, catalog entries and language metadata", async () => {
  for (const id of ids) {
    const exam = getExamV2(id);
    const catalog = getCatalogEntry(id);
    const path = spanishV2Path(exam);
    const url = SITE_URL + path;
    assert.equal(landingIn(catalog, "es"), path, id);
    assert.equal(landingIn(catalog, "en"), exam.landingPath);
    assert.deepEqual(catalog.languages, ["en", "es", ...(require("../lib/v2/translationIds.json")[id] ?? [])]);
    assert.equal(pageLanguage(path, "en"), "es");
    assert.equal(pageLanguage(exam.landingPath, "es"), "en");
    const copy = SPANISH_LANDING_CONTENT[id];
    assert.equal(getShareCard(id, "es").description, copy.intro);
    const es = await page.generateMetadata({ params: Promise.resolve({ slug: path.split("/").at(-1) }) });
    const en = require("../app" + exam.landingPath + "/page.tsx");
    assert.equal(es.alternates.canonical, url);
    assert.equal(es.openGraph.url, url);
    assert.match(es.twitter.images[0], /lang=es/);
    assert.ok(es.title.includes(copy.name));
    assert.ok(es.description.includes(copy.intro));
    assert.equal(es.robots?.index === false, isHeld(path));
    const enUrl = SITE_URL + exam.landingPath;
    assert.equal(en.metadata.alternates.canonical, enUrl);
    const alternates = isHeld(path) || isHeld(enUrl) ? undefined : { en: enUrl, es: url, "x-default": enUrl };
    assert.deepEqual(en.metadata.alternates.languages, alternates);
    assert.deepEqual(es.alternates.languages, alternates);
    const nodes = elements(en.default());
    const link = nodes.find(e => e.type === LandingLanguageLink);
    assert.ok(elements(LandingLanguageLink(link.props)).some(e => e.props.href === path && e.props.hrefLang === "es"));
    const hero = nodes.find(e => e.type === ExamLandingHero);
    assert.equal(hero.props.dashboardHref, v2Routes(exam).dashboard + "?lang=en");
    assert.match(ExamLandingHero(hero.props).props.tryQuestion.practiceHref, /&lang=en$/);
  }
});

test("holding a Spanish page suppresses alternate URLs on both sides", async () => {
  const exam = getExamV2(ids[0]);
  const path = spanishV2Path(exam);
  HELD_FROM_INDEX.push(path);
  try {
    const meta = await page.generateMetadata({ params: Promise.resolve({ slug: path.split("/").at(-1) }) });
    assert.equal(meta.robots.index, false);
    assert.equal(meta.alternates.languages, undefined);
    assert.equal(v2LandingAlternates(exam.id), undefined);
  } finally {
    HELD_FROM_INDEX.pop();
  }
});

test("the playable question, printed samples and Quiz schema only use Spanish guest items", async () => {
  for (const id of ids) {
    const exam = getExamV2(id);
    const path = spanishV2Path(exam);
    const element = await page.default({ params: Promise.resolve({ slug: path.split("/").at(-1) }) });
    const tree = await element.type(element.props);
    const nodes = elements(tree);
    const link = nodes.find(e => e.type === LandingLanguageLink);
    assert.ok(elements(LandingLanguageLink(link.props)).some(e => e.props.href === exam.landingPath && e.props.hrefLang === "en"));
    const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
    const cta = nodes.find(e => e.type === ExamLandingCTA).props;
    assert.equal(hero.lang, "es");
    assert.equal(cta.lang, "es");
    assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=es");
    assert.equal(cta.dashboardHref, hero.dashboardHref);

    const first = hero.tryQuestion;
    const bank = await getV2BankForAccess(exam, false, "es");
    const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
    const row = guest.get(first.questionId);
    assert.ok(row, id);
    assert.equal(first.stem, row.stem);
    assert.deepEqual(first.options, first.v2.order.map(i => row.options[i]));
    assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
    const drill = drillFromParam(exam, first.practiceHref.split("?")[0].split("/").at(-1));
    assert.equal(first.practiceHref, v2Routes(exam).drillQuestions(drill.key) + "&lang=es");
    assert.ok(!exam.premium?.lockedDrills.includes(drill.key));
    assert.ok(drillQuestions(bank.questions, drill, exam).includes(row));
    const cards = nodes.find(e => e.type === SampleCardsV2);
    const html = renderToStaticMarkup(tree);
    assert.ok(html.includes('href="' + hero.dashboardHref + '"'));
    assert.ok(html.includes('href="' + exam.landingPath + '"'));
    assert.match(html, /Empezar a practicar/);
    assert.match(html, /¿Cómo es el examen de/);
    assert.match(html, /Respuesta/);
    assert.match(html, /Consulta la guía oficial/);
    assert.equal(html.includes("activa la traducción"), ["netplus", "secplus"].includes(id));
    for (const drill of exam.drills) {
      const href = v2Routes(exam).drillQuestions(drill.key) + "&amp;lang=es";
      const visible = !exam.premium?.lockedDrills.includes(drill.key) && !(id === "mapgrowth" && drill.section === "language");
      assert.equal(html.includes('href="' + href + '"'), visible, id + " " + drill.key);
    }
    assert.ok(cards.props.sample.length > 0);
    const state = JSON.parse(nodes.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    const quiz = state["@graph"].find(s => s["@type"] === "Quiz");
    assert.equal(quiz.inLanguage, "es");
    assert.equal(quiz.hasPart.length, cards.props.sample.length);
    for (const q of cards.props.sample) {
      assert.notEqual(q.id, first.questionId);
      assert.equal(q.stem, guest.get(q.id)?.stem, id);
      assert.equal(q.explanation, guest.get(q.id)?.explanation, id);
      assert.equal(q.stimulusId, undefined, "shared English stimulus must not be fetched");
      if (id === "mapgrowth") assert.notEqual(q.section, "language");
    }
    assert.equal(getBank(id).spanishCopy, undefined);
    assert.ok(!getBank(id).questions.some(q => q.redacted));
  }
});

for (const [id, langs] of Object.entries(require("../lib/v2/translationIds.json"))) {
  if (!langs.includes("ko")) continue;
  test(id + " starts Korean practice and samples only free questions", async () => {
    const exam = getExamV2(id);
    const path = landingIn(getCatalogEntry(exam.id), "ko");
    assert.match(path, /^\/ko\/moui-gosa\//);
    assert.equal(pageLanguage(path, "en"), "ko");
    assert.ok(isHeld(path));
    const korean = require("../app" + path + "/page.tsx");
    assert.equal(korean.metadata.robots.index, false);
    const tree = await korean.default();
    const nodes = elements(tree);
    const html = renderToStaticMarkup(tree);
    assert.ok(html.includes('href="' + exam.landingPath + '"'));
    assert.match(html, /정답/);
    assert.ok(!html.includes('application/ld+json'));
    const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
    const cta = nodes.find(e => e.type === ExamLandingCTA).props;
    assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=ko");
    assert.equal(cta.dashboardHref, hero.dashboardHref);
    assert.equal(hero.lang, "ko");
    assert.equal(cta.lang, "ko");
    const bank = await getV2BankForAccess(exam, false, "ko");
    const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
    const first = hero.tryQuestion;
    assert.match(first.stem, /[가-힣]/);
    const row = guest.get(first.questionId);
    assert.ok(row, id);
    assert.equal(first.stem, row.stem);
    assert.equal(first.explanation, row.explanation);
    assert.deepEqual(first.options, first.v2.order.map(i => row.options[i]));
    assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
    const drill = drillFromParam(exam, first.practiceHref.split("?")[0].split("/").at(-1));
    assert.equal(first.practiceHref, v2Routes(exam).drillQuestions(drill.key) + "&lang=ko");
    assert.ok(!exam.premium?.lockedDrills.includes(drill.key));
    assert.ok(drillQuestions(bank.questions, drill, exam).includes(row));
    assert.ok(html.includes('href="' + hero.dashboardHref + '"'));
    const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
    assert.equal(samples.length, 4);
    for (const item of samples) assert.deepEqual(item, guest.get(item.id));
    for (const lang of require("../lib/v2/languages.ts").v2Languages(exam).filter(l => l !== "ko")) {
      const links = elements(LandingLanguageLink({ examId: exam.id, lang }));
      assert.ok(links.some(e => e.props.href === path && e.props.hrefLang === "ko"));
    }
  });
}

for (const [id, langs] of Object.entries(require("../lib/v2/translationIds.json"))) {
  if (!langs.includes("de")) continue;
  test(id + " starts German practice and samples only free questions", async () => {
    const exam = getExamV2(id);
    const path = landingIn(getCatalogEntry(exam.id), "de");
    assert.match(path, /^\/de\/.+-uebungstest$/);
    assert.equal(pageLanguage(path, "en"), "de");
    assert.ok(isHeld(path));
    const german = require("../app" + path + "/page.tsx");
    assert.equal(german.metadata.robots.index, false);
    const tree = await german.default();
    const nodes = elements(tree);
    const html = renderToStaticMarkup(tree);
    assert.ok(html.includes('href="' + exam.landingPath + '"'));
    assert.match(html, /Beispielfragen mit Erklärungen/);
    assert.ok(!html.includes('application/ld+json'));
    const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
    const cta = nodes.find(e => e.type === ExamLandingCTA).props;
    assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=de");
    assert.equal(cta.dashboardHref, hero.dashboardHref);
    assert.equal(hero.lang, "de");
    assert.equal(cta.lang, "de");
    const bank = await getV2BankForAccess(exam, false, "de");
    const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
    const first = hero.tryQuestion;
    const row = guest.get(first.questionId);
    assert.ok(row, id);
    assert.equal(first.stem, row.stem);
    assert.equal(first.explanation, row.explanation);
    assert.deepEqual(first.options, first.v2.order.map(i => row.options[i]));
    assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
    const drill = drillFromParam(exam, first.practiceHref.split("?")[0].split("/").at(-1));
    assert.equal(first.practiceHref, v2Routes(exam).drillQuestions(drill.key) + "&lang=de");
    assert.ok(!exam.premium?.lockedDrills.includes(drill.key));
    assert.ok(drillQuestions(bank.questions, drill, exam).includes(row));
    assert.ok(html.includes('href="' + hero.dashboardHref + '"'));
    const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
    assert.equal(samples.length, 4);
    for (const item of samples) assert.deepEqual(item, guest.get(item.id));
    for (const lang of require("../lib/v2/languages.ts").v2Languages(exam).filter(l => l !== "de")) {
      const links = elements(LandingLanguageLink({ examId: exam.id, lang }));
      assert.ok(links.some(e => e.props.href === path && e.props.hrefLang === "de"));
    }
  });
}

for (const [id, slug] of Object.entries({ wonderlic: "wonderlic", safe: "safe-agilist", eqao9: "eqao-grade-9-math", capm: "capm", itil: "itil-4-foundation", az900: "az-900", pmiacp: "pmi-acp", az104: "az-104", sc900: "sc-900", ai901: "ai-901", awsaif: "aws-ai-practitioner", snowpro: "snowpro-core" })) {
  test(`the French ${slug} landing starts French practice and uses only free questions`, async () => {
    const exam = getExamV2(id);
    const path = landingIn(getCatalogEntry(exam.id), "fr");
    assert.equal(path, `/fr/examen-blanc/${slug}`);
    assert.equal(pageLanguage(path, "en"), "fr");
    assert.ok(isHeld(path));
    const french = require(`../app${path}/page.tsx`);
    const nodes = elements(await french.default());
    const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
    const cta = nodes.find(e => e.type === ExamLandingCTA).props;
    assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=fr");
    assert.equal(cta.dashboardHref, hero.dashboardHref);
    assert.equal(hero.lang, "fr");
    assert.equal(cta.lang, "fr");
    const bank = await getV2BankForAccess(exam, false, "fr");
    const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
    const first = hero.tryQuestion;
    assert.equal(first.stem, guest.get(first.questionId).stem);
    assert.match(first.practiceHref, /&lang=fr$/);
    const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
    assert.equal(samples.length, 4);
    for (const item of samples) assert.deepEqual(item, guest.get(item.id));
    for (const lang of require("../lib/v2/languages.ts").v2Languages(exam).filter(l => l !== "fr")) {
      const links = elements(LandingLanguageLink({ examId: exam.id, lang }));
      assert.ok(links.some(e => e.props.href === path && e.props.hrefLang === "fr"));
    }
  });
}

for (const [examId, language, expectedPath, landing] of [
  ["az900", "zh", "/zh/moni-kaoshi/az-900", require("../app/zh/moni-kaoshi/az-900/page.tsx")],
  ["awsaif", "zh", "/zh/moni-kaoshi/aws-ai-practitioner", require("../app/zh/moni-kaoshi/aws-ai-practitioner/page.tsx")],
  ["awssap", "zh", "/zh/moni-kaoshi/aws-solutions-architect-professional", require("../app/zh/moni-kaoshi/aws-solutions-architect-professional/page.tsx")],
  ["ai901", "zh", "/zh/moni-kaoshi/ai-901", require("../app/zh/moni-kaoshi/ai-901/page.tsx")],
  ["capm", "zh", "/zh/moni-kaoshi/capm", require("../app/zh/moni-kaoshi/capm/page.tsx")],
  ["pmiacp", "zh", "/zh/moni-kaoshi/pmi-acp", require("../app/zh/moni-kaoshi/pmi-acp/page.tsx")],
  ["pmp", "zh", "/zh/moni-kaoshi/pmp", require("../app/zh/moni-kaoshi/pmp/page.tsx")],
  ["cism", "zh", "/zh/moni-kaoshi/cism", require("../app/zh/moni-kaoshi/cism/page.tsx")],
  ["itil", "zh", "/zh/moni-kaoshi/itil-4-foundation", require("../app/zh/moni-kaoshi/itil-4-foundation/page.tsx")],
  ["prince2", "zh", "/zh/moni-kaoshi/prince2-7-foundation", require("../app/zh/moni-kaoshi/prince2-7-foundation/page.tsx")],
  ["aws", "zh", "/zh/moni-kaoshi/aws-cloud-practitioner", require("../app/zh/moni-kaoshi/aws-cloud-practitioner/page.tsx")],
  ["sc900", "zh", "/zh/moni-kaoshi/sc-900", require("../app/zh/moni-kaoshi/sc-900/page.tsx")],
  ["dp900", "ar", "/ar/dp-900", require("../app/ar/dp-900/page.tsx")],
  ["pl900", "ar", "/ar/pl-900", require("../app/ar/pl-900/page.tsx")],
  ["capm", "ar", "/ar/capm", require("../app/ar/capm/page.tsx")],
  ["pmp", "ar", "/ar/pmp", require("../app/ar/pmp/page.tsx")],
  ["aws", "ar", "/ar/aws-cloud-practitioner", require("../app/ar/aws-cloud-practitioner/page.tsx")],
  ["awsaif", "ar", "/ar/aws-ai-practitioner", require("../app/ar/aws-ai-practitioner/page.tsx")],
  ["pmiacp", "ar", "/ar/pmi-acp", require("../app/ar/pmi-acp/page.tsx")],
  ["ccst", "ar", "/ar/ccst-networking", require("../app/ar/ccst-networking/page.tsx")],
  ["az900", "ar", "/ar/az-900", require("../app/ar/az-900/page.tsx")],
  ["sc900", "ar", "/ar/sc-900", require("../app/ar/sc-900/page.tsx")],
  ["ai901", "ar", "/ar/ai-901", require("../app/ar/ai-901/page.tsx")],
]) test(`the ${examId} ${language} landing starts localized practice and uses only free questions`, async () => {
  const exam = getExamV2(examId);
  const path = landingIn(getCatalogEntry(exam.id), language);
  assert.equal(path, expectedPath);
  assert.equal(pageLanguage(path, "en"), language);
  assert.ok(isHeld(path));
  assert.equal(landing.metadata.robots.index, false);
  const tree = await landing.default();
  if (language === "ar") assert.equal(tree.props.dir, "rtl");
  const nodes = elements(tree);
  const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
  const cta = nodes.find(e => e.type === ExamLandingCTA).props;
  assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=" + language);
  assert.equal(cta.dashboardHref, hero.dashboardHref);
  assert.equal(hero.lang, language);
  assert.equal(cta.lang, language);
  const bank = await getV2BankForAccess(exam, false, language);
  const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
  const first = hero.tryQuestion;
  const row = guest.get(first.questionId);
  assert.equal(first.examId, exam.id);
  assert.equal(first.stem, row.stem);
  assert.deepEqual(first.options, first.v2.order.map(i => row.options[i]));
  assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
  const drill = drillFromParam(exam, first.practiceHref.split("?")[0].split("/").at(-1));
  assert.equal(first.practiceHref, v2Routes(exam).drillQuestions(drill.key) + "&lang=" + language);
  assert.ok(!exam.premium.lockedDrills.includes(drill.key));
  assert.ok(drillQuestions(bank.questions, drill, exam).includes(row));
  const html = renderToStaticMarkup(tree);
  assert.ok(html.includes('href="' + hero.dashboardHref + '"'));
  assert.ok(html.includes('href="' + exam.landingPath + '"'));
  assert.doesNotMatch(html, /"@type":"Quiz"/);
  if (language === "zh") assert.match(html, /例题与解析/);
  const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
  assert.equal(samples.length, 4);
  for (const item of samples) assert.deepEqual(item, guest.get(item.id));
  for (const lang of require("../lib/v2/languages.ts").v2Languages(exam)) {
    if (lang === language) continue;
    const links = elements(LandingLanguageLink({ examId: exam.id, lang }));
    assert.ok(links.some(e => e.props.href === path && e.props.hrefLang === language));
  }
});

test("the AZ-900 picker describes the current exam and keeps its other languages as ordinary links", () => {
  for (const lang of ["zh", "ar", "en"]) {
    const picker = LandingLanguageLink({ examId: "az900", lang });
    assert.equal(picker.type, "details");
    assert.equal(picker.props.open, undefined);
    assert.equal(picker.props.lang, lang);
    assert.equal(picker.props.dir, lang === "ar" ? "rtl" : "ltr");
    const summary = elements(picker).find(e => e.type === "summary");
    const current = elements(summary).find(e => e.type === "strong");
    assert.equal(current.props.children, { zh: "简体中文", ar: "العربية", en: "English" }[lang]);
    const links = elements(picker).filter(e => e.props.hrefLang);
    assert.ok(links.length > 1);
    assert.equal(new Set(links.map(e => e.props.hrefLang)).size, links.length);
    for (const { props } of links) {
      assert.notEqual(props.hrefLang, lang);
      assert.equal(props.lang, props.hrefLang);
      assert.equal(props.prefetch, false);
      assert.ok(props.href.startsWith("/"));
    }
    if (lang !== "zh") assert.ok(links.some(e => e.props.href === "/zh/moni-kaoshi/az-900"));
    if (lang !== "en") assert.ok(links.some(e => e.props.href === getExamV2("az900").landingPath));
  }
});
