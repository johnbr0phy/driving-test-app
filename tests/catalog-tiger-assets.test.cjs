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


test("the new exam and real estate mascot sets contain eight distinct sprites each", () => {
  const hashes = new Set();
  for (const id of ["cams", "hkiiqe3", "sghi", "realestate-lean", "broker-lean"]) {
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

test("real estate families use the correct suit and share card without changing related exams", () => {
  const { ALL_EXAMS } = require("../lib/exams.ts");
  const { shareImageUrl } = require("../lib/shareImageUrl.ts");
  const states = ALL_EXAMS.filter(exam => exam.id.startsWith("realestate-")).map(exam => exam.id);
  assert.ok(states.length > 0);
  const blue = ["realestate", "appraiser", "titleagent", "bcrealestate", "nzrealestate", "sgres", "hkeaqe", ...states];
  const green = ["realestatebroker", "aerera", "phrebroker"];
  for (const [ids, set] of [[blue, "realestate-lean"], [green, "broker-lean"]]) {
    for (const id of ids) {
      assert.equal(hasTigerSet(id), true, id);
      for (let i = 1; i <= 8; i++) {
        assert.equal(getTigerAsset(id, i), `/tigers/${set}/tiger_face_0${i}.png`, id);
      }
      assert.equal(shareImageUrl(id), `/og/${id}?v=realestate-lean-1`, id);
    }
  }
  assert.equal(getTigerAsset("nmls"), "/tigers/nmls/tiger_face_03.png");
  assert.doesNotMatch(shareImageUrl("nmls"), /realestate-lean/);
});

test("perfect scores use the Premium crown and lower scores use their own faces", () => {
  const { getTigerFace } = require("../lib/resultsCopy.ts");
  const scores = [[100, 1], [99, 2], [85, 2], [84, 3], [70, 3], [69, 4], [55, 4], [54, 5], [40, 5], [39, 6], [25, 6], [24, 7], [10, 7], [9, 8], [0, 8]];
  for (const id of ["realestate-ca", "hkeaqe", "realestatebroker", "aerera", "phrebroker", "cams", "hkiiqe3", "sghi"]) {
    assert.equal(getTigerFace(100, id), getTigerAsset(id, 1), id);
    assert.equal(getTigerAsset(id), getTigerAsset(id, 3), id);
    for (const [score, face] of scores) assert.equal(getTigerFace(score, id), getTigerAsset(id, face), `${id} at ${score}%`);
  }
});
