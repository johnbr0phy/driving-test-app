// New pages held from the index until ready (lib/indexHold.ts, docs/claude/seo.md).
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { HELD_FROM_INDEX, isHeld, withoutHeld, withoutHeldLines } = require("../lib/indexHold.ts");
const { SITEMAP_SEGMENTS, buildSegment, buildSegmentAll } = require("../lib/sitemaps.ts");
const { SITE_URL } = require("../lib/siteUrl.ts");

test("every held entry is a plain site path", () => {
  for (const p of HELD_FROM_INDEX) {
    assert.match(p, /^\/[^?#\s]*[^/?#\s]$/, `${p}: start with "/", no trailing slash, query or hash`);
  }
  assert.equal(new Set(HELD_FROM_INDEX).size, HELD_FROM_INDEX.length, "no duplicates");
});

test("held paths match full URLs, paths, a trailing slash or a query, and nothing else", () => {
  const held = ["/new-exam-practice-test"];
  assert.ok(isHeld(`${SITE_URL}/new-exam-practice-test`, held));
  assert.ok(isHeld("/new-exam-practice-test/", held));
  assert.ok(isHeld("/new-exam-practice-test?from=home", held));
  assert.ok(!isHeld("/new-exam-practice-test/california", held));
  assert.ok(!isHeld("/other-practice-test", held));
  assert.ok(!isHeld("/new-exam-practice-test", []));
});

test("a held page leaves the sitemap entries and llms lines, and nothing else does", () => {
  const held = ["/new-exam-practice-test"];
  const entries = [{ url: `${SITE_URL}/a-practice-test` }, { url: `${SITE_URL}/new-exam-practice-test` }, { url: `${SITE_URL}/new-exam-practice-test/texas` }];
  assert.deepEqual(withoutHeld(entries, held).map((e) => e.url), [`${SITE_URL}/a-practice-test`, `${SITE_URL}/new-exam-practice-test/texas`]);
  const text = [`- [A](${SITE_URL}/a-practice-test): a`, `- [New](${SITE_URL}/new-exam-practice-test): new`, `- [New Texas](${SITE_URL}/new-exam-practice-test/texas)`].join("\n");
  assert.equal(withoutHeldLines(text, SITE_URL, held), [`- [A](${SITE_URL}/a-practice-test): a`, `- [New Texas](${SITE_URL}/new-exam-practice-test/texas)`].join("\n"));
});

test("with nothing held the lists are returned unchanged", () => {
  const entries = [{ url: `${SITE_URL}/a-practice-test` }];
  assert.equal(withoutHeld(entries, []), entries);
  assert.equal(withoutHeldLines("x\ny", SITE_URL, []), "x\ny");
});

// The sitemap routes, IndexNow (route and deploy workflow, which reads the live
// sitemap) and the Search Console sample all read buildSegment.
test("buildSegment is the full segment less the held pages, in the same order", async () => {
  for (const segment of SITEMAP_SEGMENTS) {
    const all = await buildSegmentAll(segment);
    const listed = await buildSegment(segment);
    assert.deepEqual(listed, all.filter((e) => !isHeld(e.url)), segment);
    for (const p of HELD_FROM_INDEX) assert.ok(!listed.some((e) => e.url === `${SITE_URL}${p}`), `${p} is held but in ${segment}`);
  }
});

test("held pages get a crawlable noindex header and stay allowed in robots.txt", () => {
  const config = fs.readFileSync(path.join(__dirname, "../next.config.ts"), "utf8");
  assert.match(config, /HELD_FROM_INDEX\.map\(\(source\) => \(\{\s*source,\s*headers: \[\{ key: "X-Robots-Tag", value: "noindex, follow" \}\]/);
  const robots = fs.readFileSync(path.join(__dirname, "../app/robots.ts"), "utf8");
  assert.doesNotMatch(robots, /HELD_FROM_INDEX|indexHold/, "robots.txt must not block a held page, or crawlers never see its noindex");
});

test("the IndexNow route and the sitemap route read buildSegment", () => {
  for (const f of ["../app/api/indexnow/ping/route.ts", "../app/sitemaps/[segment]/route.ts"]) {
    const src = fs.readFileSync(path.join(__dirname, f), "utf8");
    assert.match(src, /buildSegment\(/, f);
    assert.doesNotMatch(src, /buildSegmentAll/, f);
  }
});
