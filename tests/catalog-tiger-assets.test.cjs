require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { getTigerAsset, getSiteTigerAsset, hasTigerSet } = require("../lib/tigerAssets.ts");

test("catalog exams reuse the relevant completed tiger set", () => {
  const cases = {
    acsmcpt: "nasm",
    ccsp: "cissp",
    wset3: "alcohol",
    "notary-ca": "notary",
    "notary-ny": "notary",
    cams: "cpafar",
    hkeaqe: "realestate",
    hkiiqe3: "insurance",
    sghi: "insurance",
  };
  for (const [exam, set] of Object.entries(cases)) {
    assert.equal(hasTigerSet(exam), true, exam);
    assert.equal(getTigerAsset(exam), `/tigers/${set}/tiger_face_03.png`, exam);
  }
});

test("exams without assigned artwork can still render the original site tiger", () => {
  assert.equal(hasTigerSet("new-exam-with-no-art-yet"), false);
  assert.equal(getTigerAsset("new-exam-with-no-art-yet"), getSiteTigerAsset());
});
