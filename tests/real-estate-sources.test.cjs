const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('national edits preserve state answer order and overrides', () => {
  execFileSync('python3', ['-I', 'tools/realestate/test_build.py'], { cwd: root });
});

test('all real-estate banks reproduce from editable sources', () => {
  const output = execFileSync('python3', ['-I', 'tools/realestate/build.py', '--check'], {
    cwd: root, encoding: 'utf8',
  });
  assert.match(output, /match sources/);
  const sourceStates = fs.readdirSync(path.join(root, 'tools/realestate/states'))
    .filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort();
  const builtStates = fs.readdirSync(path.join(root, 'data'))
    .filter(f => /^real-estate-[a-z]{2}-questions\.json$/.test(f))
    .map(f => f.slice(12, 14)).sort();
  assert.deepEqual(sourceStates, builtStates);
});
