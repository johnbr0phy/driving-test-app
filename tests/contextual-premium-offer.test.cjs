require("tsx/cjs");
const assert = require("node:assert/strict");
const test = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { ContextualPremiumOffer } = require("../components/ContextualPremiumOffer.tsx");
const { getSiteTigerAsset, getTigerAsset } = require("../lib/tigerAssets.ts");
const { QUIZ_LIMITS } = require("../lib/quizzes.ts");

// The app uses Next's automatic JSX transform. tsx's standalone test runner
// compiles this project's "jsx: preserve" to classic JSX.
global.React = React;
function render(context) {
  return renderToStaticMarkup(React.createElement(ContextualPremiumOffer, {
    context, onUpgrade: async () => {}, onClose: () => {},
  }));
}

test("the offer inherits the enclosing exam palette for checkout, preview and exit", () => {
  const markup = render({ kind: "test", examId: "ccat", title: "CCAT Practice Test 2" });
  assert.match(markup, /<header[^>]*bg-brand-light/);
  assert.match(markup, /<button[^>]*text-brand-dark[^>]*>Try a free question/);
  assert.match(markup, /<button[^>]*bg-brand [^>]*text-brand-foreground[^>]*>Unlock Premium/);
  assert.match(markup, /<button[^>]*text-brand-dark[^>]*>Not now/);
  assert.doesNotMatch(markup, /data-theme=|--brand:/);
  assert.ok(decodeURIComponent(markup).includes(getTigerAsset("ccat", 1)));
});

test("state exams use their family's mascot, and a quiz with no origin uses the site mascot", () => {
  const state = render({ kind: "drill", examId: "realestate-ca", title: "California real estate" });
  const quiz = render({ kind: "quiz", title: "Create more quizzes" });
  assert.ok(decodeURIComponent(state).includes(getTigerAsset("realestate", 1)));
  assert.ok(decodeURIComponent(quiz).includes(getSiteTigerAsset(1)));
  assert.match(quiz, /Compare quiz limits/);
  assert.doesNotMatch(quiz, /Example stats/);
  for (const field of ["quizzes", "questions"]) {
    assert.ok(quiz.includes(`<td>${QUIZ_LIMITS.free[field]}</td><td>${QUIZ_LIMITS.premium[field]}</td>`));
  }
});

test("stats distinguish the learner's real history, community performance and illustrative data", () => {
  const context = { kind: "stats", examId: "cscs", title: "Question stats" };
  const stat = { label: "Working at height", correct: 7, total: 10 };
  assert.match(render({ ...context, stat }), /From your practice.+Working at height.+7 of 10 answers correct/);
  assert.match(render({ ...context, stat: { ...stat, community: true } }), /Across learners on this exam/);
  assert.match(render(context), /Example stats/);
  assert.match(render({ ...context, stat: { ...stat, total: 0 } }), /Example stats/);
});
