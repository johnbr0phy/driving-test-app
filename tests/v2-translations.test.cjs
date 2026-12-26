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
