// Teacher pages print real questions from the exam's own bank
// (components/teach/teachSamples.ts, docs/claude/seo.md), never one the
// landing or a topic page already shows.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pickTeachSamples, TEACH_SAMPLE_COUNT } = require("../components/teach/teachSamples.ts");
const { pickSampleQuestions } = require("../components/exam/ExamSampleQuestions.tsx");
const { getExamQuestions } = require("../lib/examData.ts");
const { getExamById } = require("../lib/exams.ts");
const { teachPageTests } = require("../lib/teachPages.ts");
const { TOPIC_PAGE_SIZE, hasTopicPages } = require("../lib/topicPages.ts");
const { getSignIdForQuestion } = require("../lib/signImages.ts");

const v1Tests = teachPageTests().filter((t) => getExamById(t.id) && fs.existsSync(path.join(__dirname, `../lib/banks/${t.id}.ts`)));

test("every v1 teacher page gets at least three samples from its own bank", () => {
  assert.ok(v1Tests.length > 100, `only ${v1Tests.length} v1 teacher pages found`);
  for (const t of v1Tests) {
    require(`../lib/banks/${t.id}.ts`);
    const bank = getExamQuestions(t.id);
    const ids = new Set(bank.map((q) => q.questionId));
    const sample = pickTeachSamples(t.id, bank);
    assert.ok(sample.length >= 3 && sample.length <= TEACH_SAMPLE_COUNT, `${t.id}: ${sample.length} samples`);
    for (const q of sample) assert.ok(ids.has(q.questionId), `${t.id}: ${q.questionId} is not in its bank`);
    assert.equal(new Set(sample.map((q) => q.category)).size, sample.length, `${t.id}: one sample per topic`);
  }
});

test("teacher samples never repeat the landing's or a topic page's questions", () => {
  for (const t of v1Tests) {
    const bank = getExamQuestions(t.id);
    const taken = new Set(pickSampleQuestions(bank, Number.MAX_SAFE_INTEGER).map((q) => q.questionId));
    if (hasTopicPages(t.id)) {
      const byCategory = new Map();
      for (const q of [...bank].sort((a, b) => a.questionId.localeCompare(b.questionId))) {
        if (getSignIdForQuestion(q.questionId)) continue;
        byCategory.set(q.category, [...(byCategory.get(q.category) ?? []), q]);
      }
      for (const list of byCategory.values()) for (const q of list.slice(0, TOPIC_PAGE_SIZE)) taken.add(q.questionId);
    }
    for (const q of pickTeachSamples(t.id, bank)) assert.ok(!taken.has(q.questionId), `${t.id}: ${q.questionId} is already on another page`);
  }
});

test("the teacher page has no broken own-questions answer", () => {
  const page = fs.readFileSync(path.join(__dirname, "../app/teach/[exam]/page.tsx"), "utf8");
  assert.doesNotMatch(page, /turn its own \$\{course/, "the course phrase reads 'its own a ... course material'");
  assert.match(page, /pickTeachSamples/);
});
