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
const common = ["18", "0", "1", "38", "13", "14"].map((questionId, i) => ({ questionId, errorRate: 80 - i }));

test("phone and desktop start from visible Common Mistakes without leaking locked rows or training sets", () => {
  const pool = [...items, items[13]];
  const phone = prepRound(pool, "tomorrow", false, history, common, 2, fixed);
  assert.equal(phone.total, 20);
  assert.equal(phone.questions.length, 5);
  assert.deepEqual(phone.questions.slice(0, 2).map(q => q.id), ["18", "0"]);
  assert.deepEqual([...phone.rates], [["18", 80], ["0", 79]]);
  assert.ok(phone.questions.every(q => q.free && !["1", "13", "14"].includes(q.id)));
  const desktop = prepRound(pool, "tomorrow", false, history, common, 5, fixed);
  assert.deepEqual(desktop.questions.slice(0, 4).map(q => q.id), ["18", "0", "1", "13"]);
  assert.ok(desktop.questions.every(q => q.free && q.id !== "14"));
  assert.equal(new Set(desktop.questions.map(q => q.id)).size, 5);
});

test("a hidden row does not move into the preview when a visible row is held out or paid", () => {
  const report = ["held", "38", "13"].map(questionId => ({ questionId, errorRate: 72 }));
  const round = prepRound(items, "quick", false, history, report, 2, fixed);
  assert.equal(round.rates.size, 0);
  assert.ok(round.questions.every(q => q.free && q.id !== "13"));
  assert.equal(round.questions.length, 5);
  assert.equal(prepRound([], "tomorrow", false, history, report, 2).questions.length, 0);
  const small = prepRound(items.slice(0, 2), "tomorrow", false, history, [], 2);
  assert.equal(small.total, 2);
  assert.equal(small.questions.length, 2);
});

test("Premium follows the whole report in order and fills from personal review", () => {
  for (const [mode, n] of [["quick", 10], ["tomorrow", 20], ["week", 30]]) {
    const round = prepRound(items, mode, true, history, [...common, common[0]], 2, fixed);
    assert.equal(round.questions.length, n);
    assert.equal(new Set(round.questions.map(q => q.id)).size, n);
    assert.deepEqual(round.questions.slice(0, common.length).map(q => q.id), common.map(r => r.questionId));
    assert.equal(round.rates.size, common.length);
  }
});

test("without a report, personal misses lead and weekly practice covers several topics", () => {
  const preview = prepRound(items, "quick", false, history, [], 2, fixed);
  assert.equal(preview.questions[0].id, "13");
  const week = prepRound(items, "week", true, history, [], 2, fixed);
  assert.deepEqual(week.questions.slice(0, 3).map(q => q.topic), ["c", "b", "a"]);
  assert.deepEqual(week.questions.slice(0, 2).map(q => q.id), ["38", "13"]);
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

test("prep uses the existing Stats checkout and keeps the exam prefix", () => {
  for (const [location, prefix, exam] of [["stats_page", "", "dmv"], ["cdl_stats", "exam_cdl_", "cdl"], ["secplus_stats", "v2_secplus_", "secplus"]]) {
    const id = prefix + "last_minute_prep";
    assert.equal(checkoutItemId(id, location), id);
    assert.equal(paywallHitFeature(location + ":" + id), location);
    assert.equal(checkoutExamId(location), exam);
  }
  for (const { code } of LANGUAGES) {
    assert.ok(prepCopy[code].preview.includes("5"));
    assert.ok(prepCopy[code].quick.includes("15"));
  }
});
