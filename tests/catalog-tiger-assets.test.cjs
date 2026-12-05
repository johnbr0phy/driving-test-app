require("tsx/cjs");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { createHash } = require("node:crypto");
const assert = require("node:assert/strict");
const { getTigerAsset, getSiteTigerAsset, hasTigerSet } = require("../lib/tigerAssets.ts");

test("catalog exams reuse the relevant completed tiger set", () => {
  const cases = {
    acsmcpt: "nasm",
    ccsp: "cissp",
    wset3: "alcohol",
    "notary-ca": "notary",
    "notary-ny": "notary",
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


test("the four previously generic exams each use a complete distinct tiger set", () => {
  const hashes = new Set();
  for (const id of ["cams", "hkeaqe", "hkiiqe3", "sghi"]) {
    assert.equal(hasTigerSet(id), true, id);
    assert.equal(getTigerAsset(id), `/tigers/${id}/tiger_face_03.png`);
    for (let expression = 1; expression <= 8; expression++) {
      const expected = `/tigers/${id}/tiger_face_0${expression}.png`;
      assert.equal(getTigerAsset(id, expression), expected);
      const png = readFileSync(join(__dirname, "..", "public", expected));
      assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(png.readUInt32BE(16), 512);
      assert.equal(png.readUInt32BE(20), 512);
      assert.ok(png[25] === 6 || (png[25] === 3 && png.includes(Buffer.from("tRNS"))));
      const hash = createHash("sha256").update(png).digest("hex");
      assert.ok(!hashes.has(hash), expected + " must be distinct");
      hashes.add(hash);
    }
  }
});
