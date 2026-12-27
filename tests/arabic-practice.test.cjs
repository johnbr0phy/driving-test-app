const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");

const { getExamById, examPracticeLanguages, localizeExam } = require("../lib/exams.ts");
const { getExamQuestions, translateAttempt } = require("../lib/examData.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { examTestQuestions, getExamTrainingSetQuestions } = require("../lib/examTestGenerator.ts");
const { hasPositionDependentAnswers, shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");
const { testPageLanguage } = require("../lib/pageLanguage.ts");
for (const [id, count, locale] of [
  ["cabc", 200, "ar-CA"],
  ["aunsw", 200, "ar-AU"],
  ["caab", 200, "ar-CA"],
  ["auvic", 200, "ar-AU"],
  ["nyctlc", 200, "ar-US"],
  ["nzroad", 200, "ar-NZ"],
  ["cam1", 200, "ar-CA"],
  ["sacme1b", 200, "ar-SA"],
  ["auhr", 200, "ar-AU"],
  ["aumotonsw", 180, "ar-AU"],
  ["nlvca", 200, "ar-NL"],
  ["camb", 200, "ar-CA"],
  ["cams", 200, "ar-SA"],
  ["ai200", 200, "ar-SA"],
]) {
  require(`../lib/banks/${id}.ts`);
  const exam = getExamById(id);
  const languages = examPracticeLanguages(exam);
  const options = ["optionA", "optionB", "optionC", "optionD"];
  const base = getExamQuestions(exam.id);

  test(`${id} practice choices are scoped to the selected exam`, () => {
    assert.ok(languages.includes("ar"));
    assert.equal(require("../i18n/index.ts").isLanguage("ar"), false);
    assert.equal(require("../lib/examSeo.ts").examLandingLocale(exam.id, "ar"), locale);
    for (const code of languages) {
      assert.equal(testPageLanguage(exam.slug + "/test/1", "en", { [id]: code }, null), code);
      assert.equal(testPageLanguage("/food-handler/dashboard", "en", { [id]: code }, null), "en");
    }
    assert.equal(testPageLanguage(exam.slug + "/dashboard", "es", { [id]: "invalid" }, null), languages.includes("es") ? "es" : "en");
  });

  const lang = "ar";
  test(`${id} ${lang} has all ${count} questions, aligned options, tests and training`, () => {
    const rows = getExamQuestions(exam.id, lang);
    const strings = require(`../i18n/${id}/${lang}.json`);
    assert.equal(Object.keys(strings).length, count);
    assert.equal(rows.length, count);
    const localized = localizeExam(exam, lang);
    assert.notEqual(localized.name, exam.name);
    for (const [i, q] of rows.entries()) {
      const source = base[i];
      const fields = strings[q.questionId];
      assert.deepEqual(Object.keys(fields).sort(), ["question", ...options, "explanation"].sort());
      assert.ok(Object.values(fields).every(v => v.trim().length));
      assert.notEqual(q.question, source.question);
      assert.notEqual(q.explanation, source.explanation);
      assert.equal(new Set(options.map(k => q[k])).size, 4);
      for (const k of ["questionId", "category", "correctIndex", "correctAnswer"]) assert.equal(q[k], source[k]);
      assert.equal(hasPositionDependentAnswers(q), hasPositionDependentAnswers(source), q.questionId);
    }
    for (let i = 1; i <= exam.testCount; i++) {
      const paper = examTestQuestions(localized, i, lang);
      assert.equal(paper.length, exam.questionsPerTest);
      assert.deepEqual(paper.map(q => q.questionId), examTestQuestions(exam, i).map(q => q.questionId));
      assert.ok(paper.every(q => strings[q.questionId].question === q.question));
    }
    for (let i = 1; i <= exam.trainingSets.length; i++) {
      const set = getExamTrainingSetQuestions(localized, i, undefined, lang);
      assert.equal(set.length, exam.trainingSets[i - 1].size);
      assert.ok(set.every(q => strings[q.questionId].question === q.question));
    }
    const attempt = base.map(shuffleQuestionOptions);
    const translated = translateAttempt(exam.id, attempt, lang);
    for (const [i, row] of translated.entries()) {
      assert.equal(row.correctAnswer, attempt[i].correctAnswer);
      assert.equal(row.question, rows[i].question);
      for (const [j, k] of options.entries()) assert.equal(row[k], rows[i]["option" + attempt[i].optionOrder[j]]);
    }
    assert.deepEqual(translateAttempt(exam.id, translated, exam.language ?? "en"), attempt);
  });

  test(`${id} free and paid access expose the same IDs in every language`, () => {
    for (const full of [true, false]) {
      const { questions, translations } = v1BankForAccess(exam, full);
      assert.deepEqual(Object.keys(translations), languages.slice(1));
      assert.equal(questions.every(q => !!q.question), full);
      for (const rows of Object.values(translations)) {
        assert.equal(rows.length, count);
        rows.forEach((row, i) => {
          if (!questions[i].question) assert.deepEqual(row, questions[i]);
          else assert.ok(row.question && row.explanation);
        });
      }
    }
  });
}
