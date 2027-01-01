require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { searchAllTests } = require("../lib/testSearch.ts");
const { EXAM_VARIANTS, getExamById } = require("../lib/exams.ts");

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

test("a notary search naming California or New York opens that state's version", () => {
  for (const q of ["california notary exam", "ca notary practice test", "california notary public test", "become a notary in california"]) {
    assert.deepEqual(hrefs(q), ["/notary/ca/dashboard"], q);
  }
  for (const q of ["new york notary exam", "ny notary practice test", "nys notary public exam", "new york notary public"]) {
    assert.deepEqual(hrefs(q), ["/notary/ny/dashboard"], q);
  }
  for (const q of ["california notary exam", "new york notary exam"]) {
    const result = searchAllTests(q, "US");
    assert.ok(!result.fuzzy && !result.partial, q);
  }
  // No state, or a state without its own version, stays on the national test.
  assert.equal(hrefs("notary exam")[0], "/notary/dashboard");
  // Texas has a notary version since Dec 2026; Florida gives no notary exam, so it has none.
  assert.deepEqual(hrefs("texas notary exam"), ["/notary/tx/dashboard"]);
  assert.deepEqual(hrefs("florida notary exam"), ["/notary/dashboard"]);
  assert.ok(hrefs("california").includes("/notary/ca/dashboard"));
  assert.ok(!hrefs("notary").some((h) => h.startsWith("/notary/ca") || h.startsWith("/notary/ny")));
});

test("Texas personal lines searches open the dedicated license exam", () => {
  for (const query of ["Texas personal lines insurance", "TX personal lines agent", "Texas personal lines property and casualty"]) {
    assert.equal(hrefs(query)[0], "/txpersonal/dashboard");
  }
  assert.deepEqual(hrefs("Texas property and casualty"), ["/property-casualty-insurance/tx/dashboard"]);
});

test("adjuster searches keep the Texas and Florida tests and never open an agent exam", () => {
  for (const q of ["texas adjuster", "tx adjuster", "texas insurance adjuster", "texas all lines adjuster", "texas claims adjuster exam", "property and casualty adjuster texas"]) {
    assert.equal(hrefs(q)[0], "/texas-adjuster/dashboard", q);
  }
  for (const q of ["florida adjuster", "fl adjuster", "florida insurance adjuster license", "florida 6-20 adjuster", "florida all lines adjuster exam", "florida claims adjuster"]) {
    assert.equal(hrefs(q)[0], getExamById("fladjuster").slug + "/dashboard", q);
  }
  for (const q of ["claims adjuster", "wyoming insurance adjuster", "wy claims adjuster", "wyoming property and casualty adjuster"]) {
    assert.equal(hrefs(q)[0], "/adjuster/dashboard", q);
  }
  for (const q of ["public adjuster", "california public insurance adjuster"]) assert.equal(hrefs(q)[0], "/public-adjuster/dashboard", q);
  assert.ok(!EXAM_VARIANTS.some((v) => v.variantOf === "adjuster" && ["TX", "FL"].includes(v.jurisdiction.code)));
});

test("title insurance searches open the title agent exam, never the other insurance exams", () => {
  for (const q of ["title insurance", "ohio title insurance", "florida title insurance agent exam", "nj title producer", "wyoming title agent license"]) {
    const found = hrefs(q);
    assert.match(found[0], /^\/title-insurance-agent\/(?:[a-z]{2}\/)?dashboard$/, q);
    assert.ok(!found.some((h) => /^\/(?:life-health|property-casualty)-insurance\//.test(h)), `${q}: ${found.join(", ")}`);
  }
  // The agent exams keep their own searches.
  assert.deepEqual(hrefs("Ohio property and casualty insurance"), ["/property-casualty-insurance/oh/dashboard"]);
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

test("a half-typed state name never adds that state's versions above exact matches", () => {
  const keys = (q, region) => searchAllTests(q, region).hits.map((h) => h.key);
  const nor = keys("nor", "NO");
  // Norway's own exams come first, in any order, before every state and school.
  const norRegions = searchAllTests("nor", "NO").hits.map((h) => h.region);
  const norwegian = norRegions.filter((r) => r === "NO").length;
  for (const id of ["nobat", "nocarb", "nojeger", "nomc", "nosamfunn"]) assert.ok(nor.includes(id), nor.join(", "));
  assert.ok(norRegions.slice(0, norwegian).every((r) => r === "NO"), nor.join(", "));
  assert.ok(!nor.some((k) => /-nc$|-nd$/.test(k)), nor.join(", "));
  for (const region of ["NZ", "UK"]) {
    const found = searchAllTests("new", region).hits;
    assert.ok(found.length > 0, region);
    assert.notEqual(found[0].region, "US", `${region}: ${found.map((h) => h.key).join(", ")}`);
    assert.ok(!found.some((h) => /^(realestate|insurance|pnc|notary)-/.test(h.key)), region);
  }
  const mic = keys("mic", "US");
  assert.ok(mic.includes("az104"), mic.join(", "));
  assert.ok(!mic.some((k) => /-mi$/.test(k)), mic.join(", "));
  const mass = keys("mass", "US");
  assert.ok(mass.includes("mblex"), mass.join(", "));
  assert.ok(!mass.some((k) => /-ma$/.test(k)), mass.join(", "));
});

test("New Zealand stays ahead of Newborn until the search specifies nursing", () => {
  for (const region of ["NZ", "UK"]) {
    const first = (query) => searchAllTests(query, region, { usmnn: 5000 }).hits[0];
    assert.equal(first("new").region, "NZ");
    assert.equal(first("newborn").key, "usmnn");
    assert.equal(first("maternal newborn").key, "usmnn");
  }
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

test("a contractor search opens the family, except in California, which has its own CSLB test", () => {
  for (const q of ["california contractor law and business", "ca contractor business and law", "california contractor license", "california business and law", "cslb law"]) {
    assert.equal(hrefs(q)[0], "/california-contractor-law/dashboard", q);
  }
  for (const q of ["california general contractor exam", "california contractor"]) {
    const keys = searchAllTests(q, "US").hits.map((h) => h.key);
    assert.ok(keys.some((k) => k === "cslblaw" || k === "cslbb"), `${q}: ${keys.join(", ")}`);
    assert.ok(!keys.includes("contractorlaw-ca"), q);
  }
  assert.equal(hrefs("contractor business and law")[0], "/contractor-business-law/dashboard");
  // A state with no version yet, or its version once it has one: never another state's test.
  for (const q of ["florida contractor business and finance", "georgia contractor license", "nevada contractor business and law"]) {
    const found = hrefs(q);
    assert.equal(found.length, 1, q);
    assert.match(found[0], /^\/contractor-business-law\/(?:[a-z]{2}\/)?dashboard$/, q);
  }
  // Trade contractor exams keep their own searches.
  assert.ok(searchAllTests("electrical contractor license florida", "US").hits.every((h) => h.key !== "contractorlaw"));
});
