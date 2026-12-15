require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { estimatedTaxReserve, parseTaxReserveRate } = require("../lib/money.ts");

test("reserve rates have no default and reject nondecimal and out-of-range input", () => {
  for (const value of ["", " ", "-1", "101", "100.01", "25.123", "2e1", "0x10", "NaN"]) {
    assert.equal(parseTaxReserveRate(value), null, value);
  }
  for (const [raw, expected] of [["0", 0], [" 31.25 ", 3125], ["100", 10000]]) {
    assert.equal(parseTaxReserveRate(raw), expected);
  }
});

test("the reserve uses positive tracked profit, rounds cents, and skips missing costs", () => {
  assert.equal(estimatedTaxReserve({ profit: 43123, missing: [] }, 3125), 13476);
  assert.equal(estimatedTaxReserve({ profit: -2500, missing: [] }, 3125), 0);
  assert.equal(estimatedTaxReserve({ profit: 43123, missing: ["stripe"] }, 3125), null);
  assert.equal(estimatedTaxReserve({ profit: 43123, missing: [] }, null), null);
});
