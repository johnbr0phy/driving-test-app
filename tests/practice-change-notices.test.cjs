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

test("2027 application, fee and sitting changes stay scoped to the right event", () => {
  const fact = (id, label) => EXAM_FACTS[id].rows.find(row => row.label === label).value;
  for (const id of ["sgbtt", "sgftt", "sgrtt"]) {
    assert.match(fact(id, "Theory test fee"), /S\$7\.20.*S\$8\.00 from 13 March 2027/);
  }
  assert.match(fact("cscs", "Separate card fee"), /£42.*1 February 2027.*Apprentice cards remain free/);
  assert.ok(EXAM_FACTS.cscs.rows.some(row => row.value === "£23.50"));
  assert.match(fact("ccs", "Applications from May 3, 2027"), /diploma or equivalent plus/);
  assert.match(fact("vicsel", "Year 9 entry in 2028"), /5 June 2027/);
  assert.match(fact("aissee", "Class 6 exam"), /January 31, 2027.*4:30 pm IST/);
  assert.match(EXAM_FACTS.aissee.source.name, /AISSEE-2027/);
  assert.match(EXAM_FACTS.aissee.basedOn, /AISSEE-2026.*practice content/);
});

test("NASAA retake windows and Wyoming residency requirements stay distinct", () => {
  for (const id of ["series63", "series65", "series66"]) {
    const retake = examCostRows(id).find(row => row.label === "Retakes");
    assert.match(retake.url, /nasaa\.org/);
    assert.match(retake.value, /30 days.*third failure within two years.*60 days.*January 4, 2027.*180 days/);
    assert.ok(EXAM_FACTS[id].rows.some(row => row.value.includes("In-person testing only")));
  }
  for (const id of ["insurance-wy", "pnc-wy"]) {
    const row = facts[id].rows.find(row => row.label === "Resident applications");
    assert.match(row.value, /January 1, 2027.*fingerprints.*FBI.*resident.*transfers/);
    assert.equal(row.url, "https://doi.wyo.gov/");
  }
});

test("DMV study and licensing guidance does not imply a wrong answer", () => {
  for (const [code, date, languages] of [
    ["WA", "January 1", ["en", "es", "ko", "vi", "zh"]],
    ["MN", "January 1", ["en", "es", "vi"]],
    ["MS", "July 1", ["en", "es"]],
  ]) {
    for (const lang of languages) {
      const html = renderToStaticMarkup(DmvRuleChange({code, lang}));
      assert.ok(html.includes('lang="' + lang + '"'));
      assert.match(html, /2027/);
      if (lang === "en") {
        assert.ok(html.includes(date + ", 2027"));
        assert.doesNotMatch(html, /practice answers/);
      }
    }
  }
});

test("each CCA form fits both outlines without assuming every new task is covered", () => {
  require("../lib/banks/cca");
  const exam = require("../lib/exams").getExamById("cca");
  const { examTestQuestions } = require("../lib/examTestGenerator");
  const seen = new Set();
  for (let n = 1; n <= exam.testCount; n++) {
    const counts = {};
    const questions = examTestQuestions(exam, n);
    assert.equal(questions.length, 50);
    for (const q of questions) {
      seen.add(q.questionId);
      counts[q.category] = (counts[q.category] || 0) + 1;
    }
    assert.deepEqual([
      counts.ccaIcdcm + counts.ccaPcs + counts.ccaCpt + counts.ccaEm,
      counts.ccaPayment + counts.ccaClaims,
      counts.ccaRecords, counts.ccaCompliance, counts.ccaIt, counts.ccaPrivacy,
    ], [16, 12, 7, 7, 4, 4]);
  }
  assert.equal(seen.size, 200);
});

test("both payroll exams change law years on September 4, 2027", () => {
  for (const id of ["cpp", "fpc"]) {
    const rows = EXAM_FACTS[id].rows;
    assert.match(rows.find(r => r.label.endsWith("September 3, 2027")).value, /January 1, 2026/);
    assert.match(rows.find(r => r.label === "September 4, 2027 to September 1, 2028").value, /January 1, 2027.*practice questions use 2026/);
  }
});

