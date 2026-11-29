require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");

test("paywalls can open from stats without computing a personal or community sample for the offer", () => {
  for (const path of ["app/stats/page.tsx", "components/exam/ExamStatsPage.tsx", "components/v2/StatsV2.tsx", "components/results/ResultsDebriefBody.tsx"]) {
    const page = readFileSync(path, "utf8");
    assert.doesNotMatch(page, /statsPaywallPreview|previewContext|communityQuestionSample|personalTopicSample/);
    assert.match(page, /(?:<PaywallModal|<V2Paywall)/);
  }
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
