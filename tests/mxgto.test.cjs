require("tsx/cjs");
require("tsx/esm/api").register();
require.extensions[".css"] = (module) => { module.exports = {}; };
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { regionFromCountry, regionInfo, regionOfTest } = require("../lib/region.ts");
const { urlLanguage } = require("../lib/urlLanguage.ts");
const { translatedLandingCurrency } = require("../components/exam/TranslatedExamLanding.tsx");
const { examForAppSlug } = require("../lib/examAppRoute.ts");
const { loadExamBank } = require("../lib/examBankLoader.ts");
const { generateExamTest } = require("../lib/examTestGenerator.ts");

test("Mexico selects the Guanajuato Spanish pilot and MXN pricing", () => {
  assert.equal(regionFromCountry("mx"), "MX");
  assert.equal(regionInfo("MX").locale, "es-MX");
  assert.equal(regionOfTest("mxgto"), "MX");
  assert.equal(urlLanguage("/mx/examen-licencia-guanajuato"), "es-MX");
  assert.equal(translatedLandingCurrency("MX"), "MXN");
});

test("Guanajuato loads four disjoint Spanish papers and follows the practice blueprint", async () => {
  const route = examForAppSlug("licencia-guanajuato");
  assert.equal(route.exam.id, "mxgto");
  assert.equal(route.exam.language, "es");
  assert.equal(route.exam.passPct, 80);
  await loadExamBank(route);
  const { lockedTestIds, lockedTrainingParts } = require("../lib/examLocks.ts");
  const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
  assert.deepEqual(lockedTestIds(route.exam), [2866003, 2866004]);
  assert.deepEqual(lockedTrainingParts(route.exam).map(p => p.set.setNumber), [3, 4]);
  const free = v1BankForAccess(route.exam, false).questions;
  assert.equal(free.filter(q => q.question).length, 88);
  for (const q of free.filter(q => !q.question)) {
    assert.equal(q.correctIndex, undefined);
    assert.equal(q.explanation, undefined);
  }
  assert.equal(v1BankForAccess(route.exam, true).questions.filter(q => q.question).length, 120);
  const seen = new Set();
  for (let n = 1; n <= 4; n++) {
    const paper = generateExamTest(route.exam, n, "es");
    assert.equal(paper.length, 30);
    for (const [key, count] of Object.entries(route.exam.blueprint)) {
      assert.equal(paper.filter(q => q.category === key).length, count);
    }
    paper.forEach(q => seen.add(q.questionId));
  }
  assert.equal(seen.size, 120);
});
