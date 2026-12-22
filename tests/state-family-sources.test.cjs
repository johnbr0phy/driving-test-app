const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

// Family id -> [source folder under tools/, bank file stem in data/].
const FAMILIES = {
  realestate: ['realestate', 'real-estate'],
  insurance: ['insurance', 'life-health'],
  pnc: ['pnc', 'property-casualty'],
  cna: ['cna', 'cna'],
  notary: ['notary', 'notary'],
  security: ['security', 'security-guard'],
  cosmetology: ['cosmetology', 'cosmetology'],
  esthetician: ['esthetician', 'esthetician'],
  barber: ['barber', 'barber'],
  nailtech: ['nailtech', 'nail-technician'],
  contractorlaw: ['contractorlaw', 'contractor-business-law'],
  realestatebroker: ['realestatebroker', 'realestatebroker'],
  adjuster: ['adjuster', 'adjuster'],
  titleagent: ['titleagent', 'title-agent'],
  pesticide: ['pesticide', 'pesticide-applicator'],
};
// State banks built elsewhere (notary CA and NY come from tools/fastbuild/build_bank.py).
const BUILT_ELSEWHERE = { notary: ['ca', 'ny'] };

test('every state family bank reproduces from its editable sources', () => {
  const output = execFileSync('python3', ['-I', 'tools/statefamily/build.py', '--check'], {
    cwd: root, encoding: 'utf8',
  });
  assert.equal((output.match(/match sources/g) || []).length, Object.keys(FAMILIES).length);
});

for (const [family, [folder, stem]] of Object.entries(FAMILIES)) {
  test(`${family}: one source file per built state bank`, () => {
    const sourceStates = fs.readdirSync(path.join(root, 'tools', folder, 'states'))
      .filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort();
    const pattern = new RegExp(`^${stem}-([a-z]{2})-questions\\.json$`);
    const builtStates = fs.readdirSync(path.join(root, 'data'))
      .map(f => f.match(pattern)).filter(Boolean).map(m => m[1])
      .filter(st => !(BUILT_ELSEWHERE[family] || []).includes(st)).sort();
    assert.deepEqual(sourceStates, builtStates);
  });
}

