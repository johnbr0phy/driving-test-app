require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { searchAllTests } = require("../lib/testSearch.ts");
const { HSPT_SCHOOLS } = require("../lib/hsptSchools.ts");

// Schools that use the HSPT: typing one finds the HSPT (tools/hspt-schools).
test("a school that uses the HSPT leads with the HSPT", () => {
  for (const q of ["bishop gorman", "Bishop Gorman High School", "bishop gorm", "st ignatius", "saint ignatius college prep", "st marys high school phoenix", "loyola academy", "st xavier cincinnati", "archbishop moeller"]) {
    const top = searchAllTests(q, "US").hits[0];
    assert.equal(top?.test.id, "hspt", q);
    assert.match(top.title, /^HSPT for /, q);
  }
});

test("school names do not take over other searches", () => {
  for (const [q, id] of [["texas permit", "dmv"], ["sat", "sat"], ["nursing", "teas"], ["hspt", "hspt"]]) {
    assert.equal(searchAllTests(q, "US").hits[0]?.test.id, id, q);
  }
  // A one-word name that is also an ordinary word goes after the tests.
  const central = searchAllTests("central", "US").hits;
  assert.notEqual(central[0]?.test.id, "hspt");
});

test("every built school has a source", () => {
  const src = JSON.parse(fs.readFileSync(path.join(__dirname, "../tools/hspt-schools/schools.json"), "utf8"));
  const keys = new Set(src.map((s) => `${s.name.toLowerCase()}|${s.city.toLowerCase()}|${s.state}`));
  assert.equal(HSPT_SCHOOLS.length, keys.size, "run python3 -I tools/hspt-schools/build.py");
  for (const s of src) assert.match(s.source, /^https?:\/\//, s.name);
  for (const [name, city, state] of HSPT_SCHOOLS) assert.ok(keys.has(`${name.toLowerCase()}|${city.toLowerCase()}|${state}`), name);
});
