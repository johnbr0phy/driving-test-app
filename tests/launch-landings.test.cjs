require("tsx/cjs");
require.extensions[".css"] = () => {}; // The browser loads the landing stylesheet.
const test = require("node:test");
const assert = require("node:assert/strict");
global.React = require("react");
const { StateExamLanding, stateLandingMetadata } = require("../components/exam/StateExamLanding.tsx");
const { ExamSampleQuestions, pickSampleQuestions, SAMPLE_COPY } = require("../components/exam/ExamSampleQuestions.tsx");
const { EXAM_VARIANTS, getExamById, stateBankTotal } = require("../lib/exams.ts");
const { getExamQuestions } = require("../lib/examData.ts");
const { STATE_FAMILY_REGISTRY } = require("../lib/stateFamilies.ts");
for (const family of STATE_FAMILY_REGISTRY) require("../lib/banks/" + family.bankModule + ".ts");

function landing(id) {
  const variant = getExamById(id);
  const { children } = StateExamLanding({ variant, shots: { mobile: "", desktop: "" } }).props;
  const schema = children.find(node => node.type === "script");
  const graph = JSON.parse(schema.props.dangerouslySetInnerHTML.__html)["@graph"];
  return {
    faqs: graph.find(node => node["@type"] === "FAQPage").mainEntity,
    samples: children.find(node => node.type === ExamSampleQuestions).props,
  };
}

test("the sample section uses the entire state bank, including all four notary tests", () => {
  for (const variant of EXAM_VARIANTS) {
    const { samples } = landing(variant.id);
    assert.equal(samples.page.questions, getExamQuestions(variant.id).length, variant.id);
  }
  assert.equal(landing("notary-ct").samples.page.questions, 200);
  assert.doesNotMatch(SAMPLE_COPY.en.sub(6, "200"), /each topic/);
});

test("each CNA state shows six local questions without repeating other states' prompts", () => {
  const seen = new Set();
  for (const exam of EXAM_VARIANTS.filter(v => v.variantOf === "cna")) {
    const { page } = landing(exam.id).samples;
    const bank = getExamQuestions(exam.id).filter(q => q.questionId !== page.tryId);
    const samples = pickSampleQuestions(bank, 6, true);
    assert.equal(samples.length, 6, exam.id);
    for (const q of samples) {
      assert.equal(q.sourceQuestionId, q.questionId);
      assert.ok(!seen.has(q.question), q.questionId);
      seen.add(q.question);
    }
  }
});

test("insurance FAQs use the official counts, including separate papers", () => {
  for (const [id, words] of [
    ["insurance-ct", ["130 scored", "15 unscored"]],
    ["pnc-ky", ["Property exam", "Casualty exam", "50 items"]],
    ["insurance-mt", ["36 scored", "42 scored"]],
    ["pnc-nv", ["100 general", "41 Nevada"]],
  ]) {
    const row = landing(id).faqs.find(f => f.name.startsWith("How many questions are on the real"));
    for (const word of words) assert.ok(row?.acceptedAnswer.text.includes(word), id + " " + word);
  }
  for (const id of ["notary-ct", "notary-ut", "insurance-co", "pnc-co"]) {
    const text = JSON.stringify(landing(id).faqs);
    assert.match(text, /practice target/);
    assert.doesNotMatch(text, /does not publish a single numeric/);
  }
  assert.doesNotMatch(JSON.stringify(landing("pnc-nd").faqs), /full-length/i);
});

test("a state landing counts the whole practice bank, and the main practice test by its own length", () => {
  const text = (node) => Array.isArray(node) ? node.map(text).join("")
    : node === null || node === undefined || typeof node === "boolean" ? ""
    : typeof node === "object" ? `\n${node.props.subtitle ?? ""}\n${text(node.props.children)}\n` : String(node);
  const grown = EXAM_VARIANTS.filter(v => v.stateBank);
  assert.ok(grown.some(v => v.variantOf === "pesticide") && grown.some(v => v.variantOf === "titleagent") && grown.some(v => v.variantOf === "realestatebroker"));
  for (const variant of EXAM_VARIANTS.filter(v => v.statePracticeCount)) {
    const total = stateBankTotal(variant);
    assert.equal(total, getExamQuestions(variant.id).length, variant.id);
    const page = text(StateExamLanding({ variant, shots: { mobile: "", desktop: "" } }));
    assert.ok(stateLandingMetadata(variant).description.startsWith(`${total} `), variant.id);
    for (const [, n] of page.matchAll(/(\d+) questions (?:covering|based on)/g)) assert.equal(Number(n), total, variant.id);
    assert.equal([...page.matchAll(/\d+ questions (?:covering|based on)/g)].length, 2, `${variant.id}: hero and closing line`);
    if (!variant.stateBank) continue;
    assert.ok(total > variant.questionsPerTest, variant.id);
    assert.ok(page.includes(`${variant.statePapers ? "Combined practice" : "Main practice test"}: ${variant.questionsPerTest} questions`), variant.id);
    const answer = landing(variant.id).faqs.find(f => f.name.endsWith("practice exam?") && f.name.startsWith("How many")).acceptedAnswer.text;
    if (variant.statePapers) assert.ok(answer.includes(`Combined practice uses the same ${variant.questionsPerTest} questions.`), variant.id);
    else assert.ok(answer.startsWith(`The main practice test has ${variant.questionsPerTest} questions.`), variant.id);
    assert.ok(answer.includes(`our full bank of ${total} questions`), variant.id);
  }
});
