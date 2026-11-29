require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { searchAllTests, searchIntentKey } = require("../lib/testSearch.ts");
const { TEST_CATALOG } = require("../lib/testCatalog.ts");
const { EXAM_VARIANTS } = require("../lib/exams.ts");

test("the reported TOEFL Reading shorthand finds the existing practice test", () => {
  for (const query of ["TOEFL Reading Prc", "TOEFL iBT Reading Prc"]) {
    const result = searchAllTests(query, "US");
    assert.equal(result.hits[0]?.href, "/toefl-reading/dashboard");
    assert.ok(!result.partial && !result.fuzzy);
    assert.equal(searchIntentKey(query), searchIntentKey(query.replace("Prc", "practice")));
  }
  assert.equal(searchAllTests("PRC pharmacist", "PH").hits[0]?.key, "phpharm");
  assert.equal(searchIntentKey("PRC pharmacist"), "pharmacist prc");
  assert.ok(searchAllTests("TOEFL Reading braille", "US").partial);
});

test("every catalog exam and state variant is discoverable by its full title", () => {
  for (const exam of [...TEST_CATALOG, ...EXAM_VARIANTS]) {
    const result = searchAllTests(exam.name, "US");
    assert.ok(result.hits.some((hit) => hit.key === exam.id), `${exam.name} must include ${exam.id}`);
    assert.ok(!result.fuzzy && !result.partial, exam.name);
  }
});

test("typing a shared title prefix keeps all catalog matches that fit in the result list", () => {
  const entries = TEST_CATALOG.map((exam) => ({ ...exam, terms: searchIntentKey(exam.name).split(" ") }));
  const queries = new Set();
  for (const exam of entries) {
    const words = exam.name.split(/\s+/);
    for (let length = 2; length < words.length; length++) queries.add(words.slice(0, length).join(" "));
  }
  for (const query of queries) {
    const terms = searchIntentKey(query).split(" ");
    const expected = entries.filter((exam) => terms.every((term) => exam.terms.includes(term)));
    // Broad queries intentionally show only eight results.
    if (!expected.length || expected.length > 8) continue;
    const result = searchAllTests(query, "US");
    for (const exam of expected) {
      assert.ok(result.hits.some((hit) => hit.test.id === exam.id), `${query} must include ${exam.id}`);
    }
  }
});
