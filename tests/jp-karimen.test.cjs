require("tsx/cjs");
require("tsx/esm/api").register();
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { getExamV2, v2Routes } = require("../lib/v2/registry.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { heldOutTests } = require("../lib/v2/training.ts");
const { getCatalogEntry, landingIn } = require("../lib/testCatalog.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");

const css = require.extensions[".css"];
require.extensions[".css"] = () => {};
global.React = require("react");
after(() => {
  if (css) require.extensions[".css"] = css;
  else delete require.extensions[".css"];
  delete global.React;
});
const { SampleCardsV2 } = require("../components/v2/SampleQuestionsV2.tsx");
const { ExamLandingHeroClient } = require("../components/exam/ExamLandingHeroClient.tsx");

function elements(tree) {
  if (!React.isValidElement(tree)) return [];
  return [tree, ...React.Children.toArray(tree.props.children).flatMap(elements)];
}


test("Japan provisional licence has four official-length forms and a playable guest sample", async () => {
  const exam = getExamV2("jpkarimen");
  const path = landingIn(getCatalogEntry(exam.id), "ja");
  assert.equal(path, "/jp/karimen");
  assert.equal(pageLanguage(path, "en"), "ja");
  const page = require("../app/jp/karimen/page.tsx");
  assert.equal(page.metadata.alternates.canonical, SITE_URL + path);
  const tree = await page.default();
  const html = require("react-dom/server").renderToStaticMarkup(tree);
  assert.match(html, /正解/);
  const nodes = elements(tree);
  const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
  assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=ja");
  const guest = await getV2BankForAccess(exam, false);
  const full = await getV2BankForAccess(exam, true);
  const visible = guest.questions.filter(q => !q.redacted);
  assert.equal(visible.length, 100);
  assert.equal(full.questions.length, 200);
  assert.equal(new Set(full.questions.map(q => q.stem)).size, 200);
  assert.deepEqual(exam.premium.lockedTests, [3, 4]);
  assert.deepEqual(heldOutTests(exam), [3, 4]);
  assert.equal(exam.sections[0].modules[0].timeLimit, 1800);
  assert.equal(exam.passPct, 90);
  for (const {number} of exam.tests) {
    const form = full.questions.filter(q => q.test === number);
    assert.equal(form.length, 50);
    assert.deepEqual(exam.sections[0].domains.map(d => form.filter(q => q.domain === d).length), [12, 4, 33, 1]);
    for (const q of form) assert.deepEqual(q.options, ["○", "×"]);
  }
  const first = hero.tryQuestion;
  const row = visible.find(q => q.id === first.questionId);
  assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
  const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
  assert.equal(samples.length, 4);
  for (const q of samples) assert.ok(visible.some(v => v.id === q.id));
});

test("native country catalogs show local driving and translated international practice in the right country", () => {
  const { TestCatalogStatic } = require("../components/TestCatalogStatic.tsx");
  const links = (region, lang) => elements(TestCatalogStatic({region, lang, localOnly: true}))
    .map(node => node.props.href).filter(Boolean);
  const japan = links("JP", "ja");
  const korea = links("KR", "ko");
  assert.ok(japan.includes("/jp/karimen"));
  assert.ok(japan.includes("/jp/it-passport"));
  assert.ok(japan.includes("/jp/jdla-g"));
  assert.ok(korea.includes("/ko/moui-gosa/az-900"));
  assert.ok(korea.includes("/kr/hanneunggeom-gibon"));
  assert.ok(!japan.includes("/kr/hanneunggeom-gibon"));
  assert.ok(!korea.includes("/jp/karimen"));
});
