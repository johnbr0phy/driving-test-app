// The in-training sign-up step: the message test ended with v06 as the one
// design for everyone, and its results stay readable on /admin.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const g = require("../lib/guestPromptTest.ts");
const { GUEST_PROMPT_COPY } = require("../lib/guestPromptCopy.ts");
const { LANGUAGES } = require("../i18n/index.ts");
const read = (p) => fs.readFileSync(path.join(__dirname, "..", p), "utf8");

test("every interface language has the winning design's copy", () => {
  for (const { code } of LANGUAGES) {
    const c = GUEST_PROMPT_COPY[code];
    assert.ok(c, code);
    for (const key of ["title", "body", "listTitle", "saved", "later"]) {
      assert.ok(c[key], `${code}.${key}`);
      if (code !== "en") assert.notStrictEqual(c[key], GUEST_PROMPT_COPY.en[key], `${code}.${key}`);
    }
  }
});

test("the step shows one design and no longer rotates or counts the test", () => {
  assert.strictEqual(g.GUEST_PROMPT_WINNER, "v06");
  for (const f of ["components/GuestPromptStep.tsx", "hooks/useGuestPrompt.ts", "lib/funnel.ts"]) {
    assert.doesNotMatch(read(f), /from "@\/lib\/guestPromptTest"/, f);
  }
  assert.match(read("components/GuestPromptStep.tsx"), /GUEST_PROMPT_COPY\[language\]/);
});

test("every design of the ended test keeps its name for the admin table", () => {
  for (const v of g.GUEST_PROMPT_VARIANTS) assert.ok(g.GUEST_PROMPT_VARIANT_NAMES[v], v);
});

test("two-proportion p-value", () => {
  assert.strictEqual(g.twoProportionP(5, 0, 5, 100), 1);
  assert.ok(g.twoProportionP(10, 100, 10, 100) > 0.99);
  const p = g.twoProportionP(60, 500, 30, 500); // 12% vs 6%
  assert.ok(p > 0 && p < 0.01, String(p));
});
