require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { createT, LANGUAGES } = require("../i18n/index.ts");
const { quizReportCopy } = require("../i18n/quizReport.ts");
const { teachEn } = require("../components/teach/teachCopy.ts");
const { TRANSLATED_TEACH_COPY } = require("../components/teach/copy/index.ts");

global.React = React;
let language;
function mock(path, exports) {
  const filename = require.resolve(path);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}
mock("../contexts/AuthContext", {});
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, englishLocale: "en-US", t: createT(language) }),
});
// Expose the selected player's detail without a browser portal.
const inline = ({ children }) => children;
mock("../components/ui/dialog", {
  Dialog: ({ children, open }) => open ? children : null,
  DialogContent: inline, DialogHeader: inline, DialogTitle: inline, DialogDescription: inline,
});
const { QuizReportView } = require("../components/quiz/QuizReport.tsx");
const { StudentDetail } = require("../components/teach/StudentDetail.tsx");

const topic = { key: "general", label: "General", answered: 10, correct: 7, othersPct: 45, judged: true };
const student = {
  name: "Player A", lastActive: null, answered: 10, correct: 7, testsTaken: 0,
  detail: { topics: [topic], focus: [], missed: [], tests: [] },
};
const report = {
  name: "Custom title", plays: 12, memberCount: 1, answered: 12345, correct: 7, passedATest: 0,
  passPct: 70, topics: [topic], students: [student],
  questions: [{ questionId: "ABC234-q1", question: "Custom question", topic: "General",
    options: ["Yes", "No"], answer: "Yes", answered: 2, missed: 1, picks: [0, 1] }],
};

function render(component, props) {
  return renderToStaticMarkup(React.createElement(component, props)).replaceAll("&#x27;", "'");
}

test("quiz report states, shared controls and player details follow the interface language", () => {
  for (const { code } of LANGUAGES) {
    language = code;
    const q = quizReportCopy[code];
    const c = code === "en" ? teachEn : TRANSLATED_TEACH_COPY[code];
    assert.deepEqual(Object.keys(q).sort(), Object.keys(quizReportCopy.en).sort());
    for (const key of ["loading", "noAccess", "notFound", "signIn", "loadFailed"]) {
      const html = render(QuizReportView, { code: "ABC234", report: null, error: key === "loading" ? null : key });
      assert.ok(html.includes(q[key]), code + " " + key);
    }
    const empty = render(QuizReportView, { code: "ABC234", report: { ...report, memberCount: 0 } });
    assert.ok(empty.includes(q.empty) && empty.includes(q.emptyHint), code);
    const html = render(QuizReportView, { code: "ABC234", report });
    for (const text of [q.players, q.answeredByPlayers(1), q.back, q.general, q.footer("ABC234"),
      c.refresh, c.copyLink, c.colLastActive, c.notStarted, c.mostMissed, c.rightOfAnswered(7, 10),
      report.name, report.questions[0].question, report.answered.toLocaleString(c.locale)]) {
      assert.ok(html.includes(text), code + " " + text);
    }
    const detail = render(StudentDetail, { student, report, quiz: q });
    assert.ok(detail.includes(c.needsHelpWith) && detail.includes(q.others + " 45%"), code);
    assert.ok(!detail.includes(c.classPct(45)), code);
  }
});
