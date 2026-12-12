// Question queries in the weekly Search Console report (lib/gscQuestions.ts).
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { QUESTION_QUERY, faqQuestionsFromHtml, faqMatch, questionAction } = require("../lib/gscQuestions.ts");

const FAQS = [
  "How many questions are on the California permit test?",
  "What score do I need to pass the California DMV test?",
  "How old do I have to be to get a learner's permit in California?",
  "What happens if I fail the California permit test?",
  "What is on the California permit test?",
];

test("picks queries phrased as questions only", () => {
  assert.ok(QUESTION_QUERY.test("how many questions on ca permit test"));
  assert.ok(QUESTION_QUERY.test("Can you use a calculator on the hesi"));
  assert.ok(!QUESTION_QUERY.test("california permit test"));
  assert.ok(!QUESTION_QUERY.test("however permit test"));
});

test("reads FAQ questions from JSON-LD", () => {
  const html = `<script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Is it \\"free\\"?","acceptedAnswer":{}},{"@type":"Question","name":"How long is it?"}]}</script>`;
  assert.deepStrictEqual(faqQuestionsFromHtml(html), ['Is it "free"?', "How long is it?"]);
});

test("matches a query to the FAQ that answers it, ignoring the exam's own words", () => {
  assert.strictEqual(faqMatch("how many questions on california permit test", FAQS), FAQS[0]);
  assert.strictEqual(faqMatch("what happens if you fail the permit test california", FAQS), FAQS[3]);
  assert.strictEqual(faqMatch("how much does the california permit test cost", FAQS), null);
  assert.strictEqual(faqMatch("how many questions", []), null);
});

test("actions", () => {
  assert.strictEqual(questionAction({ position: 2, ctr: 0.02, answeredBy: FAQS[0] }), "Title fix");
  assert.strictEqual(questionAction({ position: 6, ctr: 0.02, answeredBy: FAQS[0] }), "Answered");
  assert.strictEqual(questionAction({ position: 9, ctr: 0.01, answeredBy: null }), "Add FAQ");
  assert.strictEqual(questionAction({ position: 35, ctr: 0, answeredBy: null }), "No page");
});

test("a page that could not be fetched is unknown, never Add FAQ", () => {
  assert.strictEqual(questionAction({ position: 9, ctr: 0.01, answeredBy: null, faqRead: false }), "Page not read");
  assert.strictEqual(questionAction({ position: 35, ctr: 0, answeredBy: null, faqRead: false }), "Page not read");
  // A low click rate on page 1 is a title problem whatever the FAQ says.
  assert.strictEqual(questionAction({ position: 2, ctr: 0.02, answeredBy: null, faqRead: false }), "Title fix");
  assert.strictEqual(questionAction({ position: 9, ctr: 0.01, answeredBy: null, faqRead: true }), "Add FAQ");
});

test("the report uses the ranking page's own numbers and keeps fetch failures unknown", () => {
  const src = fs.readFileSync(path.join(__dirname, "../scripts/gsc-report.ts"), "utf8");
  assert.match(src, /faqCache = new Map<string, string\[\] \| null>/);
  assert.doesNotMatch(src, /faqCache\.set\(u, \[\]\)/);
  assert.match(src, /position: p\.position/);
});

test("the report has the section and heartbeat count", () => {
  const src = fs.readFileSync(path.join(__dirname, "../scripts/gsc-report.ts"), "utf8");
  assert.match(src, /## Question queries/);
  assert.match(src, /questions: open\.length/);
});
