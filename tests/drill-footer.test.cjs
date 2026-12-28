// Training and drill pages show the same site footer as DMV training (John,
// Dec 12 2026). The v2 drill and Basics screens are full-screen layers that
// cover the layout's footer, so they draw it at the end of their scroll area
// through components/v2/FocusScroll.tsx.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('FocusScroll draws the site footer after the scrolling content', () => {
  const src = read('components/v2/FocusScroll.tsx');
  assert.match(src, /import \{ Footer \} from "@\/components\/Footer"/);
  assert.ok(src.indexOf('{children}') < src.indexOf('<Footer />'), 'footer comes after the content');
  assert.match(src, /className="v2-scroll"/);
});

test('every drill and Basics screen scrolls through FocusScroll', () => {
  for (const f of ['DrillRunner', 'BasicsRunner', 'DrillOverview', 'DrillLockScreen']) {
    const src = read(`components/v2/${f}.tsx`);
    assert.match(src, /<FocusScroll[ >]/, `${f} uses FocusScroll`);
    assert.doesNotMatch(src, /className="v2-scroll"/, `${f} has no bare scroll area without the footer`);
  }
});

// John, Dec 28 2026: Check, Next and the Basics buttons sit in the content.
// A bar after FocusScroll puts the footer between the question and its button.
test('no question screen has a button bar pinned under the footer', () => {
  for (const f of ['DrillRunner', 'BasicsRunner']) {
    const src = read(`components/v2/${f}.tsx`);
    assert.doesNotMatch(src, /v2-safe-bottom shrink-0 border-t/, `${f} has no pinned bottom bar`);
  }
  const drill = read('components/v2/DrillRunner.tsx');
  assert.ok(drill.indexOf('{t.check}</button>') > 0 && drill.indexOf('{t.check}</button>') < drill.indexOf('</CardContent>'), 'Check is inside the question card');
});
