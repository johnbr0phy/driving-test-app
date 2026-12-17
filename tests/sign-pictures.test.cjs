// Stems of these tests say "this sign", so every mapped question needs its picture, its alt text
// and a real question behind it in every language, and no stem may point at a missing picture.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SIGN_BY_QUESTION_ID, SIGN_DESCRIPTIONS } = require('../lib/signImages.ts');

const root = path.join(__dirname, '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'data', `${f}.json`), 'utf8'));
const groups = {
  'HUKRZ-': ['hungary-kresz-questions', 'hungary-kresz-questions_hu'].map(read),
  'BEDRV-': ['belgium-driving-questions', 'belgium-driving-questions_nl', 'belgium-driving-questions_fr'].map(read),
  'MYKPP-': [read('malaysia-kpp-questions')],
  'PHLTO-': [read('philippines-lto-questions')],
  'FITHE-': ['finland-driving-theory-questions', 'finland-driving-theory-questions_fi'].map(read),
  'DKTEO-': ['denmark-driving-theory-questions', 'denmark-driving-theory-questions_da'].map(read),
  'BEMOTO-': [read('belgium-motorcycle-questions')],
  'U-': ['questions', 'questions_es', 'questions_ko', 'questions_vi', 'questions_zh'].map(read),
};

test('every picture has a question, a file and alt text', () => {
  for (const [prefix, banks] of Object.entries(groups)) {
    const mapped = Object.entries(SIGN_BY_QUESTION_ID).filter(([id]) => id.startsWith(prefix));
    assert.ok(mapped.length > 20, `${prefix} ${mapped.length}`);
    for (const [id, pic] of mapped) {
      for (const bank of banks) assert.ok(bank.some((q) => q.questionId === id), id);
      const file = path.join(root, 'public', 'signs', `${pic}.svg`);
      assert.ok(fs.existsSync(file), pic);
      assert.ok(SIGN_DESCRIPTIONS[pic], pic);
      const svg = fs.readFileSync(file, 'utf8');
      assert.ok(!/<script|<image|https?:\/\/(?!www\.w3\.org|creativecommons|purl|sodipodi|www\.inkscape)/.test(svg), `${pic} loads something`);
    }
  }
});

test('a stem that points at a picture has one', () => {
  const points = /\bthis (\w+ )?(sign|cross|marking|arrow|triangle|line|signal|plate|light|traffic light|box)\b|\bthese (signs|posts|two lines)\b|like this\b|\b(dit|deze) (\w+ )?(\w*bord|borden|kruis|markering|streep|twee strepen|signaal)\b|\b(ce|cette|ces) (signal|signaux|croix|marquage|ligne|deux lignes)\b|(^|\s)(ez a|ezt a|ehhez a|e|e kék) (\p{L}+ )?(tábl|háromszög)|\b(denne|dette|disse) (\p{L}+ )?(tavle|tavler|skilt|symbol|signal|linje|linjer|pil)\b|(^|\s)(tämä|tämän|tässä|tällä|nämä) (\p{L}+ )?(merkki|merkin|merkit|lisäkil\p{L}*|valo|nuoli)(\s|[,.?:])/iu;
  const missing = Object.values(groups).flat(2)
    .filter((q) => points.test(q.question) && !SIGN_BY_QUESTION_ID[q.questionId]).map((q) => `${q.questionId}: ${q.question}`);
  assert.deepEqual(missing, []);
});
