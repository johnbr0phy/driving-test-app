require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { personalTopicSample, communityQuestionSample, dmvHeaderStatsContext } = require("../lib/statsPaywallPreview.ts");

test("personal previews use recorded answers and group repeated topics", () => {
  const rows = [
    { question: "Rules", timesAnswered: 12, correct: 11 },
    { question: "Signs", timesAnswered: 2, correct: 1 },
    { question: "Signs", timesAnswered: 4, correct: 1 },
    { question: "Unseen", timesAnswered: 0, correct: 0 },
  ];
  assert.deepEqual(personalTopicSample(rows, q => q), { label: "Signs", total: 6, correct: 2 });
  assert.equal(personalTopicSample(rows.slice(-1), q => q), undefined);
});

test("community samples are explicitly attributed and require recorded answers", () => {
  assert.deepEqual(communityQuestionSample({ question: "Sign meaning", wrong: 9, total: 12 }), {
    label: "Sign meaning", correct: 3, total: 12, community: true,
  });
  assert.equal(communityQuestionSample(), undefined);
  assert.equal(communityQuestionSample({ question: "Unseen", wrong: 0, total: 0 }), undefined);
});

test("DMV stats headers show totals from recorded practice and omit personal stats when empty", () => {
  assert.equal(dmvHeaderStatsContext([]).stat, undefined);
  const context = dmvHeaderStatsContext([
    { timesCorrect: 2, timesAnswered: 3 },
    { timesCorrect: 1, timesAnswered: 4 },
  ]);
  assert.deepEqual(context.stat, { label: "DMV practice answers", correct: 3, total: 7 });
  assert.equal(context.examId, "dmv");
});

test("upgrade returns preserve exact exam branding and exempt fully free courses", () => {
  const { upgradeCourse } = require("../lib/upgradeCourse.ts");
  assert.equal(upgradeCourse("/create"), undefined);
  assert.equal(upgradeCourse("/rbt/dashboard?tab=stats").id, "rbt");
  const california = upgradeCourse("/real-estate/ca/dashboard?tab=stats");
  assert.equal(california.id, "realestate-ca");
  assert.equal(california.familyId, "realestate");
  assert.equal(upgradeCourse("/ccat/dashboard").free, false);
  assert.equal(upgradeCourse("/sat/dashboard").free, true);
  assert.equal(upgradeCourse("/dmv/dashboard").id, "dmv");
});
