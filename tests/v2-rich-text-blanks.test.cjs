require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');
const { RichTextStatic } = require('../components/v2/richTextNodes.tsx');
const render = text => renderToStaticMarkup(React.createElement(RichTextStatic, { text }));

test('reading completion blanks remain literal and do not underline intervening sentences', () => {
  for (const blank of ['___', '____', '_____']) {
    const text = `(31) ${blank} first sentence. (32) ${blank} second sentence.`;
    const html = render(text);
    assert.ok(html.includes(text));
    assert.doesNotMatch(html, /<u[ >]/);
    assert.ok(render(blank).includes('>' + blank + '</p>'));
  }
});

test('explicit underlining, other markup and cloze slots still render alongside blanks', () => {
  const html = render('____ __important words__ **bold** *italic* [[1]] ____');
  assert.match(html, /<u[^>]*>important words<\/u>/);
  assert.equal((html.match(/<u[ >]/g) || []).length, 1);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /_____ ____<\/p>/);
});

test('all TOEIC completion texts preserve their authored blanks without accidental underlines', () => {
  const bank = require('../data/v2/toeicread/questions.json');
  const passages = bank.stimuli.filter(s => /_{3,}/.test(s.text));
  assert.equal(passages.length, 8);
  for (const passage of passages) {
    const html = render(passage.text);
    assert.doesNotMatch(html, /<u[ >]/, passage.id);
    assert.equal((html.match(/_{3,}/g) || []).length, (passage.text.match(/_{3,}/g) || []).length, passage.id);
  }
});
