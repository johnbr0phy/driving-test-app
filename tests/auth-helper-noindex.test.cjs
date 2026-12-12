// The Firebase Auth helper pages we proxy on our own host must carry a
// noindex header, and robots.txt must not block them, or Google cannot read
// the noindex (docs/claude/seo.md, "Sign-in helper pages are noindex").
const { test } = require("node:test");
const assert = require("node:assert");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const config = readFileSync(join(root, "next.config.ts"), "utf8");
const robots = readFileSync(join(root, "app", "robots.ts"), "utf8");

// The headers() rule for one source, as written in next.config.ts.
const ruleFor = (source) => {
  const body = config.slice(config.indexOf("async headers()"));
  const at = body.indexOf(`source: "${source}"`);
  assert.ok(at !== -1, `no headers() rule for ${source}`);
  const end = body.indexOf("\n      },", at);
  return body.slice(at, end);
};

for (const source of ["/__/auth/:path*", "/__/firebase/:path*"]) {
  test(`${source} is noindex`, () => {
    assert.match(ruleFor(source), /key: "X-Robots-Tag",\s*value: "noindex, nofollow"/);
  });
}

test("the auth helper can still be framed by our own pages", () => {
  assert.match(ruleFor("/__/auth/:path*"), /key: "X-Frame-Options",\s*value: "SAMEORIGIN"/);
});

test("robots.txt does not block the helper pages", () => {
  const list = robots.match(/export const DISALLOW = \[([\s\S]*?)\];/)[1];
  const rules = [...list.matchAll(/^\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.ok(!rules.some((r) => r.startsWith("/__")), "a /__ rule hides the noindex from Google");
});

test("no other headers() rule sends X-Robots-Tag", () => {
  const body = config.slice(config.indexOf("async headers()"));
  assert.strictEqual((body.match(/X-Robots-Tag/g) || []).length, 2);
});
