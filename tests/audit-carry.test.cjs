require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { carryNow, MAX_PER_FIX_RUN } = require("../lib/auditCarry.ts");

test("a fix run takes a small group: John's calls first, then least tried, then oldest", () => {
  const f = (id, attempts, createdAt, ownerAsk) => ({ id, attempts, createdAt, ownerAsk });
  const open = [f("tried", 2, "2026-12-01"), f("new", 0, "2026-12-09"), f("old", 0, "2026-12-02"), f("john", 1, "2026-12-10", { kind: "change" })];
  assert.deepEqual(carryNow(open, 0, 3).map((x) => x.id), ["john", "old", "new"]);
  assert.deepEqual(carryNow(open, 2, 3).map((x) => x.id), ["john"]);
  assert.deepEqual(carryNow(open, 9, 3), []);
  assert.equal(carryNow(Array.from({ length: 40 }, (_, i) => f(String(i), 0, "")), 0).length, MAX_PER_FIX_RUN);
});
