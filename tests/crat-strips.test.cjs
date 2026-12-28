require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { SIGN_BY_QUESTION_ID, SIGN_CREDITS, SIGN_DESCRIPTIONS, signCreditText, signImagePath } = require("../lib/signImages.ts");

const root = path.join(__dirname, "..");
const bank = new Map(require("../data/crat-questions.json").map((q) => [q.questionId, q]));
const strips = require("../tools/next100/crat/strips.json");
const ids = Object.keys(SIGN_BY_QUESTION_ID).filter((id) => id.startsWith("CRAT-"));

test("every CRAT strip has a question, a file and a description, and no file is left over", () => {
  assert.deepEqual(ids.slice().sort(), Object.keys(strips).sort());
  const files = fs.readdirSync(path.join(root, "public/signs/ecg")).sort();
  assert.deepEqual(files, ids.map((id) => `${id.toLowerCase()}.svg`).sort());
  for (const id of ids) {
    assert.ok(bank.has(id), id);
    assert.equal(SIGN_BY_QUESTION_ID[id], strips[id].file);
    const svg = fs.readFileSync(path.join(root, "public", signImagePath(strips[id].file)), "utf8");
    assert.match(svg, /viewBox="0 0 1200 360"/); // 6 s at 25 mm/s, 8 units a small box
    assert.doesNotMatch(svg, /<script|<image|<text|<title|href=|url\(/i);
    assert.ok(SIGN_DESCRIPTIONS[strips[id].file]?.length > 40, id);
  }
});

test("the description, the credit and the question never give the answer away", () => {
  for (const id of ids) {
    const q = bank.get(id);
    const key = q[`option${q.correctAnswer}`].toLowerCase();
    const shown = `${q.question} ${SIGN_DESCRIPTIONS[strips[id].file]} ${signCreditText(strips[id].file) ?? ""}`.toLowerCase();
    assert.ok(!shown.includes(key), `${id} shows its key "${key}"`);
  }
});

test("recordings are credited and drawings are not", () => {
  for (const id of ids) {
    const credit = SIGN_CREDITS[strips[id].file];
    if (strips[id].kind === "drawn") { assert.equal(credit, undefined, id); continue; }
    assert.equal(credit.licence, strips[id].database === "ptb-xl" ? "CC BY 4.0" : "ODC-By 1.0", id);
  }
  const landing = fs.readFileSync(path.join(root, "app/crat-practice-test/page.tsx"), "utf8");
  assert.match(landing, /id="strip-credits"/);
  for (const db of new Set(Object.values(strips).map((s) => s.database).filter(Boolean))) assert.ok(landing.includes(`physionet.org/content/${db}/`), db);
  const drawn = Object.values(strips).filter((s) => s.kind === "drawn").length;
  assert.ok(landing.includes(`${ids.length} show a 6-second`) && landing.includes(`other ${drawn} are drawn`) && landing.includes(`${ids.length - drawn} strips come from`));
});

test("a strip opens in the panel of a review row, not inside the clickable header", () => {
  const previous = globalThis.React;
  globalThis.React = React;
  try {
    const { QuestionImage } = require("../components/QuestionImage.tsx");
    const html = renderToStaticMarkup(React.createElement(QuestionImage, { questionId: ids[0] }));
    assert.match(html, /data-ecg-strip/);
    assert.match(html, /aria-label="Enlarge the strip\. /);
  } finally {
    if (previous === undefined) delete globalThis.React; else globalThis.React = previous;
  }
  const row = fs.readFileSync(path.join(root, "components/QuizRow.tsx"), "utf8");
  assert.match(row, /media=\{wideMedia \? undefined : media\}/);
});
