require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { QuestionImage } = require("../components/QuestionImage.tsx");
const { getSignIdForQuestion, signImagePath } = require("../lib/signImages.ts");

function render(questionId) {
  // The tsx test loader compiles JSX with the classic React runtime.
  const previousReact = globalThis.React;
  globalThis.React = React;
  try {
    return renderToStaticMarkup(React.createElement(QuestionImage, { questionId }));
  } finally {
    if (previousReact === undefined) delete globalThis.React;
    else globalThis.React = previousReact;
  }
}

function checkFigures(bank, sources, drawings) {
  const seen = new Set();
  for (const { questionId, question } of bank) {
    const source = sources[questionId].split(" ")[0];
    const html = render(questionId);
    if (!drawings.has(source)) {
      assert.equal(html, "");
      continue;
    }
    const [asset, ...values] = drawings.get(source);
    const file = signImagePath(getSignIdForQuestion(questionId));
    assert.equal(file, `/signs/engineering/${asset}.svg`);
    assert.ok(html.includes(`src="${file}"`));
    const alt = html.match(/alt="([^"]+)"/)[1];
    const svg = fs.readFileSync(path.join(__dirname, "..", "public", file), "utf8");
    assert.match(svg, /viewBox="0 0 360 208"/);
    assert.doesNotMatch(svg, /<script|<image|<foreignObject|href=|url\(/i);
    for (const value of values) {
      assert.ok(question.includes(value), `${questionId} needs ${value} in its text`);
      assert.ok(alt.includes(value), `${questionId} needs ${value} in its description`);
      assert.ok(svg.replaceAll("−", "-").includes(value), `${asset} needs ${value}`);
    }
    seen.add(source);
  }
  assert.deepEqual(seen, new Set(drawings.keys()));
}

test("civil engineering diagrams match the loads and dimensions in their source items", () => {
  checkFigures(
    require("../data/civil-engineers-licensure-questions.json"),
    require("../tools/next100/phce/keysources.json"),
    new Map([
      ["F001", ["partial-load", "12 m", "9 kN/m", "2 m", "6 m"]],
      ["F022", ["axial-step", "800 mm²", "30 MPa", "500 mm²"]],
      ["F038", ["inclined-pull", "600 N", "200 N", "30°", "0.4"]],
      ["F059", ["moving-load", "45 kN", "5 m", "9 m", "15 m"]],
    ])
  );
});

test("surveying diagrams preserve the measurements from the question", () => {
  checkFigures(
    require("../data/fundamentals-of-surveying-questions.json"),
    require("../tools/next100/nceesfs/keysources.json"),
    new Map([
      ["F127", ["upright-rods", "82.400 m", "1.735 m", "2.180 m"]],
      ["F139", ["crest-profile", "200 m", "+3%", "-1%", "60 m"]],
      ["F148", ["stake-chord", "75 m", "48°"]],
      ["F152", ["boundary-point", "(120, 340)", "(200, 280)", "30%"]],
    ])
  );
});
