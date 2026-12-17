require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { ExplanationDiagram } = require("../components/ExplanationDiagram.tsx");
const keys = require("../tools/next100/ukmrcsa/keysources.json");
const bank = require("../data/surgical-membership-part-a-questions.json");

function render(questionId) {
  return renderToStaticMarkup(React.createElement(ExplanationDiagram, { questionId }));
}

test("the four surgical anatomy diagrams follow their source facts", () => {
  const assets = new Map([
    ["F001", "aortic-arch"],
    ["F005", "abdominal-wall"],
    ["F026", "medial-knee"],
    ["F041", "central-sulcus"],
  ]);
  const seen = new Set();
  for (const { questionId } of bank) {
    const file = assets.get(keys[questionId].split(" ")[0]);
    const html = render(questionId);
    if (!file) {
      assert.equal(html, "");
      continue;
    }
    assert.ok(html.includes(`src="/anatomy/${file}.svg"`));
    assert.match(html, /alt="[^"]{60,}"/);
    const source = fs.readFileSync(path.join(__dirname, "..", "public", "anatomy", file + ".svg"), "utf8");
    assert.match(source, /viewBox="0 0 360 312"/);
    assert.doesNotMatch(source, /<script|<foreignObject|href="(?!#)/i);
    seen.add(file);
  }
  assert.deepEqual(seen, new Set(assets.values()));
  assert.equal(render("ANOTHER-BANK-001"), "");
});
