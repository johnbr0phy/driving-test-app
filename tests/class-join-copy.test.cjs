require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { LANGUAGES } = require("../i18n/index.ts");
const { classJoinCopy, classJoinError } = require("../i18n/classJoin.ts");
const { classBannerCopy } = require("../i18n/classBanner.tsx");

global.React = React;
let language, englishLocale;
function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}

mock("../contexts/LanguageContext", { useTranslation: () => ({ language, englishLocale }) });
mock("../hooks/useClassMemberships", {
  useClassMemberships: () => [
    { code: "K7M2P", examId: "dmv", name: "Ava", className: "Room 7", teacherName: "Sam" },
    { code: "MK8TP", examId: "sat", name: "Ava", className: "Room 8", teacherName: "Lee" },
  ],
});
mock("../lib/classProgress", { leaveClass: () => {} });
const { ClassBanner } = require("../components/exam/ClassBanner.tsx");

test("class join, progress reset warning, sharing and leave messages keep their details in every language", () => {
  for (const { code } of LANGUAGES) {
    language = code;
    englishLocale = "en-US";
    const c = classJoinCopy(code, englishLocale);
    for (const value of Object.values(c)) {
      if (typeof value === "string") assert.ok(value.trim(), code);
    }
    if (code !== "en") {
      assert.notEqual(c.join, "Join your class", code);
      assert.notEqual(c.start, "Start practicing", code);
    }
    assert.match(c.missing("K7M2P"), /K7M2P/);
    assert.match(c.checkLink, /\/c\//);
    assert.match(c.sharing("Sam"), /Sam/);
    assert.match(c.practice("DMV"), /DMV/);
    const warning = c.stateWarning("Idaho", "Nevada");
    for (const detail of ["Idaho", "Nevada", "DMV"]) assert.ok(warning.includes(detail), code);
    assert.match(c.keepState("Nevada"), /Nevada/);
    assert.match(c.switchState("Idaho"), /Idaho/);

    const b = classBannerCopy(code, englishLocale);
    const markup = renderToStaticMarkup(React.createElement(ClassBanner, { examId: "dmv" }));
    const prompt = b.confirmLeave("Room 7", "Sam");
    for (const detail of ["Room 7", "Sam"]) {
      assert.ok(markup.includes(detail), code);
      assert.ok(prompt.includes(detail), code);
    }
    assert.ok(markup.includes(`aria-label="${b.leaveLabel("Room 7")}"`), code);
    assert.match(markup, /<strong>Ava<\/strong>/);
    assert.doesNotMatch(markup, /Room 8|undefined/);
  }
});

test("join errors use the selected language, including unexpected network errors", () => {
  const hu = classJoinCopy("hu", "en-US");
  assert.equal(hu[classJoinError(new Error("Enter your name"))], "Írd be a neved");
  assert.equal(hu[classJoinError(new Error("This class is full"))], "Az osztály betelt");
  assert.equal(classJoinError(new Error("No such class")), "missing");
  assert.equal(hu[classJoinError(new TypeError("Failed to fetch"))], hu.failed);
});

test("class membership follows the page's English spelling", () => {
  language = "en";
  englishLocale = "en-GB";
  assert.equal(classJoinCopy(language, englishLocale).resume, "Continue practising");
  assert.match(renderToStaticMarkup(React.createElement(ClassBanner, { examId: "dmv" })), /Practising as/);
});
