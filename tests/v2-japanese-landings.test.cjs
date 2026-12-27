require("tsx/cjs");
require("tsx/esm/api").register();
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { getExamV2, v2Routes, drillFromParam } = require("../lib/v2/registry.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { drillQuestions, heldOutTests } = require("../lib/v2/training.ts");
const { getCatalogEntry, landingIn } = require("../lib/testCatalog.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { isHeld } = require("../lib/indexHold.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");

const css = require.extensions[".css"];
require.extensions[".css"] = () => {};
global.React = require("react");
after(() => {
  if (css) require.extensions[".css"] = css;
  else delete require.extensions[".css"];
  delete global.React;
});
const { LandingLanguageLink } = require("../components/v2/LandingLanguageLink.tsx");
const { SampleCardsV2 } = require("../components/v2/SampleQuestionsV2.tsx");
const { ExamLandingHeroClient, ExamLandingCTA } = require("../components/exam/ExamLandingHeroClient.tsx");

function elements(tree) {
  if (!React.isValidElement(tree)) return [];
  return [tree, ...React.Children.toArray(tree.props.children).flatMap(elements)];
}

for (const [id, langs] of Object.entries(require("../lib/v2/translationIds.json"))) {
  if (!langs.includes("ja")) continue;
  const slug = require("../lib/v2/japaneseLandings.ts").japaneseV2Path(id)?.split("/").at(-1);
  test(`the Japanese ${slug} landing starts Japanese practice and uses only free questions`, async () => {
    const exam = getExamV2(id);
    const path = landingIn(getCatalogEntry(exam.id), "ja");
    assert.equal(path, `/jp/${slug}`);
    assert.equal(pageLanguage(path, "en"), "ja");
    assert.ok(isHeld(path));
    const japanese = require(`../app${path}/page.tsx`);
    assert.equal(japanese.metadata.robots.index, false);
    assert.equal(japanese.metadata.alternates.canonical, SITE_URL + path);
    const tree = await japanese.default();
    const html = require("react-dom/server").renderToStaticMarkup(tree);
    assert.match(html, /正解/);
    assert.ok(html.includes('href="' + exam.landingPath + '"'));
    const nodes = elements(tree);
    const hero = nodes.find(e => e.type === ExamLandingHeroClient).props;
    const cta = nodes.find(e => e.type === ExamLandingCTA).props;
    assert.equal(hero.dashboardHref, v2Routes(exam).dashboard + "?lang=ja");
    assert.equal(cta.dashboardHref, hero.dashboardHref);
    assert.equal(hero.lang, "ja");
    assert.equal(cta.lang, "ja");
    const bank = await getV2BankForAccess(exam, false, "ja");
    const guest = new Map(bank.questions.filter(q => !q.redacted && !heldOutTests(exam).includes(q.test)).map(q => [q.id, q]));
    const first = hero.tryQuestion;
    assert.equal(first.stem, guest.get(first.questionId).stem);
    const row = guest.get(first.questionId);
    assert.deepEqual(first.options, first.v2.order.map(i => row.options[i]));
    assert.equal(first.options[first.correctIndex], row.options[row.correct[0]]);
    const drill = drillFromParam(exam, first.practiceHref.split("?")[0].split("/").at(-1));
    assert.equal(first.practiceHref, v2Routes(exam).drillQuestions(drill.key) + "&lang=ja");
    assert.ok(!exam.premium?.lockedDrills.includes(drill.key));
    assert.ok(drillQuestions(bank.questions, drill, exam).includes(row));
    const samples = nodes.find(e => e.type === SampleCardsV2).props.sample;
    assert.equal(samples.length, 4);
    const quiz = JSON.parse(nodes.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    assert.equal(quiz.inLanguage, "ja-JP");
    assert.equal(quiz.hasPart.length, samples.length);
    const plain = s => s.replace(/[$*]|__/g, "").replace(/\s+/g, " ").trim();
    for (const [i, item] of samples.entries()) {
      assert.notEqual(item.id, first.questionId);
      assert.deepEqual(item, guest.get(item.id));
      assert.equal(quiz.hasPart[i].text, plain(item.stem));
      assert.equal(quiz.hasPart[i].acceptedAnswer.text, plain(item.options[item.correct[0]]));
      assert.equal(quiz.hasPart[i].comment.text, plain(item.explanation));
    }
    for (const lang of require("../lib/v2/languages.ts").v2Languages(exam).filter(l => l !== "ja")) {
      const links = elements(LandingLanguageLink({ examId: exam.id, lang }));
      assert.ok(links.some(e => e.props.href === path && e.props.hrefLang === "ja"));
    }
  });
}

test("Japanese V2 interface supplies every English UI entry", () => {
  const { EN } = require("../lib/v2/ui/en.ts");
  const { JA } = require("../lib/v2/ui/ja.ts");
  function check(source, target, path) {
    assert.equal(typeof target, typeof source, path);
    if (typeof source === "object" && source !== null) {
      for (const [k, v] of Object.entries(source)) check(v, target[k], path + "." + k);
    } else if (typeof source === "string" && source.trim()) assert.ok(target.trim(), path);
  }
  check(EN, JA, "ja");
});
