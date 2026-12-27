require("tsx/cjs");
require("tsx/esm/api").register();
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { translationTargets } = require("../lib/gscTranslations.ts");
const { getExamById } = require("../lib/exams.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { v2Routes } = require("../lib/v2/registry.ts");
const { SITE_URL, buildSegment } = require("../lib/sitemaps.ts");
const { isHeld } = require("../lib/indexHold.ts");
const { v1FreeCounts } = require("../lib/examFreeCounts.ts");
const { EXAM_FACTS } = require("../lib/examFacts.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");

function elements(node) {
  if (!React.isValidElement(node)) return [];
  return [node, ...React.Children.toArray(node.props.children).flatMap(elements)];
}

// Run against real availability. In particular, do not preload a state bank
// here: the route itself must register the correct variant before rendering.
test("offered Spanish routes render guest questions and link to the matching dashboard", async t => {
  const css = require.extensions[".css"];
  require.extensions[".css"] = () => {};
  global.React = require("react");
  t.after(() => {
    delete global.React;
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
  });
  const { ExamLandingHero, ExamLandingCTA } = require("../components/exam/ExamLandingHero.tsx");
  const { ExamLandingHeroClient } = require("../components/exam/ExamLandingHeroClient.tsx");
  const { ExamSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
  const { SampleCardsV2 } = require("../components/v2/SampleQuestionsV2.tsx");
  const sitemap = new Set((await buildSegment("exams")).map(e => e.url));
  for (const { examId, path } of translationTargets([]).filter(e => e.kind === "spanish")) {
    await t.test(path, async () => {
      const exam = getExamById(examId);
      const [, , slug, state] = path.split("/");
      const route = !exam ? require("../app/es/practica/[slug]/page.tsx")
        : exam.variantOf ? require("../app/es/[slug]/[state]/page.tsx") : require("../app" + path + "/page.tsx");
      const args = { params: Promise.resolve(exam ? { slug, state } : { slug: state }) };
      if (route.generateStaticParams) {
        const params = await args.params;
        assert.ok(route.generateStaticParams().some(p => p.slug === params.slug && p.state === params.state));
      }
      const meta = route.metadata ?? await route.generateMetadata(args);
      const url = SITE_URL + path;
      assert.equal(pageLanguage(path, "en"), "es");
      assert.equal(meta.alternates.canonical, url);
      assert.equal(meta.robots?.index === false, isHeld(path));
      assert.equal(sitemap.has(url), !isHeld(path));
      assert.equal(Object.values(meta.alternates.languages ?? {}).includes(url), !isHeld(path));
      const page = await route.default(args);
      const tree = await page.type(page.props);
      const props = type => elements(tree).find(node => node.type === type).props;
      const hero = exam ? ExamLandingHero(props(ExamLandingHero)).props : props(ExamLandingHeroClient);
      const cta = props(ExamLandingCTA);
      assert.equal(cta.lang, "es");
      assert.equal(hero.lang, "es");
      assert.equal(cta.dashboardHref, hero.dashboardHref);
      const first = hero.tryQuestion;
      assert.equal(first.examId, examId);
      assert.ok(first.explanation && first.stem);
      if (!exam) {
        const original = page.props.original;
        assert.equal(original.id, examId);
        assert.equal(cta.dashboardHref, v2Routes(original).dashboard + "?lang=es");
        const guest = await getV2BankForAccess(original, false, "es");
        const rows = new Map(guest.questions.filter(q => !q.redacted).map(q => [q.id, q]));
        assert.equal(first.stem, rows.get(first.questionId)?.stem);
        assert.equal(first.explanation, rows.get(first.questionId)?.explanation);
        for (const q of props(SampleCardsV2).sample) {
          assert.equal(q.stem, rows.get(q.id)?.stem);
          assert.equal(q.explanation, rows.get(q.id)?.explanation);
        }
        return;
      }
      assert.equal(cta.dashboardHref, exam.slug + "/dashboard");
      assert.ok(first.practiceHref.startsWith(exam.slug + "/practice/"));
      assert.equal(page.props.examId, examId);
      const content = page.props.content;
      assert.ok(content.facts.answer && content.topics.items.length && content.faqs.length);
      assert.ok(content.facts.source?.url || EXAM_FACTS[examId]?.source?.url);
      const access = v1FreeCounts(exam);
      assert.ok(content.faqs.some(f => f.a.includes(access.freeQuestions + " preguntas")));
      const rows = new Map(v1BankForAccess(exam, false).translations.es.filter(q => q.question).map(q => [q.questionId, q]));
      const row = rows.get(first.questionId);
      assert.equal(first.stem, row?.question);
      assert.equal(first.explanation, row.explanation);
      assert.equal(first.options[first.correctIndex], row["option" + row.correctAnswer]);
      const section = ExamSampleQuestions(props(ExamSampleQuestions));
      const children = React.Children.toArray(section.props.children);
      const quiz = JSON.parse(children.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
      const list = children.find(e => e.type === "ol").props.children;
      assert.equal(quiz.hasPart.length, list.length);
      assert.ok(list.length > 0);
      for (const [i, item] of quiz.hasPart.entries()) {
        const q = rows.get(list[i].key);
        assert.ok(q, "non-guest sample " + list[i].key);
        assert.equal(item.text, q.question);
        assert.equal(item.acceptedAnswer.text, q["option" + q.correctAnswer]);
        assert.equal(item.comment.text, q.explanation);
      }
    });
  }
});
