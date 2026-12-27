require("tsx/cjs");
require("tsx/esm/api").register();
require("./fixtures/spanish-switch.cjs").showAllSpanish(); // hidden translations keep being checked
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const { getBank } = require("../lib/v2/bank.ts");
const { getV2BankForAccess } = require("../lib/v2/bankAccess.ts");
const { highlightCount, isCorrect, relabelChoices } = require("../lib/v2/grading.ts");
const { hasSpanishV2, v2Languages, v2Language, localizeV2 } = require("../lib/v2/languages.ts");
const { getExamV2 } = require("../lib/v2/registry.ts");
const { createSession, scoreSession, optionOrderFor } = require("../lib/v2/session.ts");
const { spanishBank } = require("../lib/v2/spanishBank.ts");
const { drillQuestions } = require("../lib/v2/training.ts");
const ids = require("../lib/v2/spanishIds.json");
const names = require("../lib/v2/spanishNames.json");
const copy = require("../lib/v2/spanishCopy.json");

test("the picker advertises only complete Spanish bank and metadata pairs", () => {
  const files = readdirSync(join(__dirname, "../data/v2-es"))
    .filter(f => f.endsWith(".json")).map(f => f.slice(0, -5)).filter(id => copy[id]).sort();
  assert.deepEqual(ids, files, "run node scripts/register-v2-spanish.cjs after adding bank and copy");
  assert.deepEqual(Object.keys(names), ids);
  for (const id of ids) assert.deepEqual(names[id], { name: copy[id].name, shortName: copy[id].shortName });
  assert.deepEqual(v2Languages(getExamV2("sat")), ["en"]);
  assert.equal(v2Language(getExamV2("sat"), "es"), "en");
  assert.equal(v2Language(getExamV2("sehp"), "es"), "sv");
  assert.equal(hasSpanishV2("techplus"), false, "a bilingual study aid alone is not a Spanish test");
});

test("a translation cannot restore paid content, change grading or add fields", () => {
  const original = {
    questions: [
      { id: "x", format: "single", skill: "S", options: ["one", "two"], correct: [0], stem: "Count", explanation: "One", stimulusId: "p" },
      { id: "y", redacted: true, stem: "", explanation: "" },
      { id: "z", format: "numeric", stem: "Half", numeric: { answers: ["0.5"] }, explanation: "1/2" },
      { id: "w", format: "cloze", stem: "Use [[1]]", blanks: [["a", "b"]], correct: [1], explanation: "b" },
    ],
    stimuli: { p: { id: "p", text: "One item" } },
  };
  const before = structuredClone(original);
  const es = {
    questions: {
      x: { id: "y", stem: "Cuenta", skill: "Otra", explanation: "Uno", options: ["uno", "dos"], correct: [1], stimulusId: "paid", passage: "secret" },
      y: { stem: "secret", explanation: "secret" },
      z: { stem: "Mitad", numeric: { answers: ["999"] }, explanation: "1/2" },
      w: { stem: "Usa [[1]]", blanks: [["a", "b"]], explanation: "b" },
    },
    stimuli: { p: { id: "paid", text: "Un elemento" }, paid: { text: "secret" } },
  };
  const translated = spanishBank("demo", original, es);
  assert.doesNotMatch(JSON.stringify(translated), /secret/);
  assert.deepEqual(translated.stimuli, { p: { id: "p", text: "Un elemento" } });
  const [q, hidden, numeric, cloze] = translated.questions;
  assert.equal(q.id, "x");
  assert.equal(q.stimulusId, "p");
  assert.equal(q.skill, "S");
  assert.deepEqual(q.options, ["uno", "dos"]);
  assert.deepEqual(hidden, original.questions[1]);
  assert.equal(isCorrect(q, [0]), true);
  assert.equal(isCorrect(numeric, "1/2"), true);
  assert.equal(isCorrect(cloze, [1]), true);
  assert.deepEqual(original, before);
  es.questions.x.options.pop();
  assert.throws(() => spanishBank("demo", original, es), /choices/);
  delete es.questions.x;
  assert.throws(() => spanishBank("demo", original, es), /text/);
});

test("MAP Growth keeps English Language Usage and its passage", () => {
  const source = {
    questions: [{ id: "q", section: "language", stimulusId: "s", stem: "Edit", explanation: "Spelling" }],
    stimuli: { s: { id: "s", text: "Edit this passage" } },
  };
  assert.deepEqual(spanishBank("mapgrowth", source, { questions: {}, stimuli: {} }), source);
});

test("Spanish HiSET uses the Reading pace for both full and half practice", () => {
  const exam = getExamV2("hiset");
  const es = localizeV2(exam, { ...exam, name: "Práctica", compositeName: "Total", testLength: "2 h 43 min" });
  assert.equal(es.name, "Práctica");
  assert.equal(es.composite.combine, exam.composite.combine);
  assert.equal(exam.sections[0].modules[0].timeLimit, 26 * 60);
  const full = createSession(es, [], 1);
  assert.equal(full.stages[0].remaining, 32 * 60);
  assert.equal(createSession(es, [], 1, "half").stages[0].remaining, 16 * 60);
  assert.equal(full.language, "es");
  assert.equal(scoreSession(es, full, new Map()).language, "es");
});

