// The layout experiment is closed: A's Start button and playable card remain.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { resolve } = require("node:path");
const read = (path) => readFileSync(resolve(__dirname, "..", path), "utf8");

test("the landing keeps the Start action before the card and hides the card for returning visitors", () => {
  const hero = read("components/exam/ExamLandingHeroClient.tsx");
  assert.match(hero, /if \(tryQuestion && !returning\)/);
  assert.ok(hero.indexOf("{startPill(!tryQuestion.v2)}") < hero.indexOf("<LandingTryQuestion q="));
  assert.match(hero, /if \(tryQuestion\) return <LandingIntro subtitle=\{subtitle\} action=\{startPill\(\)\}/);
  assert.match(hero, /__html: LANDING_RESUME_SCRIPT/);
  assert.match(read("app/globals.css"), /\[data-try-first\]\[data-resume\] ~ \.try-card/);

});

test("old assignments and preview links cannot restore B or send experiment outcomes", () => {
  for (const path of [
    "components/exam/ExamLandingHeroClient.tsx",
    "components/exam/LandingTryQuestion.tsx",
    "components/admin/ABTestsTab.tsx",
    "app/globals.css",
    "lib/questionPicks.ts",
    "lib/funnel.ts",
    "lib/analytics.ts",
    "app/dmv/dashboard/page.tsx",
    "hooks/usePurchaseReturn.ts",
    "next.config.ts",
    "components/HomeHero.tsx",
  ]) {
    assert.doesNotMatch(read(path), /landingTryTest|LandingTryTestCard|noteLandingTry|data-ltq|tryq|try-play|LANDING_TRY_/, path);
  }
  for (const path of [
    "lib/landingTryTest.ts",
    "components/admin/LandingTryTestCard.tsx",
    "app/api/admin/landing-try-test/route.ts",
    "app/api/analytics/landing-try/route.ts",
  ]) {
    assert.equal(existsSync(resolve(__dirname, "..", path)), false, path);
  }
});
