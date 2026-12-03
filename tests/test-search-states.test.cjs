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
  // California also has its own Life and Health agent exam in the catalog.
  assert.deepEqual(hrefs("california life"), ["/life-health-insurance/ca/dashboard", "/california-life-health-agent/dashboard"]);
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

test("a half-typed state name never adds that state's versions above exact matches", () => {
  const keys = (q, region) => searchAllTests(q, region).hits.map((h) => h.key);
  const nor = keys("nor", "NO");
  assert.equal(nor[0], "nocarb", nor.join(", "));
  assert.ok(!nor.some((k) => /-nc$|-nd$/.test(k)), nor.join(", "));
  for (const region of ["NZ", "UK"]) {
    const found = searchAllTests("new", region).hits;
    assert.ok(found.length > 0, region);
    assert.notEqual(found[0].region, "US", `${region}: ${found.map((h) => h.key).join(", ")}`);
    assert.ok(!found.some((h) => /^(realestate|insurance|pnc)-/.test(h.key)), region);
  }
  const mic = keys("mic", "US");
  assert.ok(mic.includes("az104"), mic.join(", "));
  assert.ok(!mic.some((k) => /-mi$/.test(k)), mic.join(", "));
  const mass = keys("mass", "US");
  assert.ok(mass.includes("mblex"), mass.join(", "));
  assert.ok(!mass.some((k) => /-ma$/.test(k)), mass.join(", "));
});

test("a whole state name or its code beside a word still finds the state versions", () => {
  for (const q of ["texas life", "tx life", "texas lif"]) {
    const found = searchAllTests(q, "US").hits.map((h) => h.key);
    assert.ok(found.includes("insurance-tx") && found.includes("txlifeonly"), `${q}: ${found.join(", ")}`);
  }
  assert.ok(hrefs("new york").includes("/real-estate/ny/dashboard"));
  assert.equal(hrefs("new y")[0], "/dmv/dashboard?state=NY");
});

test("vendor IT certifications are worldwide, not US-only", () => {
  const { regionOfTest } = require("../lib/region.ts");
  for (const id of ["genaileader", "kcna", "ccna", "az900"]) assert.equal(regionOfTest(id), "GLOBAL", id);
});
