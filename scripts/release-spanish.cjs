// Production builds are serialized. Only the last deployed record advances
// the clock. A failed build, a preview or a rerun cannot spend another batch.
const fs = require("node:fs");
const path = require("node:path");
const plan = require("../lib/spanishRelease.json");

const day = 86_400_000;

function nextRelease(plan, live, today) {
  const { batches, intervalDays, paused } = plan;
  if (!Number.isSafeInteger(intervalDays) || intervalDays < 1 || typeof paused !== "boolean") {
    throw new Error("Invalid Spanish release schedule");
  }
  const { releasedOn, published } = live;
  if (!Array.isArray(releasedOn) || !Array.isArray(published) ||
      published.length !== releasedOn.length || published.length > batches.length) {
    throw new Error("Invalid Spanish release record");
  }
  for (const [i, date] of releasedOn.entries()) {
    if (typeof date !== "string" || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date || date > today ||
        (i > 0 && releasedOn[i - 1] >= date)) {
      throw new Error("Invalid Spanish release date");
    }
    if (JSON.stringify(published[i]) !== JSON.stringify(batches[i])) {
      throw new Error("A published Spanish batch was changed");
    }
  }
  const last = releasedOn.at(-1);
  if (paused || published.length === batches.length ||
      (last && Date.parse(today) - Date.parse(last) < intervalDays * day)) return live;
  return {
    releasedOn: [...releasedOn, today],
    published: batches.slice(0, published.length + 1),
  };
}

async function prepare(plan, site, today, read) {
  const record = await read(site + "/spanish-release.json");
  if (!record.ok && record.status !== 404) throw new Error("Cannot read the live Spanish release record");
  const live = record.ok ? await record.json() : { releasedOn: [], published: [] };
  const next = nextRelease(plan, live, today);
  if (next === live && live.releasedOn.length) return live;

  // Confirm the previous release made it to the site before advancing.
  // A missing record is only a first deployment when none of our pages are live.
  let urls;
  try {
    const sitemap = await read(site + "/sitemaps/exams.xml");
    if (!sitemap.ok) throw new Error("Cannot verify the live exam sitemap");
    const xml = await sitemap.text();
    urls = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
    if (!xml.trimEnd().endsWith("</urlset>") || !urls.has(site + "/tests")) {
      throw new Error("Invalid live exam sitemap");
    }
  } catch (error) {
    if (!live.releasedOn.length) throw error;
    console.warn("Sitemap unavailable. Keeping the current Spanish batches.");
    return live;
  }
  const published = new Set(live.published.flat());
  for (const p of plan.batches.flat()) {
    if (urls.has(site + p) && !published.has(p)) throw new Error("Spanish release record trails the live sitemap");
  }
  if ([...published].some(p => !urls.has(site + p))) {
    console.warn("Waiting for the previous Spanish batch to appear in the sitemap.");
    return live;
  }
  return next;
}

async function readLive(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
      if (res.ok || res.status === 404) return res;
      throw new Error(`HTTP ${res.status} for ${url}`);
    } catch (error) {
      if (attempt >= 3) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
}

async function main() {
  const build = process.argv.includes("--build");
  if (build && process.env.VERCEL_ENV !== "production") return;
  require("tsx/cjs");
  const { SITE_URL } = require("../lib/siteUrl.ts");
  const today = new Date().toISOString().slice(0, 10);
  const next = await prepare(plan, SITE_URL, today, readLive);
  console.log(`Spanish batches eligible for indexing on this build: ${next.releasedOn.length} of ${plan.batches.length}.`);
  if (build) {
    fs.writeFileSync(path.join(__dirname, "../public/spanish-release.json"), JSON.stringify(next) + "\n");
  } else {
    console.log("Preview only. The next production build will check the live schedule again.");
    console.log(next.published.at(-1)?.join("\n") ?? "No batch released.");
  }
}

module.exports = { nextRelease, prepare };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
