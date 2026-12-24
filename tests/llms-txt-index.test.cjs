require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { renderLlmsTxt, renderLlmsFullTxt } = require("../lib/llmsTxt.ts");
const { batches } = require("../lib/spanishRelease.json");
const { isHeld, publishedBatches } = require("../lib/indexHold.ts");
const { TEST_CATALOG } = require("../lib/testCatalog.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");
const { stateBankTotal } = require("../lib/exams.ts");
const { STATE_FAMILIES, stateLandingPath, stateVariants } = require("../lib/stateLandings.ts");

// Many AI fetchers read only about the first 100 KB of a page. llms.txt is
// far longer, so every landing must be linked inside that window.
test("every test's landing is linked in the first 100 KB of llms.txt", () => {
  const head = Buffer.from(renderLlmsTxt()).subarray(0, 100_000).toString();
  const missing = TEST_CATALOG.filter((t) => !head.includes(`(${SITE_URL}${t.href})`) && !head.includes(`${SITE_URL}${t.href}\n`)).map((t) => t.id);
  assert.deepEqual(missing, []);
});

test("both llms files link released Spanish national, state and v2 pages and omit later batches", () => {
  for (const render of [renderLlmsTxt, renderLlmsFullTxt]) {
    const text = render();
    for (const [index, paths] of batches.entries()) {
      for (const path of paths) {
        assert.equal(text.includes(`](${SITE_URL}${path})`), index < publishedBatches, `${render.name} ${path}`);
      }
    }
  }
});

test("a state whose bank is larger than its full-length exam is listed with the whole bank", () => {
  const lines = renderLlmsTxt().split("\n");
  for (const exam of STATE_FAMILIES.flatMap(stateVariants).filter((e) => e.statePracticeCount && !e.statePapers && !e.theoryProvider && !isHeld(stateLandingPath(e)))) {
    const line = lines.find((l) => l.startsWith("- [") && l.includes(`](${SITE_URL}${stateLandingPath(exam)}): `));
    assert.ok(line.includes(`: ${stateBankTotal(exam)} questions checked against `), exam.id);
    assert.equal(line.includes(`that cover them all and ${exam.statePapers ? 'combined practice' : 'a main practice test'} of ${exam.questionsPerTest} `), !!exam.stateBank, exam.id);
  }
});
