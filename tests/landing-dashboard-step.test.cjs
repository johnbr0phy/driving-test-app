require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
global.React = React;
const { dashboardSteps, FirstQuestionStep, rememberFirstQuestion } = require("../components/exam/FirstQuestionStep.tsx");

test("a saved opening answer adds exactly one free step on both engines, including a miss", () => {
  const storage = new Map();
  global.localStorage = { setItem: (key, value) => storage.set(key, value) };
  const q = { examId: "cdl", setId: 12, questionId: "cdl_1" };
  const v2 = { examId: "ged", v2: { drillKey: "ged:social" }, questionId: "ged_1" };
  rememberFirstQuestion(q);
  rememberFirstQuestion(q);
  rememberFirstQuestion(v2);
  assert.equal(storage.size, 2);
  for (const ref of Array.from(storage.values(), value => JSON.parse(value))) {
    const answer = { masteredIds: [], wrongQueue: [ref.question] };
    const steps = { [ref.step]: answer };
    assert.deepEqual(dashboardSteps(0, 19, steps, ref), { first: 1, done: 1, total: 20 });
    assert.deepEqual(answer.masteredIds, []);
    answer.masteredIds = answer.wrongQueue;
    answer.wrongQueue = [];
    assert.deepEqual(dashboardSteps(0, 19, steps, ref), { first: 1, done: 1, total: 20 });
    assert.deepEqual(dashboardSteps(1, 19, steps, ref), { first: 1, done: 2, total: 20 });
    assert.deepEqual(dashboardSteps(19, 19, steps, ref), { first: 1, done: 20, total: 20 });
  }
});

test("a control, a different question or cleared progress keeps the normal step count", () => {
  const ref = { step: 4, question: "first" };
  const progress = { 4: { masteredIds: ["first"], wrongQueue: [] } };
  const normal = { first: 0, done: 0, total: 19 };
  assert.deepEqual(dashboardSteps(0, 19, progress), normal);
  assert.deepEqual(dashboardSteps(0, 19, {}, ref), normal);
  assert.deepEqual(dashboardSteps(0, 19, progress, { ...ref, question: "other" }), normal);
  assert.deepEqual(dashboardSteps(0, 19, progress, { ...ref, step: 2 }), normal);
});

test("the completed first card describes an answer without claiming it was correct", () => {
  const html = renderToStaticMarkup(React.createElement(FirstQuestionStep, { lang: "en" }));
  assert.match(html, /bg-green-500/);
  assert.match(html, />1</);
  assert.match(html, /Answer your first question/);
  assert.match(html, /1\/1 answered · Free/);
  assert.match(html, />done</i);
  assert.doesNotMatch(html, /passed|correct|premium|<button|<a /i);
});

test("the save card shows on a question-first arrival too, on both dashboards", () => {
  const { readFileSync } = require("node:fs");
  const { join } = require("node:path");
  const read = (file) => readFileSync(join(__dirname, "..", file), "utf8");
  assert.match(read("components/exam/ExamDashboard.tsx"), /\{isGuest && \(\s*<GuestSaveCard/);
  assert.match(read("components/v2/DashboardV2.tsx"), /\{signedOut && \(\s*<GuestSaveCard/);
  assert.doesNotMatch(read("components/SiteHeader.tsx"), /data-first-answer-only/);
});
