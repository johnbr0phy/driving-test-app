// The new class page asks "are you a teacher?" first (Dec 2026): students were
// opening the class form by mistake. A student is sent to their class link.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
require('tsx/cjs');

const { classCodeFromInput } = require('../lib/classes.ts');

const src = (f) => fs.readFileSync(f, 'utf8');

test('a student can type a class code or paste the class link', () => {
  assert.equal(classCodeFromInput('k7m2p'), 'K7M2P');
  assert.equal(classCodeFromInput('  K7M 2P '), 'K7M2P');
  assert.equal(classCodeFromInput('k7m-2p'), 'K7M2P');
  assert.equal(classCodeFromInput('https://www.tigertest.io/c/K7M2P'), 'K7M2P');
  assert.equal(classCodeFromInput('tigertest.io/c/k7m2p?utm_source=teams'), 'K7M2P');
  // Not class codes: wrong length, letters the alphabet leaves out, a quiz link.
  for (const bad of ['', 'K7M2', 'K7M2PQ', 'O0I1L', 'hello there', 'https://www.tigertest.io/q/K7M2PQ']) {
    assert.equal(classCodeFromInput(bad), null, bad);
  }
});

test('the class form waits behind the teacher question for a browser not known to teach', () => {
  const page = src('app/teach/new/page.tsx');
  assert.match(page, /if \(!saved\.length && !d\.pending && !knownTeacher\(\)\) setGate\(true\)/);
  assert.match(page, /if \(gate\) \{\s*return \(/);
  // The form only counts as reached once it shows, and a draft is not written behind the question.
  assert.match(page, /if \(restored && !loading && !gate\) trackTeachStep\("new_form"\)/);
  assert.match(page, /if \(!restored \|\| user \|\| gate\) return;/);
  // The way back for a student who got as far as the form.
  assert.match(page, /\{c\.notTeacher\}/);
});

test('the student choice sends them to their class link and is counted', () => {
  const gate = src('components/teach/TeacherGate.tsx');
  assert.match(gate, /router\.push\(`\/c\/\$\{found\}`\)/);
  assert.match(gate, /localStorage\.setItem\(ROLE_KEY, "teacher"\)/);
  assert.match(src('app/teach/new/page.tsx'), /trackTeachStep\("gate_student"\)/);
  assert.match(src('app/api/analytics/teach/route.ts'), /'gate_student'/);
  assert.match(src('lib/server/teachAdmin.ts'), /saidStudent: \{ total: steps\.gate_student/);
});

test('classes are numbered and every class starts with its test short name', () => {
  const page = src('app/teach/new/page.tsx');
  assert.match(page, /c\.classN\(i \+ 1\)/);
  assert.match(page, /c\.addClassN\(nextNumber\)/);
  assert.match(page, /name: e\.shortName \}\]/);
});
