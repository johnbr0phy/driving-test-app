require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const auth = require.resolve("../contexts/AuthContext.tsx");
require.cache[auth] = { id: auth, filename: auth, loaded: true, exports: { useAuth: () => ({ user: null }) } };
const { TranslationSearchCard } = require("../components/admin/TranslationSearchCard.tsx");

function render(pages) {
  const report = pages && { start: "2026-02-01", end: "2026-02-28", prevStart: "2026-01-04", prevEnd: "2026-01-31", pages };
  return renderToStaticMarkup(React.createElement(TranslationSearchCard, { report })).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

test("missing snapshots do not block Growth", () => {
  for (const pages of [null, undefined, []]) assert.match(render(pages), /No weekly Search Console comparison/);
});

test("NYC URLs precede older pages, while a missing row remains distinct from zero clicks", () => {
  const values = { clicks: 1, impressions: 4, ctr: 0.25, position: 3.75 };
  const pages = Array.from({ length: 11 }, (_, i) => ({
    path: "/es/example-" + i, lang: "es", kind: "existing", current: values, previous: null,
  }));
  pages.push({ path: "/example", kind: "base", lang: "en", current: values, previous: values });
  pages.push({ path: "/bn/example", kind: "pilot", lang: "bn", current: { ...values, clicks: 0, ctr: 0 },
    previous: null, verdict: "FAIL", canonical: "/example" });
  const text = render(pages);
  assert.match(text, /2026-02-01 to 2026-02-28.*2026-01-04 to 2026-01-31/);
  assert.match(text, /Bengali .*0 4 0.0% 3.8 No row FAIL Google chose .*English \(base\).*1 4 25.0% 3.8 .*Spanish/);
  assert.match(text, /Show 3 more pages/);
  assert.doesNotMatch(text, /NaN|Infinity|example-10/);
});
