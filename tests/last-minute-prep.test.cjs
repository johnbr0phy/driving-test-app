require("tsx/cjs");
require("tsx/esm/api").register();
const assert = require("node:assert/strict");
const test = require("node:test");
const { prepRound } = require("../lib/lastMinutePrep.ts");
const { prepPool } = require("../lib/prepPool.ts");
const { getExamById } = require("../lib/exams.ts");
const { getExamV2 } = require("../lib/v2/registry.ts");
const { checkoutExamId, checkoutItemId } = require("../lib/checkoutSteps.ts");
const { paywallHitFeature } = require("../lib/purchaseAttribution.ts");
const { prepCopy } = require("../lib/prepCopy.ts");
const { LANGUAGES } = require("../i18n/index.ts");

const fixed = () => 0;
const items = Array.from({ length: 40 }, (_, i) => ({
  id: String(i), topic: i < 10 ? "a" : i < 20 ? "b" : "c", free: i < 20,
}));
const history = new Map([
  ["13", { answered: 3, wrong: 3 }],
  ["1", { answered: 1, wrong: 0 }],
  ["38", { answered: 6, wrong: 6 }],
]);
const rates = new Map([["18", 75], ["0", 10], ["1", 30]]);

test("preview selects five unique free questions, even with misses in paid sets", () => {
  const round = prepRound([...items, items[13]], "tomorrow", false, history, rates, fixed);
  assert.equal(round.total, 20);
  assert.deepEqual(round.questions.map(q => q.id), ["13", "18", "10", "11", "12"]);
  assert.ok(round.questions.every(q => q.free));
  assert.equal(prepRound([], "tomorrow", false, history, rates).questions.length, 0);
  const small = prepRound(items.slice(0, 2), "tomorrow", false, history, rates);
  assert.equal(small.total, 2);
  assert.equal(small.questions.length, 2);
});

test("paid rounds prioritize misses and common mistakes, weekly coverage alternates topics", () => {
  for (const [mode, n] of [["quick", 10], ["tomorrow", 20], ["week", 30]]) {
    const round = prepRound(items, mode, true, history, rates, fixed);
    assert.equal(round.questions.length, n);
    assert.equal(new Set(round.questions.map(q => q.id)).size, n);
    assert.deepEqual(round.questions.slice(0, 2).map(q => q.id), ["38", "13"]);
    if (mode === "week") assert.deepEqual(round.questions.slice(0, 3).map(q => q.topic), ["c", "b", "a"]);
    const coldStart = prepRound(items, mode, true, new Map(), rates, fixed);
    assert.equal(coldStart.questions[0].id, "18");
  }
});

test("DMV respects the chosen state, translated bank and free set boundary", async () => {
  const en = await prepPool({ kind: "dmv", state: "CA" }, "en");
  const es = await prepPool({ kind: "dmv", state: "CA" }, "es");
  assert.equal(es.length, 200);
  assert.equal(es.filter(q => q.free).length, 100);
  assert.deepEqual(es.map(q => q.id), en.map(q => q.id));
  assert.notEqual(es[0].question.question, en[0].question.question);
  assert.ok(es.every(q => ["ALL", "CA"].includes(q.question.state)));
});

test("v1 loads the right bank, respects split sets and never adds test-only scenarios", async () => {
  const { v1FreeCounts } = require("../lib/examFreeCounts.ts");
  for (const id of ["cdl", "realestate-ca", "rbt"]) {
    const exam = getExamById(id);
    const pool = await prepPool({ kind: "v1", exam }, "en");
    assert.equal(pool.filter(q => q.free).length, v1FreeCounts(exam).freeQuestions, id);
    assert.ok(pool.every(item => !item.id.startsWith("RBT-S")));
    assert.ok(pool.every(item => item.id.startsWith(exam.questionIdPrefix)), id);
  }
});

test("v2 excludes held-out forms, uses its own free drills and skips free exams", async () => {
  require("../lib/v2/banks/secplus.ts");
  const exam = getExamV2("secplus");
  const pool = await prepPool({ kind: "v2", exam }, "en");
  const held = exam.tests.filter(t => t.heldOut).map(t => t.number);
  assert.ok(held.length > 0 && pool.length > 30);
  assert.ok(!pool.some(q => held.includes(q.question.test)));
  assert.ok(pool.some(q => q.free) && pool.some(q => !q.free));
  assert.ok(pool.every(q => q.free !== exam.premium.lockedDrills.includes(q.topic)));
  assert.deepEqual(await prepPool({ kind: "v2", exam: getExamV2("sat") }, "en"), []);
});

test("all three dashboards can attribute this specific checkout and have translated offers", () => {
  const dmv = paywallHitFeature("dashboard:last_minute_prep");
  assert.equal(dmv, "last_minute_prep");
  assert.equal(checkoutExamId(dmv), "dmv");
  for (const [location, prefix] of [[dmv, ""], ["cdl_dashboard", "exam_cdl_"], ["secplus_dashboard", "v2_secplus_"]]) {
    const id = prefix + "last_minute_prep";
    assert.equal(checkoutItemId(id, location), id);
  }
  for (const { code } of LANGUAGES) {
    assert.ok(prepCopy[code].preview.includes("5"));
    assert.ok(prepCopy[code].quick.includes("15"));
  }
});
