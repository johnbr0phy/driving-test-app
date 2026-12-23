require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { landingTigerFraming } = require("../components/exam/landingTigerScale.ts");

test("real estate and broker landing art is normalized, not other tiger expressions", () => {
  assert.deepEqual(landingTigerFraming("/tigers/realestate-lean/tiger_face_03.png"), {
    "--portrait-size": "117.2%", "--portrait-y": "97.6%",
  });
  assert.deepEqual(landingTigerFraming("/tigers/broker-lean/tiger_face_03.png"), {
    "--portrait-size": "113.8%", "--portrait-y": "95.2%",
  });
  for (const asset of [undefined, "/tiger_face_03.png", "/tigers/driving/tiger_face_03.png", "/tigers/realestate-lean/tiger_face_01.png"]) {
    assert.deepEqual(landingTigerFraming(asset), {});
  }
});

test("shared landing applies framing without changing the portrait layout box", () => {
  const hero = readFileSync("components/exam/ExamLandingHeroClient.tsx", "utf8");
  const css = readFileSync("components/exam/landingAnswerFirst.css", "utf8");
  assert.match(hero, /\.\.\.landingTigerFraming\(first\?\.mascot\)/);
  assert.match(css, /background: var\(--portrait\) center var\(--portrait-y, 100%\) \/ var\(--portrait-size, 100%\) auto no-repeat/);
});
