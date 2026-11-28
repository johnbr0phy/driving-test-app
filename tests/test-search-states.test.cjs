require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { searchAllTests } = require("../lib/testSearch.ts");
const { EXAM_VARIANTS } = require("../lib/exams.ts");

const hrefs = (q) => searchAllTests(q, "US").hits.map((h) => h.href);

test("a bare state name lists that state's DMV test and its state versions", () => {
  const found = hrefs("washington");
  assert.equal(found[0], "/dmv/dashboard?state=WA");
  for (const h of ["/real-estate/wa/dashboard", "/life-health-insurance/wa/dashboard", "/property-casualty-insurance/wa/dashboard"]) {
    assert.ok(found.includes(h), `${h} missing from ${found.join(", ")}`);
  }
});

test("a driving search on a state stays the permit test only", () => {
  assert.deepEqual(hrefs("washington dmv"), ["/dmv/dashboard?state=WA"]);
});

test("a family search still opens the state's version", () => {
  assert.deepEqual(hrefs("louisiana real estate"), ["/real-estate/la/dashboard"]);
});

test("Texas personal lines searches open the dedicated license exam", () => {
  for (const query of ["Texas personal lines insurance", "TX personal lines agent", "Texas personal lines property and casualty"]) {
    assert.equal(hrefs(query)[0], "/txpersonal/dashboard");
  }
  assert.deepEqual(hrefs("Texas property and casualty"), ["/property-casualty-insurance/tx/dashboard"]);
});

test("texas life finds both life exams while the name is being typed", () => {
  for (const query of ["texas lif", "texas life", "Texas Life practice test", "life texas"]) {
    const result = searchAllTests(query, "US");
    assert.equal(result.fuzzy, false, query);
    assert.ok(!result.partial, query);
    assert.deepEqual(new Set(result.hits.map((h) => h.title)), new Set([
      "Texas Life & Health Insurance Practice Test",
      "Texas Life Agent Practice Test",
    ]), query);
    assert.ok(result.hits.some((h) => h.href === "/life-health-insurance/tx/dashboard"), query);
  }
});

test("a specific life agent search excludes the combined life and health exam", () => {
  assert.deepEqual(searchAllTests("texas life agent", "US").hits.map((h) => h.title), [
    "Texas Life Agent Practice Test",
  ]);
});

test("state variants stay scoped to the named state and are not duplicated", () => {
  assert.deepEqual(hrefs("california life"), ["/life-health-insurance/ca/dashboard"]);
  const texas = hrefs("texas");
  assert.equal(texas.length, new Set(texas).size);
  assert.ok(!hrefs("life").includes("/life-health-insurance/tx/dashboard"));
});

test("every state variant is discoverable by its state and the start of its exam name", () => {
  for (const variant of EXAM_VARIANTS) {
    const state = variant.jurisdiction.name;
    const subject = variant.name.slice(state.length).trim().split(" ")[0];
    for (const query of [`${state} ${subject}`, `${state} ${subject.slice(0, 3)}`]) {
      const result = searchAllTests(query, "US");
      assert.ok(result.hits.some((hit) => hit.key === variant.id), `${query} must include ${variant.id}`);
      assert.ok(!result.fuzzy && !result.partial, query);
    }
  }
});
