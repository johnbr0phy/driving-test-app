require("tsx/cjs");
require("tsx/esm/api").register();
const assert = require("node:assert/strict");
const test = require("node:test");
const { prepRound } = require("../lib/lastMinutePrep.ts");
const { prepPool } = require("../lib/prepPool.ts");
const { getExamById } = require("../lib/exams.ts");
const { getExamV2 } = require("../lib/v2/registry.ts");
const { prepCopy } = require("../lib/prepCopy.ts");
const { LANGUAGES } = require("../i18n/index.ts");

const fixed = () => 0;
const items = Array.from({ length: 40 }, (_, i) => ({
  id: String(i), topic: i < 10 ? "a" : i < 20 ? "b" : "c",
}));
const history = new Map([
  ["13", { answered: 3, wrong: 3 }],
  ["1", { answered: 1, wrong: 0 }],
  ["38", { answered: 6, wrong: 6 }],
]);
const common = ["18", "0", "1", "38", "13", "14"].map((questionId, i) => ({ questionId, errorRate: 80 - i }));

test("the current list's misses lead, and correct answers stay out when other practice is available", () => {
  const attempts = new Map([["1", false], ["13", true], ["14", false]]);
  const round = prepRound(items, "quick", history, common, attempts, fixed);
  assert.deepEqual(round.questions.slice(0, 5).map(q => q.id), ["1", "14", "38", "18", "0"]);
  assert.ok(!round.questions.some(q => q.id === "13"));
  assert.deepEqual([...round.rates], [["1", 78], ["14", 75], ["38", 77], ["18", 80], ["0", 79]]);
  assert.deepEqual([...attempts], [["1", false], ["13", true], ["14", false]]);
  assert.deepEqual(history.get("1"), { answered: 1, wrong: 0 });
});

test("personal misses precede unseen report questions even with a long report", () => {
  const report = items.slice(0, 30).map(item => ({ questionId: item.id, errorRate: 60 }));
  const round = prepRound(items, "quick", history, report);
  assert.deepEqual(round.questions.slice(0, 4).map(q => q.id), ["13", "38", "0", "2"]);
  assert.equal(round.rates.size, 9);
  assert.ok(!round.rates.has("38") && !round.rates.has("29"));
});

test("a new learner starts in report order with no duplicate or test-only questions in any round", () => {
  const report = [{ questionId: "held", errorRate: 90 }, ...common, { questionId: "18", errorRate: 12 }];
  for (const [mode, n] of [["quick", 10], ["tomorrow", 20], ["week", 30]]) {
    const round = prepRound([...items, items[13]], mode, new Map(), report);
    assert.equal(round.questions.length, n);
    assert.equal(new Set(round.questions.map(q => q.id)).size, n);
    assert.deepEqual(round.questions.slice(0, common.length).map(q => q.id), common.map(r => r.questionId));
    assert.deepEqual([...round.rates], common.map(r => [r.questionId, r.errorRate]));
  }
});

test("short pools use a just-correct question only after fresh and previously correct questions", () => {
  const small = prepRound(items.slice(0, 3), "week", history, common, new Map([["0", true]]));
  assert.deepEqual(small.questions.map(q => q.id), ["2", "1", "0"]);
  assert.deepEqual(prepRound([], "quick", history, common).questions, []);
});

test("without a report personal misses lead, weak topics fill, and weekly rounds broaden practice", () => {
  const quick = prepRound(items, "quick", history, [], undefined, fixed);
  assert.deepEqual(quick.questions.slice(0, 2).map(q => q.id), ["38", "13"]);
  assert.equal(quick.questions[2].topic, "c");
  const week = prepRound(items, "week", history, [], undefined, fixed);
  assert.deepEqual(week.questions.slice(0, 3).map(q => q.topic), ["c", "b", "a"]);
  assert.equal(week.rates.size, 0);
});

test("DMV respects the chosen state and translated bank", async () => {
  const en = await prepPool({ kind: "dmv", state: "CA" }, "en");
  const es = await prepPool({ kind: "dmv", state: "CA" }, "es");
  assert.equal(es.length, 200);
  assert.deepEqual(es.map(q => q.id), en.map(q => q.id));
  assert.notEqual(es[0].question.question, en[0].question.question);
  assert.ok(es.every(q => ["ALL", "CA"].includes(q.question.state)));
});

test("v1 loads the right bank and never adds test-only scenarios", async () => {
  for (const id of ["cdl", "realestate-ca", "rbt"]) {
    const exam = getExamById(id);
    const pool = await prepPool({ kind: "v1", exam }, "en");
    assert.ok(pool.length >= 30, id);
    assert.ok(pool.every(item => !item.id.startsWith("RBT-S")));
    assert.ok(pool.every(item => item.id.startsWith(exam.questionIdPrefix)), id);
  }
});

test("v2 excludes held-out forms and skips free exams", async () => {
  require("../lib/v2/banks/secplus.ts");
  const exam = getExamV2("secplus");
  const pool = await prepPool({ kind: "v2", exam }, "en");
  const held = exam.tests.filter(t => t.heldOut).map(t => t.number);
  assert.ok(held.length > 0 && pool.length > 30);
  assert.ok(!pool.some(q => held.includes(q.question.test)));
  assert.deepEqual(await prepPool({ kind: "v2", exam: getExamV2("sat") }, "en"), []);
});

test("every language has choices for all three round lengths", () => {
  for (const { code } of LANGUAGES) {
    assert.ok(prepCopy[code].quick.includes("15"));
    assert.ok(prepCopy[code].tomorrow && prepCopy[code].week);
  }
});
