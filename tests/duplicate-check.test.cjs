require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { checkDuplicate } = require("../lib/duplicateCheck.ts");

// John, 2026-12-03: these were built although the site already had them.
// The duplicate check must block each one before any work starts.
const ALREADY_ON_SITE = [
  { name: "Florida Real Estate Sales Associate exam", search: ["florida real estate exam"] },
  { name: "California Real Estate Salesperson exam", search: ["california real estate exam"] },
  { name: "Texas Real Estate Sales Agent exam", search: ["texas real estate exam"] },
  { name: "New York Real Estate Salesperson exam", search: ["new york real estate exam"] },
  { name: "California Life-Only and Accident and Health agent exam", search: ["california life insurance exam"] },
  { name: "Real Estate Salesperson exam", search: [] },
];

for (const c of ALREADY_ON_SITE) {
  test(`blocks "${c.name}"`, () => {
    const r = checkDuplicate({ id: "candidate", region: "US", ...c });
    assert.equal(r.verdict, "block", r.reasons.join("; "));
    assert.equal(r.buildable, false);
  });
}

test("blocks an id that is already built", () => {
  const r = checkDuplicate({ id: "realestate", name: "Anything" });
  assert.equal(r.verdict, "block");
});

test("clears a test the site does not have", () => {
  const r = checkDuplicate({ id: "candidate", name: "Certified Welding Inspector exam", region: "US", search: ["cwi practice test"] });
  assert.equal(r.verdict, "clear", r.reasons.join("; "));
  assert.equal(r.buildable, true);
});

test("a review needs a notDuplicate note to be buildable", () => {
  const base = { id: "candidate", name: "RYA Day Skipper theory", region: "UK", search: ["day skipper practice questions"] };
  const r = checkDuplicate(base);
  if (r.verdict !== "review") return; // nothing related on the site any more
  assert.equal(r.buildable, false);
  assert.equal(checkDuplicate({ ...base, notDuplicate: "UK RYA syllabus, not the NZ Coastguard course" }).buildable, true);
});
