// Spanish versions switched off for repair: lib/hiddenSpanish.json
// (docs/claude/v1-engine.md, "Hidden Spanish versions").
require("tsx/cjs");
require("tsx/esm/api").register();
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { hidden, hiddenSpanishPaths } = require("./fixtures/spanish-switch.cjs");
const { HIDDEN_SPANISH, isSpanishHidden, withoutHiddenSpanish } = require("../lib/hiddenSpanish.ts");
const { ALL_EXAMS, examBaseLanguage, examLandingPath, examPracticeLanguages, getExamById, savedTextMayDiffer } = require("../lib/exams.ts");
const { getExamQuestions, getTranslatedExamQuestions, translateAttempt } = require("../lib/examData.ts");
const { examLandingAlternates } = require("../lib/examSeo.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");
const { stateDashboardHref } = require("../lib/stateForward.ts");
const { pageLanguage, testPageLanguage } = require("../lib/pageLanguage.ts");
const { getCatalogEntry, landingIn } = require("../lib/testCatalog.ts");
const { catalogName } = require("../components/home/catalogLabels.ts");
const { getShareCard } = require("../lib/shareCards.ts");
const { EXAMS_V2 } = require("../lib/v2/registry.ts");
const { v2Language, v2Languages } = require("../lib/v2/languages.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { v2BankRequest } = require("../lib/fetchQuestionBank.ts");
const { v2LandingAlternates } = require("../lib/v2/spanishLandings.ts");
const { buildSegmentAll, SITEMAP_SEGMENTS } = require("../lib/sitemaps.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const v2Ids = require("../lib/v2/spanishIds.json");
const plan = require("../lib/spanishRelease.json");

const root = join(__dirname, "..");
const css = require.extensions[".css"];
require.extensions[".css"] = () => {};
global.React = require("react");
after(() => {
  if (css) require.extensions[".css"] = css;
  else delete require.extensions[".css"];
  delete global.React;
});

const paths = hiddenSpanishPaths();
const v1 = hidden.filter(id => getExamById(id));
const v2 = hidden.filter(id => !getExamById(id));
const loadBank = exam => require(`../lib/banks/${exam.variantOf ? "states/" : ""}${exam.id}.ts`);

test("the list is sorted and every id is a real exam with an installed Spanish bank and landing", () => {
  assert.deepEqual(hidden, [...new Set(hidden)].sort());
  assert.equal(paths.size, hidden.length);
  for (const [path, { id }] of paths) assert.match(path ?? "", /^\/es\/[a-z0-9/-]+$/, id);
  for (const id of v1) {
    const exam = getExamById(id);
    loadBank(exam);
    const spanish = getTranslatedExamQuestions(id, "es");
    assert.ok(spanish.length && spanish.length === getExamQuestions(id).length, id);
  }
  for (const id of v2) {
    assert.ok(v2Ids.includes(id) && EXAMS_V2.some(e => e.id === id), `${id} is not an exam with Spanish`);
    assert.ok(existsSync(join(root, "data/v2-es", id + ".json")), id);
  }
});

test("a hidden v1 exam or state version is offered, served and labelled in its other languages only", () => {
  for (const id of v1) {
    const exam = getExamById(id);
    const base = examBaseLanguage(exam);
    loadBank(exam);
    assert.equal(exam.translations?.es, undefined, id);
    assert.ok(!examPracticeLanguages(exam).includes("es"), id);
    assert.equal(examLandingAlternates(id).es, undefined, id);
    assert.ok(!Object.values(examLandingAlternates(id)).some(url => url.includes("/es/")), id);
    assert.equal(v1BankForAccess(exam, true).translations.es, undefined, id);
    assert.deepEqual(getExamQuestions(id, "es"), getExamQuestions(id), id);
    assert.notEqual(pageLanguage(examLandingPath(exam), "es"), "es", id);
    assert.ok(!stateDashboardHref(exam, "es").includes("lang=es"), id);
    // A saved pick and a Spanish interface both land in a language the exam still has.
    assert.notEqual(testPageLanguage(exam.slug + "/test/1", "es", { [id]: "es" }, null), "es", id);
    if (!exam.variantOf) {
      const entry = getCatalogEntry(id);
      assert.ok(!entry.languages.includes("es"), id);
      assert.equal(landingIn(entry, "es"), entry.href, id);
      assert.equal(catalogName(entry, "es"), entry.name, id);
    }
    assert.deepEqual(getShareCard(id, "es"), getShareCard(id, base), id);
  }
});

test("hidden Spanish V2 practice falls back to English without hiding other translations", async () => {
  for (const id of v2) {
    const exam = EXAMS_V2.find(e => e.id === id);
    const entry = getCatalogEntry(id);
    const other = require("../lib/v2/translationIds.json")[id] ?? [];
    assert.ok(!other.includes("es"), id);
    assert.deepEqual(v2Languages(exam), ["en", ...other], id);
    for (const lang of other) {
      assert.equal(v2Language(exam, lang), lang, id);
      assert.deepEqual(v2BankRequest(id, lang), { kind: "v2", id, language: lang });
      assert.equal((await getV2BankForAccess(exam, false, lang)).localizedCopy.language, lang, id);
    }
    assert.equal(v2Language(exam, "es"), "en", id);
    assert.equal(testPageLanguage(exam.slug + "/dashboard", "es", { [id]: "es" }, null), "en", id);
    assert.equal(pageLanguage(exam.landingPath, "es"), "en", id);
    assert.deepEqual(v2BankRequest(id, "es"), { kind: "v2", id });
    assert.deepEqual(entry.languages, ["en", ...other], id);
    assert.equal(landingIn(entry, "es"), exam.landingPath, id);
    assert.equal(catalogName(entry, "es"), entry.name, id);
    assert.deepEqual(getShareCard(id, "es"), getShareCard(id, "en"), id);
    assert.equal(v2LandingAlternates(exam), undefined, id);
    const bank = await getV2BankForAccess(exam, true, "es");
    assert.equal(bank.spanishCopy, undefined, id);
    assert.deepEqual(bank.questions, (await getV2BankForAccess(exam, true)).questions, id);
  }
});

test("a Spanish attempt saved before the switch shows in the base language with the same answers", () => {
  for (const id of v1) {
    const exam = getExamById(id);
    loadBank(exam);
    assert.ok(savedTextMayDiffer(exam), id);
    const base = getExamQuestions(id).slice(0, 5).map(shuffleQuestionOptions);
    const spanish = new Map(getTranslatedExamQuestions(id, "es").map(q => [q.questionId, q]));
    const saved = base.map(q => {
      const es = spanish.get(q.questionId);
      const [optionA, optionB, optionC, optionD] = [...(q.optionOrder ?? "ABCD")].map(k => es["option" + k]);
      return { ...q, question: es.question, explanation: es.explanation, optionA, optionB, optionC, optionD };
    });
    assert.deepEqual(translateAttempt(id, saved, examBaseLanguage(exam)), base, id);
  }
});

test("each hidden Spanish URL redirects temporarily to the exam's own, existing landing", async () => {
  const state = require("../app/es/[slug]/[state]/page.tsx");
  const practice = require("../app/es/practica/[slug]/page.tsx");
  const urls = new Set((await buildSegmentAll("exams")).map(e => e.url));
  for (const [path, { id, base }] of paths) {
    const parts = path.split("/").slice(2);
    let render, metadata;
    if (v2.includes(id) || getExamById(id).variantOf) {
      const [route, params] = v2.includes(id) ? [practice, { slug: parts[1] }] : [state, { slug: parts[0], state: parts[1] }];
      // Without its params the page would be a 404 (dynamicParams is false).
      assert.ok(route.generateStaticParams().some(p => JSON.stringify(p) === JSON.stringify(params)), path);
      metadata = await route.generateMetadata({ params: Promise.resolve(params) });
      render = () => route.default({ params: Promise.resolve(params) });
    } else {
      const page = require("../app" + path + "/page.tsx");
      metadata = page.metadata;
      const element = page.default();
      render = async () => element.type(element.props);
    }
    assert.equal(metadata.robots.index, false, path);
    assert.equal(metadata.alternates, undefined, path);
    await assert.rejects(render, error => {
      assert.equal(error.digest?.replace(/;(replace|push);/, ";"), `NEXT_REDIRECT;${base};307;`, path);
      return true;
    });
    assert.ok(!paths.has(base) && (urls.has(SITE_URL + base) || existsSync(join(root, "app" + base, "page.tsx"))), `${path} -> ${base}`);
  }
});

test("no sitemap or llms file lists a hidden Spanish URL", async () => {
  const llms = require("../lib/llmsTxt.ts");
  const files = [];
  for (const segment of SITEMAP_SEGMENTS) files.push(...(await buildSegmentAll(segment)).map(e => e.url));
  const text = [llms.renderLlmsTxt(), llms.renderLlmsFullTxt()];
  assert.ok(files.length > 1000 && text.every(t => t.length > 1000));
  const listed = new Set(files);
  for (const path of paths.keys()) {
    assert.ok(!listed.has(SITE_URL + path), path);
    for (const t of text) assert.ok(!t.includes(SITE_URL + path + ")"), path);
  }
});

test("the landing and facts of a hidden exam do not promise Spanish practice", () => {
  const { EXAM_FACTS } = require("../lib/examFacts.ts");
  const promise = /(tigertest|practice (tests?|questions?)|our questions|\bhere\b)[^.?!]*\b(spanish|spanisch|spansk|spanska)\b|\b(spanish|spanisch|spansk|spanska)\b[^.?!]*(tigertest|practice (tests?|questions?)|our questions|\bhere\b)/i;
  for (const [, { id, base }] of paths) {
    const exam = getExamById(id) ?? EXAMS_V2.find(e => e.id === id);
    const page = join(root, "app" + base, "page.tsx");
    const { landingPath, slug, ...copy } = exam;
    const texts = [JSON.stringify(copy), JSON.stringify(EXAM_FACTS[id] ?? {}), existsSync(page) ? readFileSync(page, "utf8") : ""];
    for (const text of texts) assert.doesNotMatch(text.replace(/@\/lib\/v2\/spanishLandings/g, ""), promise, id);
  }
});

test("removing one id from the list restores that exam's Spanish and nothing else", () => {
  const translated = { id: "x", translations: { es: { landingPath: "/es/x" }, sv: { landingPath: "/sv/x" } } };
  assert.deepEqual(withoutHiddenSpanish(translated, ["x"]).translations, { sv: translated.translations.sv });
  assert.equal(withoutHiddenSpanish(translated, []), translated);
  const only = { id: "y", translations: { es: {} } };
  assert.equal(withoutHiddenSpanish(only, ["y"]).translations, undefined);
  assert.equal(withoutHiddenSpanish(only, ["x"]), only);
  assert.equal(isSpanishHidden("y", ["x"]), false);
  assert.equal(HIDDEN_SPANISH, hidden);
  // The real registries, rebuilt with one v1 id and one v2 id taken off the list.
  const freed = [v1[0], v1.find(id => getExamById(id).variantOf), v2[0]].filter(Boolean);
  const script = `
    require("tsx/cjs");
    const list = require("./lib/hiddenSpanish.json");
    for (const id of ${JSON.stringify(freed)}) list.splice(list.indexOf(id), 1);
    const { ALL_EXAMS } = require("./lib/exams.ts");
    const { EXAMS_V2 } = require("./lib/v2/registry.ts");
    const { hasSpanishV2 } = require("./lib/v2/languages.ts");
    console.log(JSON.stringify([...ALL_EXAMS.filter(e => e.translations?.es), ...EXAMS_V2.filter(e => hasSpanishV2(e.id))].map(e => e.id)));`;
  const restored = JSON.parse(execFileSync(process.execPath, ["-e", script], { cwd: root, encoding: "utf8", maxBuffer: 1e8 }));
  const now = [...ALL_EXAMS.filter(e => e.translations?.es), ...EXAMS_V2.filter(e => v2Languages(e).includes("es"))].map(e => e.id);
  assert.deepEqual(restored.sort(), [...now, ...freed].sort());
});

test("the Spanish release never publishes a hidden page", () => {
  // Published pages stay in the live sitemap, and the first batch is published.
  const upcoming = plan.paused ? plan.batches.slice(0, 1) : plan.batches;
  assert.deepEqual(upcoming.flat().filter(path => paths.has(path)), [],
    "Repair these or move them out of the next batches before unpausing lib/spanishRelease.json");
});
