require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const Module = require("node:module");
const auth = { currentUser: null, authStateReady: () => Promise.resolve() };
const load = Module._load;
let observeGuestStats;
try {
  Module._load = function (id, ...args) {
    if (id === "@/lib/firebase") return { auth };
    if (id === "@/lib/checkoutEligibility") return { checkoutMeasurementAllowed: path => path !== "/child" };
    return load.call(this, id, ...args);
  };
  ({ observeGuestStats } = require("../lib/guestStatsEntry.ts"));
} finally { Module._load = load; }

test("measure visible links and clicks, never a hidden link, signed-in visitor or ineligible page", async t => {
  const events = [];
  let reveal;
  const globals = {
    IntersectionObserver: class Observer {
      constructor(cb) { reveal = () => cb([{ isIntersecting: true }]); }
      observe() {}
      disconnect() {}
    },
    document: Object.assign(new EventTarget(), { visibilityState: "visible" }),
    window: Object.assign(new EventTarget(), {
      location: { pathname: "/cdl/dashboard" }, gtag: (...args) => events.push(args),
    }),
  };
  for (const [name, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => { delete globalThis[name]; });
  }
  const link = Object.assign(new EventTarget(), { dataset: { guestStats: "dashboard" }, pathname: "/cdl/stats" });
  const click = () => link.dispatchEvent(new Event("click"));
  const stop = observeGuestStats(link);
  await Promise.resolve();
  assert.equal(events.length, 0);
  document.visibilityState = "hidden";
  reveal();
  assert.equal(events.length, 0);
  document.visibilityState = "visible";
  document.dispatchEvent(new Event("visibilitychange"));
  reveal();
  click();
  assert.deepEqual(events, [
    ["event", "guest_stats_shown", { entry_point: "dashboard" }],
    ["event", "guest_stats_click", { entry_point: "dashboard" }],
  ]);
  auth.currentUser = { uid: "test" };
  click();
  auth.currentUser = null;
  link.pathname = "/child";
  click();
  link.pathname = "/cdl/stats";
  window.location.pathname = "/child";
  click();
  window.location.pathname = "/cdl/dashboard";
  stop();
  click();
  assert.equal(events.length, 2);
});
