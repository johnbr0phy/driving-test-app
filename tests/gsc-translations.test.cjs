require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { inspectionSample, translationReport, translationSection, translationTargets } = require("../lib/gscTranslations.ts");

test("the NYC pilot has four translated pages, its English comparison and all prior registry translations", () => {
  const targets = translationTargets();
  assert.deepEqual(targets.filter(t => t.kind === "pilot").map(t => t.lang).sort(), ["bn", "es", "ru", "zh"]);
  assert.deepEqual(targets.filter(t => t.kind === "base"), [
    { kind: "base", examId: "nycfood", lang: "en", path: "/nyc-food-protection-practice-test" }
  ]);
  assert.equal(targets.filter(t => t.kind === "existing").length, 23);
  assert.equal(new Set(targets.map(t => t.path)).size, targets.length);
  const held = targets[0].path;
  assert.ok(!translationTargets([held]).some(t => t.path === held));
});

test("inspection prioritizes live translations without duplicates or more quota", () => {
  const live = new Set(["es", "en", "other"]);
  const sample = n => inspectionSample(["es", "ru", "en"], live, ["other", "en"], n);
  assert.deepEqual(sample(0), []);
  assert.deepEqual(sample(2), ["es", "en"]);
  assert.deepEqual(sample(10), ["es", "en", "other"]);
});

test("exact URL metrics keep zero clicks, missing periods and Google's selected canonical separate", () => {
  const site = "https://example.com";
  const targets = translationTargets().slice(0, 2);
  const [first, second] = targets.map(t => site + t.path);
  const periods = { start: "2026-02-01", end: "2026-02-28", prevStart: "2026-01-04", prevEnd: "2026-01-31" };
  const zero = { clicks: 0, impressions: 7, ctr: 0, position: 14.1 };
  const one = { clicks: 1, impressions: 4, ctr: 0.25, position: 3 };
  const report = translationReport(periods, site, targets,
    [{ keys: [first], ...zero }, { keys: [second + "?extra"], ...one }],
    [{ keys: [second], ...one }],
    new Map([[first, { verdict: "PASS", canonical: second }]]));
  const [a, b] = report.pages;
  assert.deepEqual(a.current, zero);
  assert.equal(a.previous, null);
  assert.deepEqual(b.previous, one);
  assert.equal(b.current, null);
  assert.equal(b.verdict, undefined);
  assert.equal(a.canonical, second);
  assert.deepEqual(JSON.parse(JSON.stringify(report)), report);
  const md = translationSection(report).join("\n");
  assert.ok(md.includes("0 / 7 / 0.0% / 14.1 | No row | PASS | " + second));
  assert.ok(md.includes("No row | 1 / 4 / 25.0% / 3.0 | No result"));
});
