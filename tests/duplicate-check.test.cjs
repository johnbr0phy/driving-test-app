require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { checkDuplicate } = require("../lib/duplicateCheck.ts");

// John, 2026-12-03: these were built although the site already had them.
// The duplicate check must block each one before any work starts.
const ALREADY_ON_SITE = [
  { name: "Texas cosmetology written exam", search: ["texas cosmetology"] },
  { name: "Texas Class A Barber", search: ["texas barber"] },
  { name: "Texas Esthetician written exam", search: ["texas esthetician"] },
  { name: "Texas Manicurist written exam", search: ["texas manicurist"] },
  { name: "California Cosmetology exam", search: ["california cosmetology"] },
  { name: "California Esthetician exam", search: ["california esthetician"] },
  { name: "California Barber exam", search: ["california barber"] },
  { name: "California Manicurist exam", search: ["california manicurist"] },
  { name: "Florida Real Estate Sales Associate exam", search: ["florida real estate exam"] },
  { name: "California Real Estate Salesperson exam", search: ["california real estate exam"] },
  { name: "Texas Real Estate Sales Agent exam", search: ["texas real estate exam"] },
  { name: "New York Real Estate Salesperson exam", search: ["new york real estate exam"] },
  { name: "California Life-Only and Accident and Health agent exam", search: ["california life insurance exam"] },
  { name: "Real Estate Salesperson exam", search: [] },
  // Florida became the first CNA state version on Dec 12, 2026.
  { name: "Florida CNA exam", search: ["florida cna practice test"] },
  // Twelve more CNA states on Dec 12, 2026.
  { name: "Texas CNA exam", search: ["texas cna practice test"] },
  { name: "Ohio CNA exam", search: ["ohio cna practice test"] },
  // California, Florida and Texas became the first security guard states on Dec 12, 2026.
  { name: "California guard card exam", search: ["california security guard test"] },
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
  const r = checkDuplicate({ id: "candidate", name: "AWS Certified Welding Inspector exam", region: "US", search: ["cwi practice test"] });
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

// John, 2026-12-12: CNA, security guard and cosmetology state exams were built as
// standalone exams next to the national one. A US state version of a national exam
// with no state family must come back as a review that says to make the family first.
// (CNA has had its family since Dec 12, 2026: Florida is above, under ALREADY_ON_SITE.
// Security guard became a family the same day, with California, Florida and Texas as states.)
const STATE_OF_NATIONAL = [
  { name: "Texas food handler exam", search: [], family: "foodhandler" },
];

for (const c of STATE_OF_NATIONAL) {
  test(`flags "${c.name}" as a state version of ${c.family} with no family`, () => {
    const r = checkDuplicate({ id: "candidate", region: "US", name: c.name, search: c.search });
    assert.notEqual(r.verdict, "clear");
    assert.equal(r.buildable, false);
    assert.ok(
      r.reasons.some((x) => x.includes(`(${c.family}), which has no state family yet`)),
      r.reasons.join("; "),
    );
  });
}

// A state of a family that has no row for it yet is a new row, never a standalone exam.
const STATE_OF_FAMILY = [
  { name: "Arizona cosmetology written exam", search: [], family: "cosmetology", state: "Arizona" },
  { name: "New York security guard exam", search: ["new york security guard test"], family: "security", state: "New York" },
  { name: "Wyoming adjuster license exam", search: ["wyoming insurance adjuster"], family: "adjuster", state: "Wyoming" },
  { name: "Wyoming title insurance agent exam", search: ["wyoming title agent"], family: "titleagent", state: "Wyoming" },
];

for (const c of STATE_OF_FAMILY) {
  test(`flags "${c.name}" as a missing ${c.state} row of the ${c.family} family`, () => {
    const r = checkDuplicate({ id: "candidate", region: "US", name: c.name, search: c.search });
    assert.notEqual(r.verdict, "clear");
    assert.equal(r.buildable, false);
    assert.ok(
      r.reasons.some((x) => x.includes(`(${c.family}), a state family with no ${c.state} row yet`)),
      r.reasons.join("; "),
    );
    assert.ok(!r.reasons.some((x) => x.includes("no state family yet")), r.reasons.join("; "));
  });
}

test("Texas and Florida adjuster exams point to the tests they already have", () => {
  for (const [state, own] of [["Texas", "txadjuster"], ["Florida", "fladjuster"]]) {
    const r = checkDuplicate({ id: "candidate", name: `${state} claims adjuster license exam`, region: "US" });
    assert.equal(r.buildable, false);
    assert.ok(r.reasons.some((x) => x.includes(own)), r.reasons.join("; "));
    assert.ok(!r.reasons.some((x) => x.includes("add " + state + " as a row")), r.reasons.join("; "));
  }
});

test("a national exam with no state name is not flagged as a state version", () => {
  const r = checkDuplicate({ id: "candidate", name: "AWS Certified Welding Inspector exam", region: "US", search: ["cwi practice test"] });
  assert.ok(!r.reasons.some((x) => x.includes("no state family yet")), r.reasons.join("; "));
});

test("a California contractor business and law exam is the CSLB test, never a row of the contractor family", () => {
  const ca = checkDuplicate({ id: "contractorlaw-ca", name: "California Contractor Business and Law exam", search: ["california contractor law and business"] });
  assert.notEqual(ca.verdict, "clear");
  assert.ok(ca.reasons.some((r) => r.includes("cslblaw")), ca.reasons.join("; "));
  assert.ok(!ca.reasons.some((r) => r.includes("add California as a row")), ca.reasons.join("; "));
  const hi = checkDuplicate({ id: "hicontractor", name: "Hawaii Contractor Business and Law exam", search: [] });
  assert.ok(hi.reasons.some((r) => r.includes("add Hawaii as a row")), hi.reasons.join("; "));
});
