// Native dropdowns share one arrow (app/globals.css); none draws its own.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("globals.css replaces the browser arrow and leaves room for it", () => {
  const rule = read("app/globals.css").match(/\nselect:not\(\[multiple\]\):not\(\[size\]\) \{([^}]*)\}/);
  assert.ok(rule, "the shared select rule is missing");
  for (const part of ["appearance: none", "background-image:", "background-position: right 0.75rem center", "padding-right: 2.25rem"]) {
    assert.ok(rule[1].includes(part), `the shared select rule lost "${part}"`);
  }
});

test("no select sets its own appearance", () => {
  const bad = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (p.endsWith(".tsx")) {
        for (const chunk of read(p).split(/<select\b/).slice(1)) {
          if (/\bappearance-(none|auto)\b/.test(chunk.split(/<option|\{[\w.]+\.map\(/)[0])) bad.push(p);
        }
      }
    }
  };
  walk("app");
  walk("components");
  assert.deepEqual(bad, []);
});

test("fill-in dropdowns wrap long answers instead of cutting them", () => {
  const src = read("components/v2/FormatInputs.tsx");
  assert.ok(src.includes("inline-grid max-w-full"));
  assert.ok(!src.includes("max-w-[16rem]"));
});
