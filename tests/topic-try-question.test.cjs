const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
// The teacher sample component imports the server-rendered KaTeX stylesheet.
require.extensions[".css"] = () => {};
const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
const { topicExams, examTopics, TOPIC_PAGE_SIZE } = require("../lib/topicPages.ts");
const { getExamQuestions } = require("../lib/examData.ts");
const { getSignIdForQuestion } = require("../lib/signImages.ts");
const { pickTeachSamples } = require("../components/teach/teachSamples.ts");
const { pickTeachSamplesV2 } = require("../components/teach/teachSamplesV2.ts");
const { lockedTrainingParts } = require("../lib/examLocks.ts");
const { getExamTrainingSetQuestions } = require("../lib/examTestGenerator.ts");
const { examSetId } = require("../lib/exams.ts");
const { topicExamsV2, examTopicsV2 } = require("../lib/v2/topicPages.ts");
const { topicPoolV2, topicQuestionsV2 } = require("../lib/v2/printable.ts");
const { drillQuestions, drillKey, heldOutTests } = require("../lib/v2/training.ts");
const { getBank } = require("../lib/v2/bank.ts");
const { v2Routes } = require("../lib/v2/registry.ts");
const { isDrillLocked } = require("../lib/v2/premium.ts");

test("a topic question belongs to the matching unlocked training part and is extra to the printed examples", () => {
  const covered = new Set();
  for (const e of topicExams()) {
    require(`../lib/banks/${e.id}.ts`);
    const bank = [...getExamQuestions(e.id)].sort((a, b) => a.questionId.localeCompare(b.questionId));
    const teacher = pickTeachSamples(e.id, bank);
    for (const topic of examTopics(e)) {
      const list = bank.filter(q => q.category === topic.key && !getSignIdForQuestion(q.questionId));
      const ids = new Set(list.slice(TOPIC_PAGE_SIZE).map(q => q.questionId));
      for (const q of teacher) ids.delete(q.questionId);
      const q = pickLandingTryQuestion(e.slug + "/dashboard", "en", { topic: { ids } });
      if (!q) continue;
      covered.add(e.id);
      assert.equal(q.category, topic.key);
      assert.ok(ids.has(q.questionId));
      const [, set, part] = q.practiceHref.match(/\/practice\/(\d+)(?:\?part=(\d+))?$/);
      assert.equal(q.setId, examSetId(e, Number(set)));
      assert.ok(!lockedTrainingParts(e).some(p => p.set.setNumber === Number(set) && p.part === Number(part || 1)));
      const pool = getExamTrainingSetQuestions(e, Number(set), part ? Number(part) : undefined, "en");
      assert.ok(pool.some(x => x.questionId === q.questionId));
    }
  }
  assert.ok(covered.has("cna") && covered.has("cdl") && covered.has("realestate"));
  assert.equal(pickLandingTryQuestion("/cdl/dashboard", "en", {topic: {ids: new Set(["unknown"])}}), null);
});

test("v2 cards continue in the same free drill and never show held-out or already printed questions", () => {
  const covered = new Set();
  for (const e of topicExamsV2()) {
    require(`../lib/v2/banks/${e.id}.ts`);
    const teacher = pickTeachSamplesV2(e);
    const routes = v2Routes(e);
    for (const topic of examTopicsV2(e)) {
      const ids = new Set(topicPoolV2(e.id, topic).map(q => q.id));
      for (const q of [...topicQuestionsV2(e.id, topic), ...teacher]) ids.delete(q.id);
      const q = pickLandingTryQuestion(routes.dashboard, "en", { topic: { ids, drillKey: topic.drillKey } });
      if (topic.drillKey && isDrillLocked(e, topic.drillKey, false)) assert.equal(q, null);
      if (!q) continue;
      covered.add(e.id);
      assert.ok(ids.has(q.questionId));
      const drill = e.drills.find(d => drillKey(e.id, d.key) === q.v2.drillKey);
      if (topic.drillKey) assert.equal(drill.key, topic.drillKey);
      assert.equal(isDrillLocked(e, drill.key, false), false);
      assert.equal(q.practiceHref, routes.drillQuestions(drill.key));
      const item = drillQuestions(getBank(e.id).questions, drill, e).find(x => x.id === q.questionId);
      assert.ok(item && !heldOutTests(e).includes(item.test));
      assert.equal(q.options[q.correctIndex], item.options[item.correct[0]]);
    }
  }
  assert.ok(covered.has("nclexpn") && covered.has("teas") && covered.has("asvab"));
});
