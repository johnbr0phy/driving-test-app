// Many Norway stems say "this sign" or "this mark", so every mapped question needs its picture,
// its alt text and a real question behind it, and no stem may point at a missing picture.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SIGN_BY_QUESTION_ID, SIGN_DESCRIPTIONS } = require('../lib/signImages.ts');

const root = path.join(__dirname, '..');
const banks = ['nocarb-questions', 'nocarb-questions_en', 'nomc-questions', 'norway-boating-licence-questions']
  .map((f) => JSON.parse(fs.readFileSync(path.join(root, 'data', `${f}.json`), 'utf8')));
const questions = new Map(banks.flat().map((q) => [q.questionId, q]));
const mapped = Object.entries(SIGN_BY_QUESTION_ID).filter(([id, pic]) => id.startsWith('NO') && pic.startsWith('no/'));

test('every Norway picture has a question, a file and alt text', () => {
  assert.ok(mapped.length > 80, String(mapped.length));
  for (const [id, pic] of mapped) {
    assert.ok(questions.has(id), id);
    assert.ok(fs.existsSync(path.join(root, 'public', 'signs', `${pic}.svg`)), pic);
    assert.ok(SIGN_DESCRIPTIONS[pic], pic);
  }
});

test('a Norway stem that points at a picture has one', () => {
  const points = /\b(dette|denne|disse)\s+(\p{L}+\s+)?(skiltet|merket|signalet|signalene|lanternene|underskiltet|fareskiltet|bøyen|flagget|signalflagget)\b|på bildet|kartutsnittet|\bthis (sign|signal|marking)\b|in the picture/iu;
  const missing = banks.flat().filter((q) => points.test(q.question) && !SIGN_BY_QUESTION_ID[q.questionId]).map((q) => `${q.questionId}: ${q.question}`);
  assert.deepEqual(missing, []);
});
