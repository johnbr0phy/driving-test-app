require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const { isChunkLoadError, STALE_DEPLOY_RELOAD_SCRIPT } = require("../lib/staleDeployReload.ts");

test("recognises chunk load failures from webpack, Safari, Chrome and Firefox", () => {
  const e = new Error("Loading chunk 4821 failed.\n(error: https://www.tigertest.io/_next/static/chunks/4821.js)");
  e.name = "ChunkLoadError";
  assert.ok(isChunkLoadError(e));
  assert.ok(isChunkLoadError(new TypeError("Importing a module script failed.")));
  assert.ok(isChunkLoadError(new TypeError("Failed to fetch dynamically imported module: x.js")));
  assert.ok(isChunkLoadError(new Error("Loading CSS chunk app-layout failed")));
  assert.ok(!isChunkLoadError(new Error("Cannot read properties of undefined")));
  assert.ok(!isChunkLoadError(null));
});

test("inline script parses and the root layout loads it first", () => {
  new Function(STALE_DEPLOY_RELOAD_SCRIPT);
  const layout = fs.readFileSync(require.resolve("../app/layout.tsx"), "utf8");
  const head = layout.slice(layout.indexOf("<head>"));
  assert.ok(head.indexOf("STALE_DEPLOY_RELOAD_SCRIPT") < head.indexOf("THEME_INIT_SCRIPT"));
  assert.ok(fs.existsSync(require.resolve("../app/global-error.tsx")));
});
