const test = require("node:test");
const assert = require("node:assert/strict");
const { newlyOffered, sampleIds, packetFromBanks, verifyRecord } = require("../scripts/translation-review.cjs");

const pair = { engine: "v1", exam: "demo", baseLanguage: "en", language: "es" };
const other = { ...pair, exam: "other" };
const v2 = { ...pair, engine: "v2" };

test("only a newly offered or restored exam language needs a record", () => {
  assert.deepEqual(newlyOffered([pair], [pair]), []);
  assert.deepEqual(newlyOffered([pair], []), []);
  assert.deepEqual(newlyOffered([], [pair]), [pair]); // new or previously hidden
  assert.deepEqual(newlyOffered([pair], [pair, other, v2]), [other, v2]);
  const french = { ...pair, language: "fr" };
  assert.deepEqual(newlyOffered([pair], [pair, french]), [french]);
  const nativeBaseChanged = { ...pair, baseLanguage: "fr" };
  assert.deepEqual(newlyOffered([pair], [nativeBaseChanged]), [nativeBaseChanged]);
});

test("the sample is spread across the bank and covers all items for small banks", () => {
  const ids = Array.from({ length: 230 }, (_, i) => "q" + i);
  const sample = sampleIds(ids);
  assert.equal(sample.length, 23);
  assert.equal(sample[0], ids[0]);
  assert.equal(sample.at(-1), ids.at(-1));
  assert.equal(new Set(sample).size, sample.length);
  assert.deepEqual(sampleIds(["a"]), ["a"]);
  assert.deepEqual(sampleIds(["a", "b"]), ["a", "b"]);
  assert.equal(sampleIds(Array.from({ length: 1000 }, (_, i) => String(i))).length, 40);
  assert.throws(() => sampleIds([]), /unique/);
  assert.throws(() => sampleIds(["a", "a"]), /unique/);
});

function fixture() {
  const source = Array.from({ length: 60 }, (_, i) => ({ id: String(i), stem: "English " + i, correct: 0, explanation: "English explanation", stimulusId: i === 0 ? "p" : undefined }));
  const translated = source.map(q => ({ ...q, stem: "Spanish " + q.id, explanation: "Spanish explanation" }));
  const stimuli = { p: { text: "English passage" } }, translatedStimuli = { p: { text: "Spanish passage" } };
  const ids = new Set(source.map(q => q.id));
  const report = () => packetFromBanks(v2, source, translated, ids, stimuli, translatedStimuli, {});
  return { source, translated, stimuli, translatedStimuli, ids, report };
}

function approvalFixture(report) {
  const { engine, exam, baseLanguage, language, bankSha256 } = report;
  return {
    version: 1, engine, exam, baseLanguage, language, bankSha256, verdict: "approved",
    author: "test author", reviewer: "test independent reader", reviewedAt: "2025-01-01",
    questionIds: report.required, stimulusIds: report.sampleStimuli.map(s => s.id),
    notes: "synthetic test record only",
  };
}

test("review evidence is bound to the entire source and translated bank, even unsampled items", () => {
  const { source, translated, translatedStimuli, report } = fixture();
  const before = report();
  const record = approvalFixture(before);
  assert.doesNotThrow(() => verifyRecord(record, before));
  assert.throws(() => verifyRecord(record, before, { ...record }), /fresh review/);
  const unsampled = source.findIndex(q => !before.required.includes(q.id));
  assert.notEqual(unsampled, -1);
  translated[unsampled].explanation = "Changed translation";
  assert.throws(() => verifyRecord(record, report()), /stale bankSha256/);
  translated[unsampled].explanation = "Spanish explanation";
  source[unsampled].explanation = "Changed original";
  assert.throws(() => verifyRecord(record, report()), /stale bankSha256/);
  source[unsampled].explanation = "English explanation";
  translatedStimuli.p.text = "Changed passage";
  assert.throws(() => verifyRecord(record, report()), /stale bankSha256/);
});

test("missing sample items, self-review, absent passages and rejected reviews cannot pass", () => {
  const report = fixture().report();
  const record = approvalFixture(report);
  assert.throws(() => verifyRecord({ ...record, reviewer: " TEST AUTHOR " }, report), /distinct/);
  assert.throws(() => verifyRecord({ ...record, verdict: "rejected" }, report), /approve/);
  assert.throws(() => verifyRecord({ ...record, questionIds: record.questionIds.slice(1) }, report), /spread sample/);
  assert.throws(() => verifyRecord({ ...record, questionIds: [...record.questionIds, "missing"] }, report), /absent/);
  assert.throws(() => verifyRecord({ ...record, stimulusIds: [] }, report), /shared passages/);
  assert.throws(() => verifyRecord({ ...record, reviewedAt: "2025-02-30" }, report), /date/);
  assert.throws(() => verifyRecord({ ...record, notes: "" }, report), /findings/);
});

test("partial V2 overlays sample only translated questions, while source hash includes all items", () => {
  const { source, translated, stimuli, translatedStimuli } = fixture();
  const translatedIds = new Set(["0", "1", "2"]);
  const report = packetFromBanks(v2, source, translated, translatedIds, stimuli, translatedStimuli);
  assert.equal(report.questionCount, 3);
  assert.deepEqual(report.required, ["0", "1", "2"]);
  assert.throws(() => packetFromBanks(v2, source, translated, new Set(["bad"]), stimuli, translatedStimuli), /unknown/);
  assert.throws(() => packetFromBanks(v2, source, translated.slice(1), translatedIds, stimuli, translatedStimuli), /missing translated row/);
});
