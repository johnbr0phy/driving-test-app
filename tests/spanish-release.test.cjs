const { test } = require("node:test");
const assert = require("node:assert/strict");
const { nextRelease, prepare } = require("../scripts/release-spanish.cjs");
const { hiddenSpanishPaths } = require("./fixtures/spanish-switch.cjs");
const committed = require("../lib/spanishRelease.json");
// The schedule itself is tested running; the committed plan may be paused.
const plan = { ...committed, paused: false };
const site = "https://example.test";
const empty = { releasedOn: [], published: [] };
const first = nextRelease(plan, empty, "2027-01-01");

function read(record, paths, status = 200) {
  return async url => {
    if (url === site + "/spanish-release.json") return record ? Response.json(record) : new Response(null, { status: 404 });
    assert.equal(url, site + "/sitemaps/exams.xml");
    return new Response("<urlset>" + ["/tests", ...paths].map(p => "<url><loc>" + site + p + "</loc></url>").join("") + "</urlset>", { status });
  };
}

test("launch and weekly deployments advance once from the live record, including retries and missed weeks", async () => {
  assert.equal(first.published.length, 1);
  assert.deepEqual(await prepare(plan, site, "2027-01-01", read(null, [])), first);
  for (const date of ["2027-01-01", "2027-01-07"]) {
    assert.deepEqual(await prepare(plan, site, date, read(first, first.published.flat())), first);
  }
  const second = await prepare(plan, site, "2027-01-08", read(first, first.published.flat()));
  assert.deepEqual(second.releasedOn, ["2027-01-01", "2027-01-08"]);
  assert.deepEqual(second.published, plan.batches.slice(0, 2));
  assert.deepEqual(nextRelease(plan, second, "2027-01-08"), second);
  assert.deepEqual(nextRelease(plan, second, "2027-03-20").releasedOn, [...second.releasedOn, "2027-03-20"]);
  assert.deepEqual(nextRelease({ ...plan, paused: true }, second, "2027-03-20"), second);
});

test("all batches finish without duplicates or extra releases", () => {
  let state = empty;
  for (let i = 0; i <= plan.batches.length; i++) {
    const date = new Date(Date.UTC(2027, 0, 1 + i * plan.intervalDays)).toISOString().slice(0, 10);
    state = nextRelease(plan, state, date);
    assert.deepEqual(state.published, plan.batches.slice(0, i + 1));
  }
  assert.equal(new Set(state.published.flat()).size, 164);
  assert.equal(state.releasedOn.length, 21);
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
  for (const [n, paths] of plan.batches.slice(0, 3).entries()) {
    for (const p of paths) {
      assert.equal(isHeld(p), n === 2);
      assert.equal(headers.some(h => h.source === p && h.headers.some(v => v.key === "X-Robots-Tag" && v.value.includes("noindex"))), n === 2, p);
      assert.equal(entries.get(SITE_URL + p), hidden.has(p) ? undefined : state.releasedOn[n], p);
    }
  }
});
