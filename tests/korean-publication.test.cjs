require("tsx/cjs");
require("tsx/esm/api").register();
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { getExamById } = require("../lib/exams.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { isHeld } = require("../lib/indexHold.ts");
const { pageLanguage } = require("../lib/pageLanguage.ts");

function elements(node) {
  if (!React.isValidElement(node)) return [];
  return [node, ...React.Children.toArray(node.props.children).flatMap(elements)];
}

for (const examId of ["caab", "camb", "aunsw", "nzheavy", "aumotonsw", "nzroad", "esthetician-ar", "nailtech-ar", "cosmetology-ar", "esthetician-nv", "nailtech-nv", "cosmetology-nv", "esthetician-pa", "cosmetology-pa", "nailtech-pa", "esthetician-va", "nailtech-va", "barber-va", "cosmetology-va", "esthetician-mi", "nailtech-mi", "barber-mi", "cosmetology-mi", "barber-tx", "esthetician-tx", "nailtech-tx", "cosmetology-tx", "esthetician-ca", "nailtech-ca", "barber-ca", "cosmetology-ca", "awsscs", "cisa", "awsdea", "awssoa", "pl300", "sc300", "az305", "dp700", "ai200"]) {
  test(examId + " Korean landing sends guests to Korean practice and exposes only free samples", async t => {
    const exam = getExamById(examId);
    const path = exam.translations.ko.landingPath;
    const routes = getExamRoutes(examId, "ko");
    const plan = routes.planTrainingSet(exam.idBase + 1, []);
    assert.ok(plan.label.includes(exam.translations.ko.trainingSets[plan.setNumber].name));
    assert.match(plan.label, /복습하기/);
    assert.equal(pageLanguage(path, "en"), "ko");
    assert.ok(isHeld(path));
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
    const route = require("../app" + path + "/page.tsx");
    {
      const { examTestQuestions } = require("../lib/examTestGenerator.ts");
      const ids = rows => rows.map(row => row.questionId);
      if (exam.jurisdiction) {
        const { stateDashboardHref } = require("../lib/stateForward.ts");
        assert.equal(stateDashboardHref(exam, "ko"), exam.slug + "/dashboard?lang=ko");
      }
      for (const id of routes.testIds) {
        const n = routes.displayTestNumber(id);
        if (exam.jurisdiction) assert.match(routes.stateTestLabel(id), /모의고사/);
        assert.deepEqual(ids(examTestQuestions(exam, n, "ko")), ids(examTestQuestions(exam, n, "en")));
      }
    }
    assert.equal(route.metadata.robots.index, false);
    const page = await route.default();
    const tree = await page.type(page.props);
    const props = type => elements(tree).find(node => node.type === type).props;
    const hero = ExamLandingHero(props(ExamLandingHero)).props;
    const cta = props(ExamLandingCTA);
    assert.equal(cta.lang, "ko");
    assert.equal(hero.lang, "ko");
    assert.equal(cta.dashboardHref, exam.slug + "/dashboard?lang=ko");
    assert.equal(hero.dashboardHref, cta.dashboardHref);
    const first = hero.tryQuestion;
    assert.equal(first.examId, examId);
    assert.ok(first.practiceHref.startsWith(exam.slug + "/practice/"));
    assert.equal(new URL(first.practiceHref, "https://example.test").searchParams.get("lang"), "ko");
    assert.match(first.stem, /[가-힣]/);
    const guest = v1BankForAccess(exam, false);
    const paid = v1BankForAccess(exam, true);
    for (const [i, original] of paid.questions.entries()) {
      const shown = paid.translations.ko[i];
      assert.equal(shown.questionId, original.questionId);
      assert.equal(shown.correctAnswer, original.correctAnswer);
      assert.equal(shown.correctIndex, original.correctIndex);
      assert.equal(shown.sourceQuestionId, original.sourceQuestionId);
      assert.deepEqual(guest.translations.ko[i], guest.questions[i].question ? shown : guest.questions[i]);
    }
    const rows = new Map(guest.translations.ko.filter(q => q.question).map(q => [q.questionId, q]));
    const row = rows.get(first.questionId);
    assert.equal(first.stem, row?.question);
    assert.equal(first.explanation, row.explanation);
    assert.equal(first.options[first.correctIndex], row["option" + row.correctAnswer]);
    const section = ExamSampleQuestions(props(ExamSampleQuestions));
    const children = React.Children.toArray(section.props.children);
    const quiz = JSON.parse(children.find(e => e.type === "script").props.dangerouslySetInnerHTML.__html);
    const list = children.find(e => e.type === "ol").props.children;
    assert.match(quiz.inLanguage, /^ko(-KR)?$/);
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
