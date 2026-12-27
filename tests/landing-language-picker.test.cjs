require("tsx/cjs");
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { EXAMS, EXAM_VARIANTS, getExamByPath, examPracticeLanguages } = require("../lib/exams.ts");
const { examLandingLanguage } = require("../lib/pageLanguage.ts");
const { examLandingPaths, dmvLandingLanguages } = require("../lib/landingLanguages.ts");
const { landingLanguagePicker } = require("../components/LandingLanguagePicker.tsx");
const { LandingLanguageLink } = require("../components/v2/LandingLanguageLink.tsx");
const { EXAMS_V2 } = require("../lib/v2/registry.ts");
const { v2Translations } = require("../lib/v2/languages.ts");
const { states } = require("../data/states.ts");
const { DMV_LANGUAGES } = require("../i18n/index.ts");
const { dmvLanguagesFor } = require("../lib/testLanguage.ts");
global.React = require("react");
after(() => { delete global.React; });

function options(picker, current, codes) {
  assert.equal(picker.type, "details");
  assert.equal(picker.props.lang, current);
  const items = React.Children.toArray(picker.props.children[1].props.children);
  assert.deepEqual(items.map(i => i.props.lang).sort(), codes.filter(c => c !== current).sort());
  return items;
}

test("every base, translated and state landing switches to the same exam", () => {
  for (const exam of [...EXAMS, ...EXAM_VARIANTS]) {
    const paths = examLandingPaths(exam);
    const codes = examPracticeLanguages(exam);
    for (const [lang, path] of Object.entries(paths)) {
      const picker = landingLanguagePicker(lang, paths);
      if (codes.length === 1) {
        assert.equal(picker, null);
        continue;
      }
      const resolved = getExamByPath(path);
      assert.equal(resolved?.id, exam.id, path);
      assert.equal(examLandingLanguage(resolved, path), lang);
      for (const { props } of options(picker, lang, codes)) {
        assert.equal(props.href, paths[props.hrefLang]);
        assert.equal(props.prefetch, false);
      }
    }
  }
});

test("English and translated V2 pages use the picker even with only one alternative", () => {
  for (const exam of Object.values(EXAMS_V2)) {
    const translations = v2Translations(exam.id);
    if (!translations.length) continue;
    const codes = ["en", ...translations];
    if (!codes.includes("es")) assert.equal(LandingLanguageLink({ examId: exam.id, lang: "es" }), null);
    const source = readFileSync("app" + exam.landingPath + "/page.tsx", "utf8");
    assert.ok(source.includes(`<LandingLanguageLink examId="${exam.id}" lang="en"`), exam.id);
    for (const lang of codes) {
      const items = options(LandingLanguageLink({ examId: exam.id, lang }), lang, codes);
      if (lang !== "en") assert.ok(items.some(i => i.props.href === exam.landingPath));
    }
  }
});

test("DMV languages keep the state and national choices never update the site language", () => {
  for (const state of states) {
    const codes = dmvLanguagesFor(state.code);
    const { paths } = dmvLandingLanguages("/" + state.slug + "-dmv-practice-test", "es");
    for (const [lang, path] of Object.entries(paths)) {
      assert.deepEqual(dmvLandingLanguages(path, "en"), { lang, paths });
      options(landingLanguagePicker(lang, paths), lang, codes);
    }
  }
  const picked = [];
  const { paths } = dmvLandingLanguages("/dmv-practice-test", "en");
  const pending = options(landingLanguagePicker("en", paths), "en", DMV_LANGUAGES);
  assert.ok(pending.every(item => item.props.disabled));
  const picker = landingLanguagePicker("en", paths, code => picked.push(code));
  const choices = options(picker, "en", DMV_LANGUAGES);
  choices.find(i => i.props.lang === "zh").props.onClick();
  assert.deepEqual(picked, ["zh"]);
});
