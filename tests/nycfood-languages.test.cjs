const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
require("../lib/banks/nycfood.ts");
const { getExamById, examPracticeLanguages, localizeExam } = require("../lib/exams.ts");
const { getExamQuestions, translateAttempt } = require("../lib/examData.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { examTestQuestions, getExamTrainingSetQuestions } = require("../lib/examTestGenerator.ts");
const { hasPositionDependentAnswers, shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");
const { testPageLanguage } = require("../lib/pageLanguage.ts");
const exam = getExamById("nycfood");
const languages = ["en", "es", "zh", "ru", "bn"];
const options = ["optionA", "optionB", "optionC", "optionD"];
const base = getExamQuestions(exam.id);

test("NYC practice choices are per exam and do not depend on a translated landing", () => {
  assert.deepEqual(examPracticeLanguages(exam), languages);
  for (const code of languages) {
    assert.equal(testPageLanguage(exam.slug + "/test/1", "en", {nycfood: code}, null), code);
    assert.equal(testPageLanguage("/food-handler/dashboard", "en", {nycfood: code}, null), "en");
  }
  assert.equal(testPageLanguage(exam.slug + "/dashboard", "es", {nycfood: "de"}, null), "es");
});

for (const lang of languages.slice(1)) {
  test(`NYC ${lang} has all 200 questions, aligned options, tests and training`, () => {
    const rows = getExamQuestions(exam.id, lang);
    const strings = require(`../i18n/nycfood/${lang}.json`);
    assert.equal(Object.keys(strings).length, 200);
    assert.equal(rows.length, 200);
    const localized = localizeExam(exam, lang);
    assert.notEqual(localized.name, exam.name);
    for (const [i, q] of rows.entries()) {
      const english = base[i];
      const fields = strings[q.questionId];
      assert.deepEqual(Object.keys(fields).sort(), ["question", ...options, "explanation"].sort());
      assert.ok(Object.values(fields).every(v => v.trim().length));
      assert.notEqual(q.question, english.question);
      assert.notEqual(q.explanation, english.explanation);
      assert.equal(new Set(options.map(k => q[k])).size, 4);
      for (const k of ["questionId", "category", "correctIndex", "correctAnswer"]) assert.equal(q[k], english[k]);
      assert.equal(hasPositionDependentAnswers(q), hasPositionDependentAnswers(english), q.questionId);
    }
    for (let i = 1; i <= 4; i++) {
      const paper = examTestQuestions(localized, i, lang);
      assert.equal(paper.length, 50);
      assert.deepEqual(paper.map(q => q.questionId), examTestQuestions(exam, i).map(q => q.questionId));
      const set = getExamTrainingSetQuestions(localized, i, undefined, lang);
      assert.equal(set.length, exam.trainingSets[i - 1].size);
      assert.ok([...paper, ...set].every(q => strings[q.questionId].question === q.question));
    }
    const attempt = base.map(shuffleQuestionOptions);
    const translated = translateAttempt(exam.id, attempt, lang);
    for (const [i, row] of translated.entries()) {
      assert.equal(row.correctAnswer, attempt[i].correctAnswer);
      assert.equal(row.question, rows[i].question);
      for (const [j, k] of options.entries()) assert.equal(row[k], rows[i]["option" + attempt[i].optionOrder[j]]);
    }
    assert.deepEqual(translateAttempt(exam.id, translated, "en"), attempt);
  });
}

test("NYC free and paid access expose the same IDs in every language", () => {
  for (const full of [true, false]) {
    const { questions, translations } = v1BankForAccess(exam, full);
    assert.deepEqual(Object.keys(translations), languages.slice(1));
    assert.equal(questions.every(q => !!q.question), full);
    for (const rows of Object.values(translations)) {
      assert.equal(rows.length, 200);
      rows.forEach((row, i) => {
        if (!questions[i].question) assert.deepEqual(row, questions[i]);
        else assert.ok(row.question && row.explanation);
      });
    }
  }
});
