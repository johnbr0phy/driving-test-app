require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { getExamById } = require("../lib/exams.ts");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { isHeld } = require("../lib/indexHold.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");

function find(node, component) {
  if (node?.type === component) return node;
  for (const child of React.Children.toArray(node?.props?.children)) {
    const match = find(child, component);
    if (match) return match;
  }
}

test("German practice pages use the right dashboard and guest questions for the hero, cards and Quiz", t => {
  const css = require.extensions[".css"];
  require.extensions[".css"] = () => {};
  global.React = React;
  t.after(() => {
    if (css) require.extensions[".css"] = css;
    else delete require.extensions[".css"];
    delete global.React;
  });
  const { ExamLandingHero, ExamLandingCTA } = require("../components/exam/ExamLandingHero.tsx");
  const { ExamSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
  for (const id of ["pl300", "md102", "sc300", "dp700", "ai200", "az305", "nlvca", "cams", "cisa", "dktruck", "dkmoto", "dkteori", "cia1", "caab", "camb", "ccsp"]) {
    const exam = getExamById(id);
    const path = exam.translations.de.landingPath;
    const { default: Page, metadata } = require("../app" + path + "/page.tsx");
    assert.equal(metadata.robots?.index === false, isHeld(path), path);
    const page = Page();
    assert.equal(page.props.examId, id);
    assert.equal(page.props.lang, "de");
    const tree = page.type(page.props);
    const hero = find(tree, ExamLandingHero);
    for (const element of [hero, find(tree, ExamLandingCTA)]) {
      assert.equal(element.props.dashboardHref, getExamRoutes(id).dashboard + "?lang=de");
      assert.equal(element.props.lang, "de");
    }
    const guest = v1BankForAccess(exam, false).translations.de.filter(q => q.question);
    const first = ExamLandingHero(hero.props).props.tryQuestion;
    assert.equal(first.examId, id);
    const target = new URL(first.practiceHref, "https://example.test");
    assert.equal(target.searchParams.get("lang"), "de");
    assert.ok(target.pathname.startsWith(exam.slug + "/practice/"));
    assert.equal(first.stem, guest.find(q => q.questionId === first.questionId)?.question);
    const samples = find(tree, ExamSampleQuestions);
    const section = ExamSampleQuestions(samples.props);
    const children = React.Children.toArray(section.props.children);
    const quiz = JSON.parse(children.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    const cards = children.find(e => e.type === "ol").props.children;
    assert.equal(cards.length, Math.min(6, Object.keys(exam.blueprint).length));
    assert.equal(quiz.hasPart.length, cards.length);
    for (const [i, item] of quiz.hasPart.entries()) {
      const q = guest.find(row => row.questionId === cards[i].key);
      assert.ok(q, cards[i].key);
      assert.equal(item.text, q.question);
      assert.equal(item.acceptedAnswer.text, q["option" + q.correctAnswer]);
      assert.equal(item.comment.text, q.explanation);
    }
  }
});

test("Danish car signs use German alt text only for German questions", t => {
  global.React = React;
  t.after(() => { delete global.React; });
  const { renderToStaticMarkup } = require("react-dom/server");
  const { QuestionImage } = require("../components/QuestionImage.tsx");
  const { SIGN_DESCRIPTIONS, getSignIdForQuestion } = require("../lib/signImages.ts");
  const german = require("../lib/danishSigns.de.json");
  const rows = require("../data/denmark-driving-theory-questions.json");
  let count = 0;
  for (const { questionId } of rows) {
    const signId = getSignIdForQuestion(questionId);
    if (!signId) continue;
    count++;
    assert.ok(german[signId]);
    for (const testLanguage of ["de", "en", "da"]) {
      const html = renderToStaticMarkup(React.createElement(QuestionImage, { questionId, testLanguage }));
      const de = testLanguage === "de";
      assert.ok(html.includes('lang="' + (de ? "de" : "en") + '"'));
      assert.ok(html.includes('alt="' + (de ? german[signId] : SIGN_DESCRIPTIONS[signId]) + '"'));
    }
  }
  assert.equal(count, 42);
});
