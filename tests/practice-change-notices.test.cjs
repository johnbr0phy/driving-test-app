require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { examCostsChecked, examCostRows, EXAM_FACTS } = require("../lib/examFacts");
const facts = require("../lib/stateExamFacts.json");
global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { DmvRuleChange } = require("../components/dmv/DmvRuleChange");

test("producer exam changes only apply to their own jurisdiction and license", () => {
  assert.match(facts["insurance-nh"].rows.find(row => row.label === "Vendor").value, /ended July 6, 2026.*12-63/);
  assert.doesNotMatch(facts["pnc-nh"].rows.find(row => row.label === "Vendor").value, /12-63/);
  for (const prefix of ["insurance", "pnc"]) {
    const vendor = state => facts[prefix + "-" + state].rows.find(row => row.label === "Vendor");
    assert.match(vendor("ca").value, /January 1, 2027.*in person/);
    assert.doesNotMatch(vendor("ca").value, /online remote/);
    assert.match(vendor("ut").value, /December 28, 2026.*PSI.*January 4, 2027/);
  }
});

test("booking notices keep each cutoff and the source check date separate", () => {
  const fee = examCostRows("nmls").find(row => row.label === "Exam fee");
  assert.match(fee.value, /\$110.*\$120 from March 1, 2027/);
  assert.equal(examCostsChecked("nmls"), "2026-12-26");
  assert.equal(examCostsChecked("sie"), require("../lib/examCosts.json").checked);
  for (const exam of ["series26", "series57", "series79", "series99"]) {
    const retake = examCostRows(exam).find(row => row.label === "Retakes");
    assert.match(retake.value, /January 19, 2027.*15 calendar days.*60.*two years/);
    assert.match(retake.url, /finra.org\/rules-guidance\/notices\/26-18/);
  }
  assert.match(EXAM_FACTS.phnle.rows.find(row => row.label === "2027 PRC dates").value, /May 17–18 and November 20–21/);
});

test("held DMV corrections link to official guidance only in the affected states", () => {
  for (const [code, languages] of Object.entries({ CA: ["en","es","vi","ko","zh"], VA: ["en","es","vi","ko","zh"], NH: ["en","es"], CO: ["en","es"] })) {
    for (const lang of languages) {
      const html = renderToStaticMarkup(DmvRuleChange({code, lang}));
      assert.ok(html.includes('lang="' + lang + '"'));
      assert.match(html, /https:\/\/[^/]+\.gov\/.*2027/);
    }
  }
  assert.equal(DmvRuleChange({code: "TX", lang: "en"}), null);
});
