require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { replyOutcomeOf } = require('../lib/reportOutcome.ts');
const { REPORT_REPLY_COPY } = require('../lib/reportReplyCopy.ts');

// Every closed report gets a reply (John, Dec 8 2026), so every closed report
// maps to an outcome, and every language has copy for every outcome.

test('closed reports always map to a reply outcome', () => {
  assert.equal(replyOutcomeOf({ status: 'open' }), null);
  assert.equal(replyOutcomeOf({ status: 'fixed', replyOutcome: 'fixed' }), 'fixed');
  assert.equal(replyOutcomeOf({ status: 'dismissed', replyOutcome: 'right' }), 'right');
  assert.equal(replyOutcomeOf({ status: 'dismissed', replyOutcome: 'kept' }), 'kept');
  // Closed before "kept" and "removed" existed: read from the reason.
  assert.equal(replyOutcomeOf({ status: 'dismissed', closedReason: 'The question is no longer in the bank.' }), 'removed');
  assert.equal(replyOutcomeOf({ status: 'dismissed', closedReason: 'Not settled after 3 fix runs: no official source confirmed a change.' }), 'kept');
});

test('every reply language has copy for every outcome', () => {
  const keys = ['subjectFixed', 'subjectRight', 'subjectKept', 'subjectRemoved', 'introKept', 'introRemoved', 'headKept', 'headRemoved', 'preKept', 'preRemoved'];
  for (const [lang, copy] of Object.entries(REPORT_REPLY_COPY)) {
    for (const k of keys) assert.ok(copy[k] && copy[k].length > 3, `${lang}.${k}`);
    assert.ok(!/—/.test(JSON.stringify(copy)), `${lang} has an em dash`);
  }
});
