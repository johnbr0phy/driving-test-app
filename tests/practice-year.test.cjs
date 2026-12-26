require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("static practice labels cross January 1 without a cache refresh", t => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-31T23:59:59Z") });
  global.React = require("react");
  t.after(() => { delete global.React; });
  require.extensions[".css"] = () => {};
  t.after(() => { delete require.extensions[".css"]; });
  for (const route of ["sat-practice-test", "citizenship-test", "florida-health-agent-practice-test", "es/nyc-food-protection-practice-test", "fr/examen-citoyennete-canadienne"]) {
    const page = require("../app/" + route + "/page.tsx");
    const meta = page.metadata;
    assert.match(meta.title.absolute ?? meta.title, /2027/);
    assert.match(meta.openGraph.title, /2027/);
    assert.match(meta.twitter.title, /2027/);
    assert.ok(meta.alternates.canonical.endsWith("/" + route));
  }
  t.mock.timers.tick(2000);
  assert.match(require("../app/sat-practice-test/page.tsx").metadata.title, /2027/);
});

test("the practice year leaves citations and exam references intact", () => {
  for (const [file, text] of [
    ["app/citizenship-test/page.tsx", "2025 Civics Test Questions"],
    ["app/pmp-practice-test/page.tsx", "July 2026"],
    ["lib/landings/pttvde.pt.json", "Lei 59/2026"],
    ["app/florida-health-agent-practice-test/page.tsx", "November 2026"],
  ]) assert.ok(fs.readFileSync(file, "utf8").includes(text), file);
});
