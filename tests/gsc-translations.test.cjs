require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { hiddenSpanishPaths } = require("./fixtures/spanish-switch.cjs");
const hidden = hiddenSpanishPaths();
const { TRANSLATED_RELEASES } = require("../lib/translatedReleases.ts");
const { inspectionSample, liveTranslationTargets, translationReport, translationSection, translationTargets } = require("../lib/gscTranslations.ts");

test("the NYC pilot has four translated pages, its English comparison and all prior registry translations", () => {
  const targets = translationTargets();
  assert.deepEqual(targets.filter(t => t.kind === "pilot").map(t => t.lang).sort(), ["bn", "es", "ru", "zh"]);
  assert.deepEqual(targets.filter(t => t.kind === "base"), [
    { kind: "base", examId: "nycfood", lang: "en", path: "/nyc-food-protection-practice-test" }
  ]);
  assert.equal(targets.filter(t => t.kind === "existing").length, 23 + TRANSLATED_RELEASES.flatMap(r => r.paths).length);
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

test("production sitemap membership decides the Spanish batches even when main differs", () => {
  const site = "https://example.com";
  const { batches } = require("../lib/spanishRelease.json");
  const deployed = batches.slice(0, 1).flat().filter(path => !hidden.has(path));
  const live = new Set([...deployed.map(path => site + path), site + batches[1][0] + "?extra"]);
  const targets = liveTranslationTargets(site, live);
  const spanish = targets.filter(t => t.kind === "spanish");
  assert.deepEqual(spanish.map(t => t.path).sort(), [...deployed].sort());
  assert.deepEqual(targets.filter(t => t.kind !== "spanish"), translationTargets().filter(t => t.kind !== "spanish"));
  assert.equal(liveTranslationTargets(site, new Set()).some(t => t.kind === "spanish"), false);
  assert.deepEqual(inspectionSample(targets.map(t => site + t.path), live, [], 600).sort(), [...live].filter(url => !url.includes("?")).sort());
});

test("batch totals weight positions by impressions, track row coverage and distinguish missing inspections", () => {
  const site = "https://example.com";
  const periods = { start: "2026-02-01", end: "2026-02-28", prevStart: "2026-01-04", prevEnd: "2026-01-31" };
  const group = (batch, path) => ({ batch, path, kind: "spanish", lang: "es", examId: path.slice(1) });
  const targets = [
    group(1, "/a"), group(1, "/b"), group(1, "/c"), group(2, "/d"),
    { kind: "pilot", path: "/pilot", lang: "es", examId: "nycfood" }
  ];
  const row = (path, clicks, impressions, position) => ({ keys: [site + path], clicks, impressions, ctr: clicks / impressions, position });
  const report = translationReport(periods, site, targets, [
    row("/a", 1, 10, 2), row("/b", 0, 90, 12), row("/c?variant", 4, 4, 1), row("/pilot", 75, 100, 1),
  ], [row("/c", 0, 5, 17)], new Map([
    [site + "/a", { verdict: "PASS", canonical: site + "/a" }],
    [site + "/b", { verdict: "FAIL", canonical: site + "/en/b" }],
    [site + "/c", { verdict: "VERDICT_UNSPECIFIED" }],
  ]), ["2026-02-09", "2026-02-27"]);
  assert.deepEqual(report.batches, [
    { batch: 2, releasedOn: "2026-02-27", pages: 1, inspected: 0, indexed: 0, canonicalMismatches: 0,
      current: null, previous: null, currentRows: 0, previousRows: 0 },
    { batch: 1, releasedOn: "2026-02-09", pages: 3, inspected: 2, indexed: 1, canonicalMismatches: 1,
      current: { clicks: 1, impressions: 100, ctr: 0.01, position: 11 },
      previous: { clicks: 0, impressions: 5, ctr: 0, position: 17 }, currentRows: 2, previousRows: 1 }
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(report)), report);
  const md = translationSection(report).join("\n");
  assert.ok(md.includes("| 1 | 2026-02-09 | 3 | 2 / 1 | 1 / 100 / 1.0% / 11.0 | 0 / 5 / 0.0% / 17.0 | 1 / 2 | 1 |"));
  assert.ok(md.includes("| 2 | 2026-02-27 | 1 | 0 / 0 | No row | No row | No result | No result |"));
  assert.ok(md.includes("| Spanish batch 2 | /d |"));
  const noDates = translationReport(periods, site, targets, [], [], new Map());
  assert.equal(noDates.batches[0].releasedOn, undefined);
  assert.ok(translationSection(noDates).join("\n").includes("| 2 | Unknown |"));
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

test("Spanish release batches match actual practice pages, the sitemap and Search Console", async () => {
  const { batches } = require("../lib/spanishRelease.json");
  const { publishedBatches } = require("../lib/indexHold.ts");
  const { buildSegment, buildSegmentAll, SITE_URL } = require("../lib/sitemaps.ts");
  const { isHeld } = require("../lib/indexHold.ts");
  const { held } = require("../lib/spanishRelease.json");
  const paths = [...batches.flat(), ...held];
  assert.deepEqual([...held].sort(), [...hidden.keys()].sort());
  assert.equal(paths.length, 164);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(Number.isInteger(publishedBatches) && publishedBatches >= 0 && publishedBatches <= batches.length);
  for (const batch of batches) assert.ok(batch.length > 0);
  const batchPaths = targets => targets.filter(t => t.kind === "spanish").map(t => t.path).sort();
  // A version hidden for repair keeps its place in the plan and is offered nowhere.
  const offered = paths.filter(path => !hidden.has(path));
  const available = batches.slice(0, publishedBatches).flat().filter(path => !hidden.has(path)).sort();
  assert.deepEqual(batchPaths(translationTargets([])), [...offered].sort());
  assert.deepEqual(batchPaths(translationTargets()), available);
  for (const target of translationTargets([]).filter(t => t.kind === "spanish")) {
    assert.equal(target.lang, "es");
    assert.ok(batches[target.batch - 1].includes(target.path));
  }
  const listed = new Set((await buildSegment("exams")).map(entry => entry.url));
  const all = (await buildSegmentAll("exams")).map(entry => entry.url);
  for (const path of paths) {
    assert.match(path, /^\/es\//);
    assert.equal(all.filter(url => url === SITE_URL + path).length, hidden.has(path) ? 0 : 1, path);
    if (!hidden.has(path)) assert.equal(isHeld(path), !available.includes(path), path);
    assert.equal(listed.has(SITE_URL + path), available.includes(path), path);
  }
});
