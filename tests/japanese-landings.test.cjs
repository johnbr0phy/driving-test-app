require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXAMS } = require("../lib/exams.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");
const { isHeld } = require("../lib/indexHold.ts");

function elements(node) {
  return React.isValidElement(node)
    ? [node, ...React.Children.toArray(node.props.children).flatMap(elements)] : [];
}

test("Japanese translations start in Japanese and show only guest questions", async t => {
  const css = require.extensions[".css"];
  require.extensions[".css"] = () => {};
  global.React = require("react");
  t.after(() => {
    delete global.React;
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
  });
  const { ExamLandingHero, ExamLandingCTA } = require("../components/exam/ExamLandingHero.tsx");
  const { ExamSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
  for (const exam of EXAMS.filter(e => e.translations?.ja)) {
    const path = exam.translations.ja.landingPath;
    await t.test(path, async () => {
      const route = require("../app" + path + "/page.tsx");
      assert.equal(pageLanguage(path, "en"), "ja");
      assert.equal(route.metadata.robots?.index === false, isHeld(path));
      const page = await route.default();
      assert.equal(page.props.examId, exam.id);
      const tree = await page.type(page.props);
      const props = type => elements(tree).find(node => node.type === type).props;
      const hero = ExamLandingHero(props(ExamLandingHero)).props;
      const cta = props(ExamLandingCTA);
      assert.equal(cta.lang, "ja");
      assert.equal(hero.lang, "ja");
      assert.equal(cta.dashboardHref, exam.slug + "/dashboard?lang=ja");
      assert.equal(hero.dashboardHref, cta.dashboardHref);
      const first = hero.tryQuestion;
      assert.equal(first.examId, exam.id);
      assert.ok(first.practiceHref.startsWith(exam.slug + "/practice/"));
      const rows = new Map(v1BankForAccess(exam, false).translations.ja.filter(q => q.question).map(q => [q.questionId, q]));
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
