require("tsx/cjs");
require.extensions[".css"] = () => {};
const test = require("node:test");
const assert = require("node:assert/strict");
global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { parse } = require("next/dist/compiled/node-html-parser");
const { LANGUAGES, createT } = require("../i18n/index.ts");
const { teachExamCopy } = require("../i18n/teachExam.ts");

function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}

let language;
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, t: createT(language) }),
});
// Next resolves the extensionless dynamic imports. Load the same two real
// banks through tsx so both sample renderers are covered in Node.
mock("../lib/examBankLoader", {
  loadExamBank: async ({ kind, exam }) => require(`../lib/${kind === "v2" ? "v2/" : ""}banks/${exam.id}.ts`),
});
const { default: page } = require("../app/teach/[exam]/page.tsx");
const { ExamClassFaq, classFaqJsonLd } = require("../components/exam/ExamClassFaq.tsx");

for (const exam of ["cna", "ged"]) {
  test(`instructor page for ${exam} follows the interface language and keeps sample questions`, async () => {
    const tree = await page({ params: Promise.resolve({ exam }) });
    for (const { code } of LANGUAGES) {
      language = code;
      const root = parse(renderToStaticMarkup(tree));
      const jsonLd = root.querySelector('script[type="application/ld+json"]');
      const schema = JSON.parse(jsonLd.rawText)["@graph"];
      jsonLd.remove();
      const body = root.textContent;
      const name = exam.toUpperCase();
      assert.ok(root.querySelector("#class-questions"), code);
      assert.ok(body.includes(code === "en" ? "Answer:" : createT(code)("stats.correctAnswer") + ":"), code);
      assert.equal(root.querySelectorAll(`a[href="/teach/new?exam=${exam}"]`).length, 2, code);
      assert.ok(root.querySelector(`a[href="/${exam}-practice-test"]`), code);
      assert.ok(root.querySelector("h1").textContent.includes(name), code);
      assert.doesNotMatch(body, /undefined|NaN|\[object Object\]/, code);
      if (code === "en") {
        for (const f of schema.find(item => item["@type"] === "FAQPage").mainEntity) {
          assert.ok(body.includes(f.name) && body.includes(f.acceptedAnswer.text));
        }
      } else {
        assert.doesNotMatch(body, /For instructors|How a class works|Create a free|Questions teachers ask|What do I see as the teacher|questions your class will practice/, code);
      }
    }
  });
}

test("the exam landing FAQ keeps its teacher link and the English structured answer", () => {
  for (const { code } of LANGUAGES) {
    language = code;
    const faq = parse(renderToStaticMarkup(React.createElement(ExamClassFaq, { examId: "cna" })));
    assert.ok(faq.querySelector('a[href="/teach/cna"]'), code);
    if (code === "en") {
      assert.ok(faq.textContent.includes(classFaqJsonLd("cna").acceptedAnswer.text));
    } else {
      assert.doesNotMatch(faq.textContent, /I teach|Yes, for free|Make a class at/);
    }
  }
});

test("instructor pages without facts or topics use a localized outline", () => {
  for (const { code } of LANGUAGES) {
    const c = teachExamCopy(code, { label: "Test", name: "Test", questions: 2200, sampleCount: 0, topics: [] });
    assert.doesNotMatch(JSON.stringify(c), /undefined|NaN|\(\)/);
    if (code !== "en") assert.doesNotMatch(c.study, /the exam's published outline/);
  }
});
