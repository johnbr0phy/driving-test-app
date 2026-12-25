require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { getExamById } = require("../lib/exams");
const { getSignIdForQuestion, signImagePath } = require("../lib/signImages");
const { RADIOLOGY_IMAGES } = require("../lib/radiologyImages");
const { generateExamTest, shuffleQuestionOptions } = require("../lib/examTestGenerator");
require("../lib/banks/abrcore");

test("ABR Core uses every question once across four mixed forms and preserves the correct text", () => {
  const exam = getExamById("abrcore");
  assert.equal(exam.passPct, null);
  const ids = new Set();
  for (let n = 1; n <= 4; n++) {
    const questions = generateExamTest(exam, n);
    assert.equal(questions.length, 50);
    assert.equal(new Set(questions.map(q => q.category)).size, 14);
    assert.ok(questions.some(q => RADIOLOGY_IMAGES[q.questionId]));
    for (const q of questions) {
      assert.ok(!ids.has(q.questionId), q.questionId);
      ids.add(q.questionId);
      const shuffled = shuffleQuestionOptions(q);
      assert.equal(shuffled["option" + shuffled.correctAnswer], q["option" + q.correctAnswer]);
    }
  }
  assert.equal(ids.size, 200);
  for (const [id, image] of Object.entries(RADIOLOGY_IMAGES)) {
    assert.ok(ids.has(id), id);
    assert.ok(image.alt && image.author && image.label);
    assert.ok(["CC0", "Public domain"].includes(image.license));
    assert.equal(signImagePath(getSignIdForQuestion(id)), image.src);
    if (image.src.startsWith("/")) {
      assert.ok(fs.existsSync(path.join(__dirname, "../public", image.src)));
      assert.match(image.page, /^https:\/\/github\.com\/dfsp-spirit\/sub-01\//);
    } else {
      assert.match(image.src, /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\//);
      assert.match(image.page, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  }
});
