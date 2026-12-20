const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
require("tsx/cjs");
require("../lib/banks/huhorgasz.ts");

const { getExamById, examTestLength } = require("../lib/exams.ts");
const { examTestQuestions, getExamTrainingSetQuestions, shuffleQuestionOptions } = require("../lib/examTestGenerator.ts");
const { getSignIdForQuestion, signImagePath, signCreditText, SIGN_DESCRIPTIONS } = require("../lib/signImages.ts");
const { lockedTestIds, lockedTrainingParts } = require("../lib/examLocks.ts");
const { practicePassResult } = require("../lib/examScoring.ts");
const { examUi } = require("../lib/examUi.ts");
const credits = require("../public/signs/hu/fish/photos/credits.json");
const exam = getExamById("huhorgasz");

test("Hungarian angling mock matches the published length, time and pass mark", () => {
  assert.equal(examTestLength(exam, 5), 45);
  assert.equal(exam.mockExams.minutes, 60);
  assert.equal(practicePassResult(30, 45, exam.passPct), true);
  assert.equal(practicePassResult(29, 45, exam.passPct), false);
  assert.equal(practicePassResult(34, 50, exam.passPct), true);
  assert.equal(practicePassResult(33, 50, exam.passPct), false);
  assert.deepEqual(lockedTestIds(exam), [66703, 66704, 66705]);
  assert.deepEqual(lockedTrainingParts(exam).map(({set}) => set.setNumber), [3, 4]);
  assert.match(examUi("hu").mockStartTitle(exam.shortName, 1), /próbavizsga/);
  assert.match(examUi("hu").mockStartBody(45, 60), /60 perced van 45 kérdésre/);
});

test("35 text items and 10 photo IDs, with six native, two introduced and two protected or non-catchable fish", () => {
  const questions = examTestQuestions(exam, 5, "hu");
  assert.equal(new Set(questions.map(q => q.questionId)).size, 45);
  assert.equal(questions.filter(q => !getSignIdForQuestion(q.questionId)).length, 35);
  const photos = questions.filter(q => q.category === "hhHalfajok");
  assert.equal(photos.length, 10);
  const byFile = {
    "01.webp": "Ponty", "02.webp": "Compó", "04.webp": "Harcsa",
    "07.webp": "Dévérkeszeg", "08.webp": "Csuka", "10.webp": "Sügér",
    "06.webp": "Naphalnak", "09.webp": "Amur",
    "03.webp": "Kecsege", "05.webp": "Szivárványos öklének",
  };
  const training = getExamTrainingSetQuestions(exam, 3);
  const seen = new Set();
  for (const q of photos) {
    const image = getSignIdForQuestion(q.questionId);
    assert.match(image, /^hu\/fish\/photos\/\d{2}\.webp$/);
    const file = path.basename(image);
    seen.add(file);
    const bytes = fs.readFileSync(path.join(__dirname, "..", "public", signImagePath(image)));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    const shuffled = shuffleQuestionOptions(q);
    assert.equal(shuffled["option" + shuffled.correctAnswer], byFile[file]);
    const original = training.find(row => row.questionId === q.questionId);
    assert.notEqual(q.question, original.question);
    assert.deepEqual({ ...q, question: original.question }, original);
    assert.match(q.question, /kép/);
    assert.ok(SIGN_DESCRIPTIONS[image].length > 30);
    const text = [q.question, SIGN_DESCRIPTIONS[image]].join(" ").toLowerCase();
    assert.ok(!text.includes(byFile[file].toLowerCase()));
    if (credits[file].licence !== "Közkincs") {
      assert.ok(signCreditText(image).includes(credits[file].author));
      assert.ok(signCreditText(image).includes(credits[file].licenceUrl));
    }
  }
  assert.equal(seen.size, 10);
});

test("the four practice forms retain all original IDs with photos in free practice", () => {
  const forms = [1, 2, 3, 4].map(n => examTestQuestions(exam, n, "hu"));
  assert.ok(forms.every(form => form.length === 50));
  assert.equal(new Set(forms.flat().map(q => q.questionId)).size, 200);
  assert.ok(forms[0].some(q => q.question.includes("fénykép") && getSignIdForQuestion(q.questionId)));
});

test("photo captions credit the creator without naming the answer", () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const { QuestionImage } = require("../components/QuestionImage.tsx");
  const previous = globalThis.React;
  globalThis.React = React;
  try {
    for (const q of examTestQuestions(exam, 5).filter(q => q.category === "hhHalfajok")) {
      const html = renderToStaticMarkup(React.createElement(QuestionImage, { questionId: q.questionId }));
      assert.match(html, /<img lang="hu" alt="[^"]+"/);
      // The link URL may name the species. Check only the text shown to the learner.
      const visible = Array.from(html.matchAll(/>([^<>]+)</g), ([, text]) => text).join("");
      const file = path.basename(getSignIdForQuestion(q.questionId));
      const credit = credits[file];
      if (credit.licence !== "Közkincs") {
        assert.ok(visible.includes(credit.author) && visible.includes(credit.licence));
        assert.ok(html.includes(credit.sourceUrl));
      }
      assert.ok(!visible.toLowerCase().includes(q["option" + q.correctAnswer].toLowerCase()));
    }
  } finally {
    globalThis.React = previous;
  }
});
