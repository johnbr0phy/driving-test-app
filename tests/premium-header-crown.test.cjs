require("tsx/cjs");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

global.React = React;
let isPremium = false;
const premiumHook = require.resolve("../hooks/useIsPremium.ts");
require.cache[premiumHook] = {
  id: premiumHook,
  filename: premiumHook,
  loaded: true,
  exports: { useIsPremium: () => ({ isPremium }) },
};
const { BrandLockup } = require("../components/BrandLockup.tsx");

test("the main homepage alone bypasses the landing logo restriction", () => {
  const source = readFileSync(join(__dirname, "../components/SiteHeader.tsx"), "utf8");
  assert.match(source, /<BrandLockup landing=\{landing && path !== "\/"\} \/>/);
});

test("the header crowns Premium on unrestricted pages and keeps the cap elsewhere", () => {
  const markup = (landing) => renderToStaticMarkup(React.createElement(BrandLockup, { landing }));
  isPremium = false;
  assert.match(markup(false), /tiger-header\.webp/);
  assert.doesNotMatch(markup(false), /tiger-premium-header\.webp/);
  isPremium = true;
  assert.match(markup(false), /tiger-premium-header\.webp/);
  assert.match(markup(true), /tiger-header\.webp/);
  assert.doesNotMatch(markup(true), /tiger-premium-header\.webp/);
});
