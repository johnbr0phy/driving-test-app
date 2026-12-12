// An indexable page that renders per request (it reads cookies, headers or
// its query string) streams its metadata after </head> to Googlebot, and
// Google ignores a canonical outside the head. Such pages get their canonical
// as an HTTP Link header instead (DYNAMIC_INDEXABLE_PAGES in next.config.ts,
// docs/claude/seo.md "Canonical on pages that render per request").
const { test } = require("node:test");
const assert = require("node:assert");
const { readFileSync, readdirSync, existsSync } = require("node:fs");
const { join, relative, dirname } = require("node:path");

const root = join(__dirname, "..");
const config = readFileSync(join(root, "next.config.ts"), "utf8");
const listed = JSON.parse(
  config.match(/const DYNAMIC_INDEXABLE_PAGES = (\[[^\]]*\]);/)[1].replace(/'/g, '"'),
);

const pages = [];
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === "page.tsx") pages.push(p);
  }
};
walk(join(root, "app"));

const DYNAMIC = /\bcookies\(\)|\bheaders\(\)|\bsearchParams\b|force-dynamic|\bconnection\(\)/;
const NOINDEX = /index: false|noindex|examAppMetadata/;

// Static paths only: a [param] page is checked by the weekly SEO audit.
const dynamicIndexable = pages
  .map((file) => {
    const dir = dirname(file);
    const layout = join(dir, "layout.tsx");
    const src = readFileSync(file, "utf8") + (existsSync(layout) ? readFileSync(layout, "utf8") : "");
    const route = "/" + relative(join(root, "app"), dir).split("/").filter((s) => !/^\(.*\)$/.test(s)).join("/");
    return { route: route === "/" ? "/" : route.replace(/\/$/, ""), src };
  })
  .filter(({ route, src }) => !route.includes("[") && DYNAMIC.test(src) && /canonical/.test(src) && !NOINDEX.test(src))
  .map(({ route }) => route);

test("every indexable page that renders per request is listed", () => {
  for (const route of dynamicIndexable) {
    assert.ok(listed.includes(route), `${route} renders per request: add it to DYNAMIC_INDEXABLE_PAGES`);
  }
});

test("/gift is listed (Search Console, Dec 10 2026)", () => {
  assert.ok(listed.includes("/gift"));
});

test("the list feeds a Link rel=canonical header on SITE_URL", () => {
  assert.match(config, /import \{ SITE_URL \} from "\.\/lib\/siteUrl";/);
  assert.match(config, /DYNAMIC_INDEXABLE_PAGES\.map\(\(path\) => \(\{\s*source: path,\s*headers: \[\{ key: "Link", value: `<\$\{SITE_URL\}\$\{path\}>; rel="canonical"` \}\],/);
});

test("each listed page's own metadata names the same canonical", () => {
  for (const route of listed) {
    const src = readFileSync(join(root, "app", route.slice(1), "page.tsx"), "utf8");
    assert.ok(src.includes("canonical: `${SITE_URL}" + route + "`"), `${route} metadata canonical differs`);
  }
});
