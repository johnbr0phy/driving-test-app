const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");
const React = global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
require("tsx/cjs");
const { getExamById } = require("../lib/exams.ts");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { getExamQuestions, installExamBank } = require("../lib/examData.ts");
const { shuffleQuestionOptions } = require("../lib/shuffleOptions.ts");
const { v1BankForAccess } = require("../lib/server/v1BankAccess.ts");
require("../lib/banks/nycfood.ts");

const exam = getExamById("nycfood");
const routes = getExamRoutes(exam.id);
const testNumber = routes.testIds[0];
const free = v1BankForAccess(exam, false);
const base = getExamQuestions(exam.id);
const available = free.questions.findIndex(q => q.question);
const withheld = free.questions.findIndex(q => !q.question);
const spanish = free.translations.es[available];
installExamBank(exam.id, free, false);
const t = k => k;
let session, status, lang, request, review, drill;
const stubs = {
  "next/navigation": { useRouter: () => ({}), useSearchParams: () => new URLSearchParams("test=1") },
  "next/link": () => null,
  "next/image": () => null,
  "@/contexts/LanguageContext": { useTranslation: () => ({ t }) },
  "@/hooks/useLocalizedExam": { useLocalizedExam: exam => ({ exam, routes, lang, ui: { testN: String } }) },
  "@/hooks/useExamTestParam": { useExamTestParam: () => testNumber },
  "@/hooks/useTestResults": { useTestResults: () => ({
    ready: true, t, displayTestNumber: routes.displayTestNumber,
    testSession: session, questions: session.questions, score: session.score, answers: { 0: session.answers[0].userAnswer },
  }) },
  "@/hooks/useExamLocks": { useExamLocks: () => ({}) },
  "@/hooks/useUpgradeFlow": { useUpgradeFlow: () => ({}) },
  "@/hooks/useWalletPreload": { useWalletPreload: () => null },
  "@/hooks/useHydration": { useHydration: () => true },
  "@/hooks/useCommunityStats": { useCommunityStats: () => ({}) },
  "@/store/useStore": { useStore: select => select({ completedTests: [session], hasPremiumAccess: () => false }) },
  "@/components/exam/useSharedExamRoute": { useQuestionBank: (route, mode) => {
    request = route && [route.kind, route.exam.id, mode];
    return status;
  } },
  "@/components/AccountLoadRetry": {},
  "@/components/PaywallModal": { PaywallModal: () => null },
  "@/components/results/ResultsHeroDebrief": { ResultsHeroDebrief: () => null },
  "@/components/results/ResultsDebriefBody": { ResultsDebriefBody: ({ results }) => { review = results; return null; } },
  "@/components/QuizRow": { QuizRow: props => { drill = props; return null; } },
};
let ExamResultsPage, ExamDrillPage;
const original = Module._load;
try {
  Module._load = function(id, ...args) {
    return Object.hasOwn(stubs, id) ? stubs[id] : original.call(this, id, ...args);
  };
  ({ ExamResultsPage } = require("../components/exam/ExamResultsPage.tsx"));
  ({ ExamDrillPage } = require("../components/exam/ExamDrillPage.tsx"));
} finally { Module._load = original; }

function render(question, bankStatus, language = "es", source = exam) {
  status = bankStatus;
  lang = language;
  const userAnswer = question.correctAnswer === "D" ? "A" : "D";
  review = drill = undefined;
  session = { testNumber, state: exam.stateCode, score: 0, questions: [question],
    answers: [{ questionId: question.questionId, userAnswer, isCorrect: false }] };
  const saved = structuredClone(session);
  for (const page of [ExamResultsPage, ExamDrillPage]) {
    request = "unset";
    renderToStaticMarkup(React.createElement(page, { exam: source }));
    assert.deepEqual(request, source === exam ? ["v1", exam.id, "optional"] : undefined);
  }
  assert.deepEqual(session, saved);
  assert.equal(review.testSession, session);
  assert.equal(review.score, 0);
  assert.equal(review.answers[0], userAnswer);
  const [display] = review.questions;
  assert.equal(display.correctAnswer, question.correctAnswer);
  assert.equal(drill.question, display.question);
  assert.deepEqual(drill.options, [display.optionA, display.optionB, display.optionC, display.optionD]);
  assert.equal(drill.correctAnswer, display["option" + question.correctAnswer]);
  return display;
}

test("review and misses follow the selected language without rewriting a shuffled attempt", () => {
  const saved = shuffleQuestionOptions(base[available]);
  const shown = render(saved, { ready: true });
  assert.equal(shown.question, spanish.question);
  assert.equal(shown.explanation, spanish.explanation);
  assert.deepEqual(drill.options, [...saved.optionOrder].map(k => spanish["option" + k]));
  assert.deepEqual(render(shown, { ready: true }, "en"), saved);
});

test("loading, offline, legacy and withheld rows keep their saved text", () => {
  const saved = shuffleQuestionOptions(base[available]);
  assert.equal(render(saved, { ready: false }), saved);
  assert.equal(render(saved, { ready: false, failed: true }), saved);
  assert.equal(render(base[available], { ready: true }), base[available]);
  const denied = shuffleQuestionOptions(base[withheld]);
  assert.equal(render(denied, { ready: true }), denied);
});

test("single-language results and drills request no bank", () => {
  const saved = shuffleQuestionOptions(base[available]);
  assert.equal(render(saved, { ready: true }, "en", getExamById("htl")), saved);
});
