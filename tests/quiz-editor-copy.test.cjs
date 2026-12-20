require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { LANGUAGES, createT } = require("../i18n/index.ts");
const { quizEditorCopy } = require("../i18n/quizEditor.ts");
const { validateQuizQuestion, quizAudienceLabel } = require("../lib/quizzes.ts");

global.React = React;
let language;
function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}
mock("next/navigation", { useRouter: () => ({}) });
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, englishLocale: "en-US", t: createT(language) }),
});
mock("../contexts/AuthContext", { useAuth: () => ({ user: null }) });
mock("../hooks/useIsPremium", { useIsPremium: () => ({ isPremium: false }) });
const { QuizEditor } = require("../components/quiz/create/QuizEditor");
const { QuizLibrary } = require("../components/quiz/create/QuizLibrary");
const { useTeachCopy } = require("../components/teach/useTeachCopy");
const { QuizRow } = require("../components/QuizRow");

function render(component, props) {
  return renderToStaticMarkup(React.createElement(component, props)).replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
}

test("quiz editor, sharing controls and library follow every UI language while preserving authored content", () => {
  const question = { question: "Authored question", options: ["A", "B", "C", "D"], correctIndex: 0 };
  const quiz = { code: "ABC234", title: "A&B", ownerName: "Author", topics: [], questionCount: 1, plays: 1, featured: true };
  for (const { code } of LANGUAGES) {
    language = code;
    const c = quizEditorCopy[code];
    const teach = useTeachCopy();
    const initial = { ...quiz, description: "", visibility: "public", passPct: 80, questions: [question] };
    const editor = render(QuizEditor, { mode: "edit", initial });
    const library = render(QuizLibrary, { quizzes: [quiz] });
    for (const phrase of [c.editQuiz, c.access, c.myClass, c.publicHint, c.questionNumber(1),
      c.moveUp(1), c.correctOption("B"), c.saveChanges, "Authored question", "A&B"]) {
      assert.ok(editor.includes(phrase), code + ": " + phrase);
    }
    for (const phrase of [c.libraryTitle, c.searchAria, c.makeYourOwn, c.featured, "A&B", "Author"]) {
      assert.ok(library.includes(phrase), code + ": " + phrase);
    }
    assert.ok(render(QuizLibrary, { quizzes: [] }).includes(c.libraryEmptyHint));
    if (code !== "en") {
      const unnamed = render(QuizLibrary, { quizzes: [{ ...quiz, ownerName: "A Tigertest member" }] });
      assert.doesNotMatch(unnamed, /A Tigertest member/);
    }
    assert.equal(quizAudienceLabel({ visibility: "class", className: "A&B" }, teach), teach.audClassOnly("A&B"));
    assert.equal(quizAudienceLabel({ visibility: "private" }, teach), teach.audOnlyMe);
    const row = render(QuizRow, {
      ...question, chipValue: "1", chipLabel: teach.chipMissed, correctAnswer: "A",
      optionPicks: [0, 3, 0, 0], revealAnswer: true, expanded: true,
    });
    assert.ok(row.includes(createT(code)("stats.correctAnswer")));
    if (code !== "en") {
      assert.doesNotMatch(row, /3 picked/);
      assert.doesNotMatch(editor, /Who can play|Duplicate question|Save changes/);
      assert.doesNotMatch(library, /Practice tests made by Tigertest members/);
    }
  }
});

test("each question validation failure provides a localizable reason and keeps its API message", () => {
  const valid = { question: "Stem", options: ["A", "B", "C", "D"], correctIndex: 0 };
  for (const [patch, reason] of [
    [{ question: "" }, "emptyQuestion"], [{ options: [] }, "invalidOptions"],
    [{ options: ["A", "B", "C", ""] }, "invalidOptions"],
    [{ options: ["A", "B", "C", "a"] }, "duplicateOptions"], [{ correctIndex: -1 }, "missingAnswer"],
  ]) {
    const result = validateQuizQuestion({ ...valid, ...patch });
    assert.equal(result.ok, false);
    assert.ok(result.error);
    assert.equal(result.reason, reason);
    for (const { code } of LANGUAGES) assert.ok(quizEditorCopy[code][reason].trim());
  }
});
