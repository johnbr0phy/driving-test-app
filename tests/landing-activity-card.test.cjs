require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
global.React = React;

const auth = require.resolve("../contexts/AuthContext.tsx");
require.cache[auth] = { id: auth, filename: auth, loaded: true, exports: { useAuth: () => ({ user: null }) } };
const { LandingLayoutCard } = require("../components/admin/LandingLayoutCard.tsx");

const groups = {
  a_mobile: { shown: 100, questions: 250, premium: 1 },
  a_desktop: { shown: 900, questions: 900, premium: 1 },
  b_mobile: { shown: 400, questions: 800, premium: 2 },
};

function render(activity) {
  const report = {
    since: "2026-01-01T00:00:00.000Z",
    groups: { a_mobile: { shown: 500 }, a_desktop: { shown: 1000 }, b_mobile: { shown: 500 } },
    activity,
  };
  return renderToStaticMarkup(React.createElement(LandingLayoutCard, { report }))
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

test("new outcomes use their own browser counts, weighted across sizes before computing differences", () => {
  const text = render({ groups, since: "2026-01-04T15:24:51.123Z" });
  assert.match(text, /Browsers 1,500 500/);
  assert.match(text, /2026-01-04 15:24 UTC/);
  assert.match(text, /Browsers tracked 1,000 400 Avg questions answered 1\.15 2\.00 \+0\.85/);
  assert.match(text, /Total questions answered 1,150 800 Premium buyers 2 \(0\.20%\) 2 \(0\.50%\) \+0\.30 pp/);
});

test("the same screen filter applies to early results and later activity", t => {
  const { useState } = React;
  t.mock.method(React, "useState", initial => useState(initial === "all" ? "mobile" : initial));
  const text = render({ groups });
  assert.match(text, /Browsers 500 500/);
  assert.match(text, /Browsers tracked 100 400 Avg questions answered 2\.50 2\.00 -0\.50/);
  assert.match(text, /Premium buyers 1 \(1\.00%\) 2 \(0\.50%\) -0\.50 pp/);
});

test("a measured zero is distinct from a missing cohort, including cached reports", () => {
  const text = render({ groups: { b_desktop: { shown: 3 } } });
  assert.match(text, /Avg questions answered Pending 0\.00 Pending/);
  assert.match(text, /Total questions answered Pending 0 Premium buyers Pending 0 \(0\.00%\) Pending/);
  const old = render();
  assert.match(old, /Avg questions answered Pending Pending Pending/);
  assert.doesNotMatch(text + old, /NaN|Infinity|undefined/);
});
