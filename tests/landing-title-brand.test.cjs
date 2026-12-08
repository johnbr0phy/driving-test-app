// The root layout adds "| Tigertest" to every page title, so a landing's own
// metaTitle must not end with it ("... | Tigertest | Tigertest", Dec 2026).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'lib', 'landings');

test('no landing metaTitle carries the site name the layout adds', () => {
  const bad = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => /\|\s*Tigertest\s*$/i.test(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).metaTitle ?? ''));
  assert.deepEqual(bad, []);
});
