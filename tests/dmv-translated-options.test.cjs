// A translated DMV option must say what the English option at the same letter says. In Dec 2026 some
// Spanish rows still had an older option order, so the app marked a wrong number as right.
const test = require('node:test');
const assert = require('node:assert/strict');
require('tsx/cjs');

const LETTERS = ['A', 'B', 'C', 'D'];
const WORDS = {
  'twenty-four': 24, 'twenty-five': 25, 'twenty-one': 21, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
  seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fifteen: 15, eighteen: 18, twenty: 20, thirty: 30,
};
const numbers = (text) => (text.replace(/(\d)[,.](?=\d{3}\b)/g, '$1').match(/\d+(?:\.\d+)?/g) || []).map(Number).sort((a, b) => a - b);
const spelled = (text) => Object.entries(WORDS).reduce((t, [w, n]) => t.replace(new RegExp(`\\b${w}\\b`, 'gi'), String(n)), text);

const english = new Map(require('../data/questions.json').map((q) => [q.questionId, q]));

for (const lang of ['es', 'ko', 'vi', 'zh']) {
  test(`${lang} DMV options keep the English order of their numbers`, () => {
    const swapped = [];
    for (const row of require(`../data/questions_${lang}.json`)) {
      const en = english.get(row.questionId);
      assert.ok(en, `${row.questionId} is not in the English bank`);
      assert.equal(row.correctAnswer, en.correctAnswer, `${row.questionId} has another key`);
      const own = LETTERS.map((l) => String(numbers(row[`option${l}`])));
      const plain = LETTERS.map((l) => String(numbers(en[`option${l}`])));
      const words = LETTERS.map((l) => String(numbers(spelled(en[`option${l}`]))));
      const moved = (a) => String([...a].sort()) === String([...own].sort()) && String(a) !== String(own);
      if (String(own) !== String(plain) && String(own) !== String(words) && (moved(plain) || moved(words))) swapped.push(row.questionId);
    }
    assert.deepEqual(swapped, []);
  });
}
