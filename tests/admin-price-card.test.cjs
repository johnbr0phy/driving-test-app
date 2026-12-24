require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
global.React = React;

const auth = require.resolve("../contexts/AuthContext.tsx");
require.cache[auth] = { id: auth, filename: auth, loaded: true, exports: { useAuth: () => ({ user: null }) } };
const partsPath = require.resolve("../components/admin/AdminTabParts.tsx");
const parts = require(partsPath);
let response;
const reloads = [];
require.cache[partsPath].exports = {
  ...parts,
  useAdminFetch: url => ({
    data: null, loading: false, refreshing: false, updating: false,
    reload: refresh => reloads.push([url, refresh]),
    ...(url === "/api/admin/us-premium-price" ? response : {}),
  }),
};
const { ABTestsTab } = require("../components/admin/ABTestsTab.tsx");
const { PRICE_TESTS } = require("../lib/server/usPremiumPrice.ts");
const { priceReport } = require("../lib/server/usPremiumPriceReport.ts");

const split = PRICE_TESTS.split;
const start = Date.parse("2026-01-01T00:00:00Z");
const day = 86400000;
function report(days, running = true) {
  const exposures = ["control", "higher"].map(arm => ({
    key: arm, test: split, arm, exposedAt: new Date(start).toISOString(),
  }));
  const links = exposures.map(({ key }) => ({ key: "session-" + key, test: split, id: key }));
  const payment = {
    key: "example", priceCheckoutId: "session-higher", priceTest: split,
    pricePaidAt: new Date(start + 10000).toISOString(), amount: 1699,
    status: "partially_refunded", refundedCents: 300, country: "US", currency: "usd",
  };
  return { ...priceReport(split, exposures, links, [payment], new Set(), start + days * day), running };
}
function render(data, extra = {}) {
  response = { data, ...extra };
  return renderToStaticMarkup(React.createElement(ABTestsTab)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

test("Ops shows the split above the archive, including early sales without a premature comparison", () => {
  const html = render(report(1));
  assert.match(html, /Running US Premium price .*\$9.99 Control \$16.99 Higher/);
  assert.match(html, /Purchases so far 0 1 Refunds so far \$0.00 \$3.00 Net revenue so far \$0.00 \$13.99/);
  assert.match(html, /Net per 1,000 browsers so far \(preliminary\) \$0.00 \$13,990.00/);
  assert.match(html, /Net per 1,000 browsers Pending Pending/);
  assert.match(html, /Too early to call/);
  assert.match(html, /Conversion Pending Pending/);
  assert.doesNotMatch(html, /No test is running|NaN|Infinity|earned/);
  const tab = ABTestsTab();
  tab.props.children.find(child => child?.type === parts.TabHeader).props.onRefresh();
  assert.ok(reloads.some(([url, refresh]) => url === "/api/admin/us-premium-price" && refresh));
});

test("only completed windows enter the comparison, including a zero control and excluded payments", () => {
  const data = report(7);
  const html = render({ ...data, unmatchedPurchases: 2, priceMismatches: 1 });
  const withBuyers = (control, higher) => render({
    ...data, control: { ...data.control, payingBrowsers: control }, higher: { ...data.higher, payingBrowsers: higher },
  });
  assert.match(html, /Net per 1,000 browsers \$0.00 \$13,990.00/);
  assert.match(html, /Conversion 0.00% 100.00%/);
  assert.match(html, /Too early to call. Each price needs 100 buyers in completed windows. \$9.99 has 0 and \$16.99 has 1\./);
  for (const early of [html, withBuyers(99, 100), withBuyers(100, 99)]) assert.doesNotMatch(early, /earned/);
  assert.match(withBuyers(100, 100), /\$16.99 earned \$13,990.00 more per 1,000 browsers than \$9.99/);
  assert.match(html, /2 without a matching offer and 1 with a different price/);
  assert.doesNotMatch(html, /NaN|Infinity/);
});

test("the split check shows assigned and shown browsers for each price", () => {
  const data = report(1);
  const html = render({ ...data, control: { ...data.control, assignedGuests: 400, assignedGuestsShown: 100 } });
  assert.match(html, /Assigned to price 400 0 Of those, shown price 100 \(25.0%\) 0/);
});

test("a new split stays visible before traffic and a stopped split is archived only after traffic", () => {
  const empty = priceReport(split, [], [], [], new Set());
  assert.match(render({ ...empty, running: true }), /Waiting for the first eligible browser/);
  assert.doesNotMatch(render({ ...empty, running: false }), /US Premium price/);
  assert.match(render(report(8, false)), /Ended A\/B tests US Premium price \(ended\).*Enrollment has stopped/);
  assert.doesNotMatch(render(null, { loading: true }), /No test is running/);
  assert.match(render(null, { error: "Unavailable" }), /Could not update US Premium prices. Unavailable/);
});