test("local requirements stay specific to vehicle, region and test date", () => {
  const notice = (id, label) => EXAM_FACTS[id].rows.find(row => row.label === label).value;
  for (const id of ["fitheory", "fimoto", "fitruck"]) {
    assert.match(notice(id, "From 1 January 2027"), /before 29 May 2026.*standard theory test.*31 December 2026/);
  }
  assert.match(notice("ukseru", "From 4 January 2027"), /private hire vehicle is exempt/);
  assert.match(notice("ukcabseru", "From 4 January 2027"), /Taxi drivers.*designated position/);
  for (const lang of ["en", "es", "vi", "ko", "zh"]) {
    const html = renderToStaticMarkup(DmvRuleChange({ code: "MD", lang }));
    assert.ok(html.includes('lang="' + lang + '"'));
    assert.match(html, /mva\.maryland\.gov/);
    assert.doesNotMatch(html, /practice answers/);
  }
  assert.match(facts["cna-ma"].rows.find(r => r.label === "Exam transition").value, /expects.*early 2027/);
  assert.match(notice("sat", "From spring 2027"), /does not count toward your total/);
});

test("California's 2027 notarial fees leave the immigration form limit separate", () => {
  const bank = require("../data/notary-ca-questions.json");
  const answer = id => {
    const row = bank.find(q => q.questionId === "CANOT-" + id);
    return row["option" + row.correctAnswer];
  };
  assert.deepEqual(["001", "002", "003", "004", "005", "006", "007", "029", "030"].map(
    n => answer("FEE-" + n)
  ), ["$20 per signature", "$60", "$20", "Taking a deposition", "$59", "$12",
    "Certifying a power of attorney copy", "$40", "$80"]);
  assert.equal(answer("IMM-003"), "$15 per person per set");
  assert.doesNotMatch(facts["notary-ca"].rows.find(r => r.label === "Notary fees").value, /still use/);
});

test("R-410A installation dates depend on the equipment and scope of the permit", () => {
  const bank = require("../data/r410a-questions.json");
  const [split, vrf, permit] = ["016", "021", "022"].map(
    n => bank.find(q => q.questionId === "R410A-REG-" + n)
  );
  for (const q of [split, vrf]) assert.match(q.explanation, /700 or more/);
  assert.match(split["option" + split.correctAnswer], /before 2025/);
  assert.equal(vrf["option" + vrf.correctAnswer], "January 1, 2027");
  assert.equal(permit["option" + permit.correctAnswer], "January 1, 2028");
  assert.match(permit.explanation, /before October 5, 2023.*specify.*for that system/);
  for (const q of [vrf, permit]) assert.match(q.explanation, /before January 1, 2026/);
});

test("both UK theory banks teach AED use and keep adult CPR practice", () => {
  const { getExamById } = require("../lib/exams");
  const { examTestQuestions, getExamTrainingSetQuestions } = require("../lib/examTestGenerator");
  for (const id of ["ukcar", "ukmoto"]) {
    require("../lib/banks/" + id);
    const exam = getExamById(id);
    const tests = [1, 2, 3, 4].flatMap(n => examTestQuestions(exam, n));
    const sets = exam.trainingSets.flatMap(s => getExamTrainingSetQuestions(exam, s.setNumber));
    for (const rows of [tests, sets]) {
      assert.equal(new Set(rows.map(q => q.questionId)).size, 200);
      assert.ok(rows.some(q => /defibrillator/i.test(q["option" + q.correctAnswer]) && /AED/.test(q.explanation)));
      assert.ok(rows.some(q => /adult/.test(q.question) && /5 to 6/.test(q["option" + q.correctAnswer])));
    }
    assert.match(EXAM_FACTS[id].rows.find(r => r.label === "First aid").value, /CPR.*AED/);
  }
});
