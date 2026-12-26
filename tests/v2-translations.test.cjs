require("tsx/cjs");
require("tsx/esm/api").register();
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync } = require("node:fs");
const { join } = require("node:path");
const ids = require("../lib/v2/translationIds.json");
const { EXAMS_V2, getExamV2 } = require("../lib/v2/registry.ts");
const { translatedBank } = require("../lib/v2/spanishBank.ts");
const { checkCopy, loadTranslation } = require("../lib/v2/loadTranslation.ts");
const { localizeV2, v2Languages, v2Language } = require("../lib/v2/languages.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { bankInputs } = require("../scripts/translation-review.cjs");
const { v2BankRequest } = require("../lib/fetchQuestionBank.ts");

test("every additional V2 language uses a real UI and the same reviewed and served bank", async () => {
  for (const [id, languages] of Object.entries(ids)) {
    const exam = EXAMS_V2.find(e => e.id === id);
    assert.ok(exam && (exam.language ?? "en") === "en", id);
    assert.ok(Array.isArray(languages) && languages.length);
    assert.equal(new Set(languages).size, languages.length);
    for (const language of languages) {
      assert.match(language, /^[a-z]{2}$/);
      assert.ok(!["en", "es"].includes(language));
      assert.ok(existsSync(join(__dirname, "../lib/v2/ui", language + ".ts")));
      const [, , questions, , , stimuli, copy] = await bankInputs({ engine: "v2", exam: id, language, baseLanguage: "en" });
      const full = await getV2BankForAccess(exam, true, language);
      assert.deepEqual(full, { questions, stimuli, localizedCopy: { language, copy } });
      const guest = await getV2BankForAccess(exam, false, language);
      const original = await getV2BankForAccess(exam, false);
      assert.deepEqual(guest.questions, original.questions.map((q, i) => q.redacted ? q : questions[i]));
      assert.deepEqual(Object.keys(guest.stimuli), Object.keys(original.stimuli));
    }
  }
});

test("a selected language reaches the request and survives localization without changing Spanish-only timing", async () => {
  const exam = getExamV2("hiset");
  const before = v2Languages(exam);
  const previous = ids.hiset;
  ids.hiset = ["fr"];
  try {
    const copy = { ...exam, name: "Examen", compositeName: "Total", benefits: exam.premium?.benefits };
    checkCopy(exam, copy);
    assert.throws(() => checkCopy(exam, { ...copy, sections: [null, ...copy.sections.slice(1)] }), /sections/);
    assert.throws(() => checkCopy(exam, { ...copy, copy: {} }), /copy/);
    const localized = localizeV2(exam, copy, "fr");
    assert.equal(localized.language, "fr");
    assert.deepEqual(localized.sections.map(s => s.modules), exam.sections.map(s => s.modules));
    assert.deepEqual(v2Languages(localized), [...before, "fr"]);
    assert.equal(v2Language(exam, "fr"), "fr");
    assert.deepEqual(v2BankRequest(exam.id, "fr"), { kind: "v2", id: exam.id, language: "fr" });
    assert.deepEqual(v2BankRequest(exam.id, "en"), { kind: "v2", id: exam.id });
    await assert.rejects(() => loadTranslation(exam, {}, "xx"), /Missing V2 translation/);
  } finally {
    if (previous) ids.hiset = previous;
    else delete ids.hiset;
  }
});

test("French overlays preserve redactions and grading and cannot inherit Spanish passage exceptions", () => {
  const base = { questions: [
    { id: "a", section: "language", stem: "Count", options: ["One", "Two"], correct: [0], stimulusId: "s" },
    { id: "b", redacted: true },
  ], stimuli: { s: { id: "s", text: "One object" } } };
  const overlay = { questions: {
    a: { stem: "Comptez", options: ["Un", "Deux"], correct: [1], explanation: "Un seul objet." },
    b: { stem: "secret" },
  }, stimuli: { s: { text: "Un objet" }, paid: { text: "secret" } } };
  const bank = translatedBank("mapgrowth", base, overlay, "fr");
  assert.equal(bank.questions[0].stem, "Comptez");
  assert.deepEqual(bank.questions[0].correct, [0]);
  assert.equal(bank.stimuli.s.text, "Un objet");
  assert.doesNotMatch(JSON.stringify(bank), /secret/);
  delete overlay.questions.a;
  assert.throws(() => translatedBank("mapgrowth", base, overlay, "fr"), /Missing/);
});

for (const [language, exams] of [
  ["zh", ["az900", "sc900", "awsaif", "awssap", "ai901", "capm", "pmiacp", "pmp", "cism", "itil", "prince2", "aws"]],
  ["ar", ["az900", "ccst", "pmiacp", "awsaif", "aws", "pmp", "capm", "pl900", "dp900", "sc900", "ai901"]],
]) test(`${language} practice retains progress, grading and access when returning to English`, async () => {
  const { createSession, scoreSession } = require("../lib/v2/session.ts");
  const { drillQuestions } = require("../lib/v2/training.ts");
  const index = bank => new Map(bank.questions.map(q => [q.id, q]));
  for (const id of exams) {
    const exam = getExamV2(id);
    for (const paid of [false, true]) {
      const bank = await getV2BankForAccess(exam, paid, language);
      const localized = localizeV2(exam, bank.localizedCopy.copy, language);
      const base = await getV2BankForAccess(exam, paid, "en");
      assert.deepEqual(localized.premium.lockedTests, exam.premium.lockedTests);
      assert.deepEqual(localized.premium.lockedDrills, exam.premium.lockedDrills);
      for (const [i, drill] of localized.drills.entries()) {
        if (!paid && exam.premium.lockedDrills.includes(drill.key)) continue;
        const rows = drillQuestions(bank.questions, drill, localized);
        assert.ok(rows.length && rows.every(q => !q.redacted && q.test !== 2));
        assert.deepEqual(rows.map(q => q.id), drillQuestions(base.questions, exam.drills[i], exam).map(q => q.id));
      }
      for (const n of paid ? [1, 2] : [1]) {
        const session = createSession(localized, bank.questions, n);
        const stage = session.stages[0];
        assert.equal(stage.remaining, exam.sections[0].modules[0].timeLimit);
        assert.equal(stage.questionIds.length, exam.sections[0].modules[0].questionCount);
        const questions = index(bank);
        for (const key of stage.questionIds) {
          const question = questions.get(key);
          stage.answers[key] = question.format === "numeric" ? question.numeric.answers[0] : question.correct;
        }
        const saved = JSON.parse(JSON.stringify(session));
        const result = scoreSession(localized, session, questions);
        assert.equal(result.composite, 100);
        assert.deepEqual(scoreSession(exam, saved, index(base)).items, result.items);
        assert.deepEqual(saved.stages, JSON.parse(JSON.stringify(session.stages)));
      }
    }
  }
});

test("German PMP serves each case study only with its accessible module", async () => {
  const exam = getExamV2("pmp");
  const guest = await getV2BankForAccess(exam, false, "de");
  const full = await getV2BankForAccess(exam, true, "de");
  const english = await getV2BankForAccess(exam, true);
  assert.deepEqual(Object.keys(guest.stimuli), ["PMP-CS1"]);
  assert.deepEqual(Object.keys(full.stimuli).sort(), ["PMP-CS1", "PMP-CS2"]);
  assert.deepEqual(guest.stimuli["PMP-CS1"], full.stimuli["PMP-CS1"]);
  for (const [id, stimulus] of Object.entries(full.stimuli)) {
    assert.notEqual(stimulus.title, english.stimuli[id].title);
    assert.notEqual(stimulus.text, english.stimuli[id].text);
    assert.equal(full.questions.filter(q => q.stimulusId === id).length, 5);
    assert.equal(guest.questions.filter(q => q.stimulusId === id).length, id === "PMP-CS1" ? 5 : 0);
  }
});

test("Arabic V2 controls cover all screen groups without replacing the English labels", () => {
  const { v2Ui } = require("../lib/v2/ui/registry.ts");
  const { AR } = require("../lib/v2/ui/ar.ts");
  const english = v2Ui("en");
  function compare(base, translated) {
    for (const [key, value] of Object.entries(base)) {
      assert.equal(typeof translated[key], typeof value, key);
      if (typeof value === "object") compare(value, translated[key]);
    }
  }
  compare(english, AR);
  assert.equal(v2Ui("ar").common.next, "التالي");
  assert.equal(v2Ui("en").common.next, "Next");
});
