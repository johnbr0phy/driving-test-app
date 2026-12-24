// Spanish versions switched off for repair (lib/hiddenSpanish.json).
const hidden = require("../../lib/hiddenSpanish.json");

/**
 * Empty the list for this test file, before any lib module is loaded. The bank
 * and landing checks then cover every installed translation as if it were live,
 * so a hidden one keeps being checked while it is repaired.
 * tests/hidden-spanish.test.cjs checks the real list.
 */
function showAllSpanish() {
  hidden.length = 0;
}

/** Spanish landing path of every hidden exam -> { id, base: the landing it redirects to }. */
function hiddenSpanishPaths() {
  const { getExamById, examLandingPath, installedSpanishPath } = require("../../lib/exams.ts");
  const { EXAMS_V2 } = require("../../lib/v2/registry.ts");
  const { installedSpanishV2Path } = require("../../lib/v2/spanishLandings.ts");
  return new Map(hidden.map(id => {
    const v1 = getExamById(id);
    const v2 = EXAMS_V2.find(e => e.id === id);
    return v1 ? [installedSpanishPath(v1), { id, base: examLandingPath(v1) }]
      : [v2 && installedSpanishV2Path(v2), { id, base: v2?.landingPath }];
  }));
}

module.exports = { hidden, showAllSpanish, hiddenSpanishPaths };
