require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { createT, LANGUAGES } = require("../i18n/index.ts");
const { quizOwnerName } = require("../i18n/quizOwner.ts");
const { quizPlayCopy, quizJoinError } = require("../i18n/quizPlay.ts");
const { quizEngineQuestions, quizPracticeSets } = require("../lib/quizzes.ts");

global.React = React;
let language;
const filename = require.resolve("../contexts/LanguageContext");
require.cache[filename] = { filename, id: filename, loaded: true, exports: {
  useTranslation: () => ({ language, englishLocale: "en-US", t: createT(language) }),
} };
const { QuizLandingContent } = require("../components/quiz/QuizLanding.tsx");
const { QuizStates } = require("../components/quiz/QuizLoader.tsx");

function render(component, props) {
  return renderToStaticMarkup(React.createElement(component, props)).replaceAll("&#x27;", "'");
}

const quiz = {
  code: "ABC234", title: "Custom title", ownerName: "Author", passPct: 80,
  visibility: "class", className: "Biology",
  questions: [{ id: "q1", question: "Custom question?", options: ["A", "B", "C", "D"], topic: "Topic X" }],
};

test("shared quizzes use the interface language without changing the author's content", () => {
  for (const { code } of LANGUAGES) {
    language = code;
    const c = quizPlayCopy(code);
    const landing = render(QuizLandingContent, { quiz, language });
    for (const phrase of [c.sample, c.intro(c.count(1)), c.ways, c.classOnly, c.disclaimer,
      createT(code)("common.startPracticing"), quiz.title, quiz.className, "Custom question?", "Topic X"]) {
      assert.ok(landing.includes(phrase), code + " " + phrase);
    }
    const locked = { teacherName: "Teacher", title: quiz.title };
    const gate = render(QuizStates, { code: quiz.code, state: { status: "class", locked } });
    for (const phrase of [c.classIntro("Teacher"), c.join, c.knownAs, c.classCode]) {
      assert.ok(gate.includes(phrase), code + " " + phrase);
    }
    assert.equal(quizJoinError(new Error("Enter the 5-character class code"), c, quiz.code), c.needCode);
    assert.equal(quizJoinError(new Error("Raw API failure"), c, quiz.code), c.joinFailed);
    assert.ok(render(QuizStates, { code: quiz.code, state: { status: "missing" } }).includes(c.missing(quiz.code)));
    if (language !== "en") {
      assert.doesNotMatch(landing + gate, /Three ways to learn|Join and start|Your name|Free to play/);
    }
  }
  assert.match(render(QuizLandingContent, { quiz, englishLocale: "en-GB" }), /Start practising/);
});

test("localizing generated practice sets preserves creator topics and question membership", () => {
  const c = quizPlayCopy("hu");
  const labels = { practice: "Gyakorlás", general: c.general, setLabel: c.setLabel };
  const questions = Array.from({ length: 30 }, (_, i) => ({ id: String(i) }));
  assert.equal(quizPracticeSets(questions, labels)[0].name, c.setLabel(1));
  const mixed = questions.map((q, i) => i < 15 ? { ...q, topic: "Set 1" } : q);
  const localized = quizPracticeSets(mixed, labels);
  assert.deepEqual(localized.map(s => s.name), ["Set 1", c.general]);
  assert.deepEqual(localized.map(s => s.ids), quizPracticeSets(mixed).map(s => s.ids));
});

test("only generated author names and missing explanations are localized", () => {
  const generated = "A Tigertest member";
  const named = "A Tigertest member 2";
  const question = { ...quiz.questions[0], correctIndex: 1, explanation: "" };
  const authored = { ...question, id: "q2", explanation: "The answer is B." };
  for (const { code } of LANGUAGES) {
    language = code;
    const label = createT(code)("stats.correctAnswer");
    const [blank, filled] = quizEngineQuestions({ ...quiz, questions: [question, authored] }, label);
    assert.equal(blank.explanation, label + ": B", code);
    assert.equal(filled.explanation, authored.explanation, code);
    const byline = ownerName => render(QuizLandingContent, { quiz: { ...quiz, ownerName }, language });
    assert.ok(byline(named).includes(named), code);
    const fallback = byline(generated);
    assert.ok(fallback.includes(quizOwnerName(generated, code)), code);
    if (code !== "en") assert.ok(!fallback.includes(generated), code);
  }
});
