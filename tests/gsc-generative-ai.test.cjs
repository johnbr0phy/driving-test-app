// Google AI Overviews and AI Mode in the weekly Search Console report (lib/gscGenerativeAi.ts).
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { generativeAiBody, generativeAiResult, generativeAiSection } = require("../lib/gscGenerativeAi.ts");

const short = (u) => u.replace(/^https:\/\/www\.tigertest\.io/, "") || "/";

test("asks for the generative AI scope and never groups by query", () => {
  const body = generativeAiBody("2026-11-01", "2026-11-28", ["page"]);
  assert.equal(body.scope, "generativeAi");
  assert.equal(body.type, "web");
  assert.deepEqual(body.dimensions, ["page"]);
});

test("no rows, or no impressions, is empty, not an error", () => {
  assert.deepEqual(generativeAiResult([], [], []), { status: "empty" });
  assert.deepEqual(generativeAiResult([{ clicks: 0, impressions: 0, ctr: 0 }], [], []), { status: "empty" });
  const L = generativeAiSection({ status: "empty" }, short).join("\n");
  assert.match(L, /no AI Overviews or AI Mode data/);
  assert.doesNotMatch(L, /error/);
});

test("an API error is reported in the section, apart from empty data", () => {
  const L = generativeAiSection({ status: "error", error: "400 bad request" }, short).join("\n");
  assert.match(L, /Not available this run/);
  assert.match(L, /400 bad request/);
});

test("data gives totals and the top pages by impressions", () => {
  const ai = generativeAiResult(
    [{ clicks: 12, impressions: 900, ctr: 12 / 900 }],
    [{ clicks: 5, impressions: 400, ctr: 5 / 400 }],
    [
      { keys: ["https://www.tigertest.io/a-practice-test"], clicks: 1, impressions: 100, ctr: 0.01 },
      { keys: ["https://www.tigertest.io/b-practice-test"], clicks: 9, impressions: 700, ctr: 9 / 700 },
    ]
  );
  assert.equal(ai.status, "ok");
  assert.equal(ai.pages[0].page, "https://www.tigertest.io/b-practice-test");
  const L = generativeAiSection(ai, short).join("\n");
  assert.match(L, /\*\*12 clicks\*\*, 900 impressions/);
  assert.match(L, /\| \/b-practice-test \| 700 \| 9 \|/);
  assert.match(L, /not extra traffic/);
});

test("the report runs the section inside a try, so an error never fails the run", () => {
  const src = fs.readFileSync(path.join(__dirname, "../scripts/gsc-report.ts"), "utf8");
  assert.match(src, /async function generativeAi\([\s\S]*?try \{[\s\S]*?catch \(e\) \{[\s\S]*?status: "error"/);
  assert.match(src, /generativeAiSection\(ai, shortHost\)/);
});
