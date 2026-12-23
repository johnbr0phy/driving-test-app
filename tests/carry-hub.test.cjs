// The concealed carry hub (/concealed-carry-practice-test, lib/examHubs.ts):
// it lists every carry test on the site, every figure in its table is one
// recorded in that exam's EXAM_FACTS (read on the official sources), and it
// is wired into the sitemap, llms.txt and the member landings.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { CONCEALED_CARRY_HUB, hubOfExam, hubByPath } = require("../lib/examHubs.ts");
const { EXAM_FACTS } = require("../lib/examFacts.ts");
const { TEST_CATALOG, getCatalogEntry, searchTests } = require("../lib/testCatalog.ts");
const { renderLlmsTxt, renderLlmsFullTxt } = require("../lib/llmsTxt.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");

const hub = CONCEALED_CARRY_HUB;
const ids = hub.rows.map((r) => r.examId);

test("the hub lists every US carry permit test in the catalog", () => {
  const carry = TEST_CATALOG.filter((t) => /concealed carry|license to carry|permit to carry|\bccw\b|\bltc\b/i.test(`${t.name} ${t.shortName}`)).map((t) => t.id);
  assert.ok(carry.length >= 6, "carry tests not found");
  assert.deepEqual(carry.filter((id) => !ids.includes(id)), []);
  for (const id of ids) {
    assert.ok(getCatalogEntry(id), `${id} is not in the catalog`);
    assert.ok(EXAM_FACTS[id], `${id} has no EXAM_FACTS`);
    assert.equal(hubOfExam(id), hub);
  }
  assert.equal(hubByPath(hub.path), hub);
});

test("every figure in the hub table is recorded in that exam's EXAM_FACTS", () => {
  const bad = [];
  for (const row of hub.rows) {
    const f = EXAM_FACTS[row.examId];
    const source = [f.answer, ...f.rows.map((r) => r.value)].join(" ");
    const cells = [row.questions, row.course, row.writtenPass, row.range].filter(Boolean).join(" ");
    for (const n of cells.match(/\d+(?:\.\d+)?/g) ?? []) {
      if (!new RegExp(`(^|\\D)${n}(\\D|$)`).test(source)) bad.push(`${row.examId}: ${n}`);
    }
  }
  assert.deepEqual(bad, []);
});

test("the hub page has no em dashes and keeps the landing copy rules", () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "app", "concealed-carry-practice-test", "page.tsx"), "utf8");
  assert.ok(!src.includes("—"), "em dash in the hub page");
  assert.ok(src.includes("Free to start, no account needed."));
  assert.match(src, /title = ["`]Free .*Practice Test/);
  assert.ok(!/guarantee|you will pass/i.test(src));
});

test("the hub is in the sitemap and llms.txt, and member landings link to it", async () => {
  const { buildSegment } = require("../lib/sitemaps.ts");
  const urls = (await buildSegment("exams")).map((e) => e.url);
  assert.ok(urls.includes(`${SITE_URL}${hub.path}`));
  assert.ok(renderLlmsTxt().includes(`${SITE_URL}${hub.path}`));
  assert.ok(renderLlmsFullTxt().includes(`${SITE_URL}${hub.path}`));
  const related = fs.readFileSync(path.join(__dirname, "..", "components", "exam", "ExamRelatedTests.tsx"), "utf8");
  assert.match(related, /hubOfExam\(examId\)/);
  for (const id of ids) {
    const landing = getCatalogEntry(id).href;
    const page = fs.readFileSync(path.join(__dirname, "..", "app", landing.slice(1), "page.tsx"), "utf8");
    assert.ok(page.includes(`<ExamRelatedTests examId="${id}"`), `${landing} does not render ExamRelatedTests`);
  }
});

test("site search still opens the state carry tests", () => {
  const top = (q) => searchTests(q)[0]?.id;
  assert.equal(top("texas license to carry"), "txltc");
  assert.equal(top("california ccw"), "caccw");
  assert.equal(top("illinois concealed carry"), "ilccl");
  assert.equal(top("nj permit to carry"), "njcarry");
  assert.equal(top("massachusetts ltc"), "maltc");
  assert.equal(top("ny concealed carry"), "nyccw");
  const generic = new Set(searchTests("concealed carry").map((t) => t.id));
  for (const id of ids) assert.ok(generic.has(id), `"concealed carry" does not find ${id}`);
});
