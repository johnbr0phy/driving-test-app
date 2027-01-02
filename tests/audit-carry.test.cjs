require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { carryNow, MAX_PER_FIX_RUN } = require("../lib/auditCarry.ts");

test("a fix run takes a small group: John's calls first, then least tried, then oldest", () => {
  const f = (id, attempts, createdAt, ownerAsk) => ({ id, attempts, createdAt, ownerAsk });
  const open = [f("tried", 2, "2026-12-01"), f("new", 0, "2026-12-09"), f("old", 0, "2026-12-02"), f("john", 1, "2026-12-10", { kind: "change" })];
  assert.deepEqual(carryNow(open, 3).map((x) => x.id), ["john", "old", "new"]);
  assert.deepEqual(carryNow(open, 1).map((x) => x.id), ["john"]);
  assert.equal(carryNow(Array.from({ length: 40 }, (_, i) => f(String(i), 0, ""))).length, MAX_PER_FIX_RUN);
});

test("today's findings count toward the group too, and the ones left over stay open", () => {
  assert.equal(MAX_PER_FIX_RUN, 2);
  const src = require("node:fs").readFileSync("scripts/question-audit.ts", "utf8");
  assert.match(src, /const fixToday = confirmed\.slice\(0, MAX_PER_FIX_RUN - carriedFindings\.length\)/);
  assert.match(src, /findings: \[\.\.\.fixToday, \.\.\.carriedFindings/);
  assert.match(src, /for \(const r of confirmed\) \{/, "every finding is saved, whether or not this run fixes it");
});
