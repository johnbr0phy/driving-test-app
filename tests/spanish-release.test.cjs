const { test } = require("node:test");
const assert = require("node:assert/strict");
const { nextRelease, prepare } = require("../scripts/release-spanish.cjs");
const { hiddenSpanishPaths } = require("./fixtures/spanish-switch.cjs");
const committed = require("../lib/spanishRelease.json");
// Exercise the running plan even when a future deployment is paused.
const plan = { ...committed, paused: false };
const site = "https://example.test";
const empty = { releasedOn: [], published: [] };
const first = nextRelease({ ...plan, batches: plan.batches.slice(0, 1) }, empty, "2027-01-01");

function read(record, paths, status = 200) {
  return async url => {
    if (url === site + "/spanish-release.json") return record ? Response.json(record) : new Response(null, { status: 404 });
    assert.equal(url, site + "/sitemaps/exams.xml");
    return new Response("<urlset>" + ["/tests", ...paths].map(p => "<url><loc>" + site + p + "</loc></url>").join("") + "</urlset>", { status });
  };
}

test("the next deployment publishes all reviewed paths once, preserving the live prefix", async () => {
  const due = "2027-01-02";
  const second = await prepare(plan, site, due, read(first, first.published.flat()));
  assert.deepEqual(second.releasedOn, ["2027-01-01", due]);
  assert.deepEqual(second.published, plan.batches);
  assert.equal(new Set(second.published.flat()).size, 150);
  assert.equal(second.published.flat().length, 150);
  assert.equal(plan.held.length, 14);
  assert.deepEqual(nextRelease(plan, second, due), second);
  assert.deepEqual(nextRelease(plan, second, "2027-03-20"), second);
  assert.deepEqual(nextRelease({ ...plan, paused: true }, first, due), first);
  const fresh = await prepare(plan, site, due, read(null, []));
  assert.deepEqual(fresh.releasedOn, [due, due]);
  assert.deepEqual(nextRelease(plan, fresh, due), fresh);
  await assert.rejects(prepare(plan, site, due, read(first, [...first.published.flat(), plan.held[0]])), /trails/);
});

test("missing pages pause release, corrupt history cannot roll back the live site", async () => {
  const due = "2027-01-10";
  assert.deepEqual(await prepare(plan, site, due, read(first, plan.batches[0].slice(1))), first);
  assert.deepEqual(await prepare(plan, site, due, read(first, [], 503)), first);
  await assert.rejects(prepare(plan, site, due, read(null, [], 503)), /verify/);
  await assert.rejects(prepare(plan, site, due, read(null, plan.batches[0])), /trails/);
  await assert.rejects(prepare(plan, site, due, read(first, plan.batches.slice(0, 2).flat())), /trails/);
  await assert.rejects(prepare(plan, site, due, async () => new Response(null, { status: 403 })), /record/);
  assert.throws(() => nextRelease(plan, { ...first, published: [["/unknown"]] }, due), /changed/);
  for (const date of ["not-a-date", "2027-02-30", "2028-01-01"]) {
    assert.throws(() => nextRelease(plan, { ...first, releasedOn: [date] }, due), /date/);
  }
});

test("an actual second build updates the same holds for headers, discovery and sitemap dates", async () => {
  require("tsx/cjs");
  const record = require("../public/spanish-release.json");
  const state = nextRelease(plan, first, "2027-01-08");
  Object.assign(record, state);
  const { buildSegment, SITE_URL } = require("../lib/sitemaps.ts");
  const { isHeld } = require("../lib/indexHold.ts");
  const config = require("../next.config.ts").default;
  const headers = await config.headers();
  const entries = new Map((await buildSegment("exams")).map(item => [item.url, item.lastModified]));
  const hidden = hiddenSpanishPaths();
  for (const [n, paths] of [...plan.batches, plan.held].entries()) {
    for (const p of paths) {
      assert.equal(isHeld(p), n === 2);
      assert.equal(headers.some(h => h.source === p && h.headers.some(v => v.key === "X-Robots-Tag" && v.value.includes("noindex"))), n === 2, p);
      assert.equal(entries.get(SITE_URL + p), hidden.has(p) ? undefined : state.releasedOn[n], p);
    }
  }
});