test("Spanish explanations refer to the displayed order exactly once", () => {
  assert.equal(relabelChoices("Opciones A, B y C. La opción (B) o (A).", [2, 0, 1]), "Opciones B, C y A. La opción (C) o (B).");
  assert.equal(relabelChoices("Choices A and B. Option (B).", [1, 0]), "Choices B and A. Option (A).");
  for (const label of ["Todas las anteriores", "Ninguna de las anteriores", "A y B"]) {
    assert.deepEqual(optionOrderFor({ options: ["uno", "dos", label] }), [0, 1, 2]);
  }
});

for (const id of ids) {
  test(id + " Spanish preserves ids, free drill selections, passages, timing rules and scoring", async () => {
    const exam = getExamV2(id);
    const base = await getV2BankForAccess(exam, true);
    const full = await getV2BankForAccess(exam, true, "es");
    const free = await getV2BankForAccess(exam, false, "es");
    const freeBase = await getV2BankForAccess(exam, false);
    const translated = localizeV2(exam, full.spanishCopy);
    assert.deepEqual(v2Languages(exam), ["en", "es", ...(require("../lib/v2/translationIds.json")[id] ?? [])]);
    assert.equal(v2Language(exam), "en");
    assert.equal(v2Language(exam, "es"), "es");
    assert.equal(translated.language, "es");
    assert.equal(full.translations, undefined);
    assert.deepEqual(free.spanishCopy, full.spanishCopy);
    assert.deepEqual(Object.keys(free.stimuli), Object.keys(freeBase.stimuli));
    assert.deepEqual(Object.keys(full.stimuli), Object.keys(base.stimuli));
    assert.equal(getBank(id).questions, base.questions);
    assert.equal(full.questions.length, base.questions.length);
    assert.equal(free.questions.length, base.questions.length);
    assert.ok(full.questions.some((q, i) => q.stem !== base.questions[i].stem));
    assert.deepEqual(Object.keys(translated.domainLabels).sort(), Object.keys(exam.domainLabels).sort());
    for (const key of ["sections", "tests", "drills"]) {
      assert.equal(full.spanishCopy[key].length, exam[key].length);
      for (const row of translated[key]) assert.ok(row.name.trim());
    }
    const tableShape = text => text?.split("\n").filter(line => line.trim().startsWith("|")).map(row => row.split("|").length);
    const distinct = values => new Set(values.map(value => value.trim())).size;
    for (const [key, stimulus] of Object.entries(full.stimuli)) {
      assert.deepEqual(tableShape(stimulus.text), tableShape(base.stimuli[key].text), key);
    }
    for (const [i, q] of full.questions.entries()) {
      const source = base.questions[i];
      assert.deepEqual(free.questions[i], freeBase.questions[i].redacted ? freeBase.questions[i] : q, q.id);
      for (const field of ["id", "test", "module", "section", "domain", "skill", "variant", "format", "difficulty", "correct", "numeric", "stimulusId"]) {
        assert.deepEqual(q[field], source[field], q.id + " " + field);
      }
      if (id === "mapgrowth" && q.section === "language") assert.deepEqual(q, source);
      for (const field of ["options", "rows", "columns"]) {
        if (source[field]) assert.equal(distinct(q[field]), distinct(source[field]), q.id + " " + field);
      }
      for (const field of ["stem", "passage", "explanation"]) {
        assert.deepEqual(tableShape(q[field]), tableShape(source[field]), q.id + " " + field);
      }
      if (q.format === "highlight") assert.equal(highlightCount(q), highlightCount(source), q.id);
      if (q.format === "cloze") assert.deepEqual(q.stem.match(/\[\[\d+\]\]/g), source.stem.match(/\[\[\d+\]\]/g), q.id);
    }
    for (const [i, drill] of translated.drills.entries()) {
      const expected = drillQuestions(base.questions, exam.drills[i], exam).map(q => q.id);
      assert.deepEqual(drillQuestions(free.questions, drill, translated).map(q => q.id), expected, drill.key);
    }
    const byId = new Map(full.questions.map(q => [q.id, q]));
    const enById = new Map(base.questions.map(q => [q.id, q]));
    for (const test of exam.tests) {
      const session = createSession(translated, full.questions, test.number);
      for (const stage of session.stages) {
        for (const qid of stage.questionIds) {
          const q = enById.get(qid);
          stage.answers[qid] = q.correct ?? q.numeric.answers[0];
        }
      }
      const result = scoreSession(translated, session, byId);
      const original = scoreSession(exam, session, enById);
      assert.deepEqual(result.sections, original.sections);
      assert.equal(result.composite, original.composite);
      assert.ok(result.items.length && result.items.every(item => item.correct));
    }
  });
}
