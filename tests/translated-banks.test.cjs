const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
require("./fixtures/spanish-switch.cjs").showAllSpanish(); // hidden translations keep being checked
const { EXAMS, EXAM_VARIANTS, examPracticeLanguages } = require("../lib/exams.ts");
const { getExamQuestions, translateAttempt, registerExamBanks } = require("../lib/examData.ts");
const { translatedQuestions } = require("../lib/translatedQuestions.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
const { hasPositionDependentAnswers, shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");

const options = ["optionA", "optionB", "optionC", "optionD"];
const textFields = ["question", ...options, "explanation"];
const textOf = row => Object.fromEntries(textFields.map(k => [k, row[k]]));

for (const exam of [...EXAMS, ...EXAM_VARIANTS.filter(e => e.translations?.zh)]) {
  const [base, ...languages] = examPracticeLanguages(exam);
  if (!languages.length) continue;
  test(`${exam.id} translations preserve access, answer keys and shuffled attempts`, () => {
    require(`../lib/banks/${exam.jurisdiction ? "states/" : ""}${exam.id}.ts`);
    const paid = v1BankForAccess(exam, true);
    const free = v1BankForAccess(exam, false);
    assert.deepEqual(Object.keys(paid.translations), languages);
    assert.deepEqual(Object.keys(free.translations), languages);
    const saved = paid.questions.map(shuffleQuestionOptions);
    for (const lang of languages) {
      const bank = paid.translations[lang];
      assert.equal(bank.length, paid.questions.length);
      assert.equal(free.translations[lang].length, bank.length);
      const displayed = translateAttempt(exam.id, saved, lang);
      for (const [i, row] of bank.entries()) {
        const original = paid.questions[i];
        assert.deepEqual(row, { ...original, ...textOf(row) });
        assert.equal(new Set(options.map(k => row[k].trim())).size, 4, row.questionId);
        assert.equal(hasPositionDependentAnswers(row), hasPositionDependentAnswers(original), row.questionId);
        assert.deepEqual(free.translations[lang][i], free.questions[i].question ? row : free.questions[i]);
        assert.equal(displayed[i].question, row.question);
        assert.equal(displayed[i].explanation, row.explanation);
        assert.equal(displayed[i].correctAnswer, saved[i].correctAnswer);
        for (const [j, key] of options.entries()) {
          assert.equal(displayed[i][key], row["option" + saved[i].optionOrder[j]]);
        }
      }
      assert.deepEqual(translateAttempt(exam.id, displayed, base), saved);
    }
  });
}

test("full rows and ID-keyed text resolve to the same canonical questions", () => {
  require("../lib/banks/cdl.ts");
  const base = getExamQuestions("cdl").slice(0, 2);
  const full = getExamQuestions("cdl", "es").slice(0, 2);
  const [a, b] = full;
  const overlay = Object.fromEntries(full.map(row => [row.questionId, textOf(row)]));
  const resolve = source => translatedQuestions(base, source, "cdl/es");
  assert.deepEqual(resolve([b, a]), full);
  assert.deepEqual(resolve(overlay), full);
  assert.throws(() => resolve([a, a]), /Duplicate/);
  assert.throws(() => resolve([a]), /Missing translation/);
  assert.throws(() => resolve({ ...overlay, extra: overlay[a.questionId] }), /Unknown question/);
  assert.throws(() => resolve([{ ...a, correctIndex: -1 }, b]), /Mismatched correctIndex/);
  assert.throws(() => resolve([{ ...a, category: "other" }, b]), /Mismatched category/);
  const change = fields => resolve({ ...overlay, [a.questionId]: { ...overlay[a.questionId], ...fields } });
  assert.throws(() => change({ correctAnswer: "D" }), /only translated text/);
  for (const field of textFields) assert.throws(() => change({ [field]: "  " }), /Missing/);
});

test("a missing advertised bank cannot fall back to the base in a server response", () => {
  require("../lib/banks/cdl.ts");
  const exam = { ...EXAMS.find(e => e.id === "cdl"), id: "missing-bank" };
  registerExamBanks({ [exam.id]: getExamQuestions("cdl") });
  assert.throws(() => v1BankForAccess(exam, true), /Missing translated bank for missing-bank\/es/);
});
