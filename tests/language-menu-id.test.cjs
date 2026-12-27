const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const read = (p) => readFileSync(p, "utf8");

// A generated id can differ between the server and the browser, which failed the exam
// page tests on every landing (Dec 2026): the button and its menu share a fixed id.
test("the language button and its menu share a fixed id", () => {
  const s = read("components/LanguageSwitcher.tsx");
  assert.match(s, /aria-controls=\{menuId\}/);
  assert.equal(s.match(/\bid=\{menuId\}/g).length, 3, "the inline footer and both popovers carry the id");
});

test("each place that can share a page with the footer names its own menu", () => {
  assert.match(read("components/Footer.tsx"), /<LanguageSwitcher[^>]* footer \/>/);
  const header = read("components/SiteHeader.tsx");
  assert.doesNotMatch(header, /<LanguageSwitcher/);
  assert.match(header, /landingLanguagePicker\(/);
  assert.match(read("components/LandingLanguagePicker.tsx"), /<details /);
  const p = "app/settings/page.tsx";
  for (const use of read(p).match(/<LanguageSwitcher[^>]*/g)) assert.match(use, /menuId="/, p);
});
