const test = require("node:test");
const assert = require("node:assert/strict");
const { packetFromBanks } = require("../scripts/translation-review.cjs");
const { rows, rowFingerprint, flags, reviewedMemory, plan } = require("../scripts/translation-preflight.cjs");
const source = { engine: "v1", exam: "alpha", baseLanguage: "en", language: "es" };
function inputs(pair = source, state = "GA", id = "GA-01", lineage = "NATIONAL-01") {
  const original = { questionId: id, type: "LIFEHEALTH", state, sourceQuestionId: lineage, category: "healthBasics",
    question: "Question?", optionA: "Yes", optionB: "No", optionC: "Maybe", optionD: "Never",
    correctAnswer: "A", correctIndex: 0, explanation: "A full source explanation." };
  const translated = { ...original, question: "¿Pregunta?", optionA: "Sí", optionB: "No", optionC: "Quizás", optionD: "Nunca",
    explanation: "Una explicación completa del original." };
  return [pair, [original], [translated], new Set([id]), {}, {}, {}];
}
function approval(input) {
  const packet = packetFromBanks(...input);
  const { engine, exam, baseLanguage, language, bankSha256 } = packet;
  return { engine, exam, baseLanguage, language, bankSha256, version: 1, verdict: "approved",
    reviewer: "test reader", author: "test author", reviewedAt: "2025-01-01",
    questionIds: packet.required, stimulusIds: packet.sampleStimuli.map(s => s.id), notes: "synthetic only" };
}
test("exact reviewed shared lineage can group across states; own state-law rows cannot", () => {
  const a = inputs();
  const b = inputs({ ...source, exam: "beta" }, "TX", "TX-01");
  assert.equal(rowFingerprint(rows(a)[0]), rowFingerprint(rows(b)[0]));
  const { memory } = reviewedMemory([{ inputs: a, record: approval(a) }]);
  assert.equal(plan([b], memory).priorExactMatches, 1);
  assert.equal(plan([a], memory).priorExactMatches, 0, "not its own prior record");
  assert.equal(plan([a,b], new Map()).uniqueReviewGroups, 1);
  assert.notEqual(rowFingerprint(rows(inputs(source, "GA", "GA-01", "GA-01"))[0]),
    rowFingerprint(rows(inputs(source, "TX", "TX-01", "TX-01"))[0]));
});
test("translation, source, scoring key, metadata and language changes never match", () => {
  const a = inputs(), b = inputs({ ...source, exam: "beta" }, "TX", "TX-01");
  const exact = rowFingerprint(rows(a)[0]);
  for (const [index, field, value] of [[1,"correctIndex",1],[1,"category","other"],[2,"optionA","No"],[1,"explanation","Changed original"]]) {
    const changed = inputs({...source, exam:"beta"}, "TX","TX-01");
    changed[index][0][field] = value;
    assert.notEqual(rowFingerprint(rows(changed)[0]), exact);
  }
  b[0].language = "fr";
  assert.notEqual(rowFingerprint(rows(b)[0]), exact);
});
test("only positive, current exact records and explicitly reviewed IDs enter memory", () => {
  const a = inputs();
  for (const i of Array.from({length:30},(_,i)=>i)) {
    const id = "Q"+i;
    a[1].push({...a[1][0], questionId:id, sourceQuestionId:id, question:"English "+id});
    a[2].push({...a[2][0], questionId:id, sourceQuestionId:id, question:"Spanish "+id});
    a[3].add(id);
  }
  const record = approval(a);
  const current = reviewedMemory([{inputs:a,record}]);
  assert.equal(current.memory.size, 20);
  const unsampled = rows(a).find(r=>!record.questionIds.includes(r.id));
  assert.ok(unsampled);
  assert.ok(!current.memory.has(rowFingerprint(unsampled)));
  assert.equal(reviewedMemory([{inputs:a,record:{...record,verdict:"rejected"}}]).memory.size,0);
  a[2].at(-1).explanation = "changed text";
  assert.equal(reviewedMemory([{inputs:a,record}]).memory.size,0);
});
test("shared stimuli and media prevent unsafe reuse; short and missing explanations are flagged", () => {
  const b = inputs({ ...source, engine: "v2" });
  b[1][0].stimulusId = b[2][0].stimulusId = "P";
  b[4].P = {text:"English"};
  b[5].P = {text:"Spanish"};
  const before = rowFingerprint(rows(b)[0]);
  b[5].P.text = "changed";
  assert.notEqual(rowFingerprint(rows(b)[0]),before);
  delete b[5].P;
  assert.equal(rowFingerprint(rows(b)[0]),null);
  b[5].P = {text:"Spanish",figure:{src:"/foo",alt:"image"}};
  assert.equal(rowFingerprint(rows(b)[0]),null);
  const r = rows(inputs())[0];
  r.original.explanation = "First source sentence. Second source sentence.";
  r.translated.explanation = "Una frase.";
  assert.ok(flags(r).some(f=>f.includes("short")));
  r.translated.explanation = "";
  assert.ok(flags(r).includes("missing explanation"));
});
test("missing or unknown translated IDs fail existing packet validation, not silent approval", () => {
  const a = inputs();
  a[2] = [];
  assert.throws(()=>plan([a],new Map()),/missing translated row/);
});
test("approved source-identical but different translation yields suggestion, never exact approval", () => {
  const a = inputs(), b = inputs({ ...source, exam: "beta" }, "TX", "TX-01");
  b[2][0].explanation = "Otra traducción de la explicación.";
  const {memory, sourceMemory} = reviewedMemory([{inputs:a,record:approval(a)}]);
  const report = plan([b],memory,sourceMemory);
  assert.equal(report.priorExactMatches,0);
  assert.equal(report.suggestedRows,1);
  assert.equal(report.uniqueReviewGroups,1);
  assert.equal(report.reviewBatches[0][0].alternatives[0].translated.explanation,a[2][0].explanation);
  b[1][0].correctAnswer = b[2][0].correctAnswer = "B";
  b[1][0].correctIndex = b[2][0].correctIndex = 1;
  assert.equal(plan([b],memory,sourceMemory).suggestedRows,0);
  b[1][0].correctAnswer = b[2][0].correctAnswer = "A";
  b[1][0].correctIndex = b[2][0].correctIndex = 0;
  b[1][0].optionA = "Maybe";
  assert.equal(plan([b],memory,sourceMemory).suggestedRows,0);
});
