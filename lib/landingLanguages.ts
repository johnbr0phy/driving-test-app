import { getStateBySlug } from "@/data/states";
import { DMV_LANGUAGES, type TestLanguage } from "@/i18n";
import { examBaseLanguage, examLandingPath, translatedLandings, type ExamConfig } from "@/lib/exams";
import { dmvLanguagesFor } from "@/lib/testLanguage";

export function examLandingPaths(exam: ExamConfig) {
  const paths: Partial<Record<TestLanguage, string>> = { [examBaseLanguage(exam)]: examLandingPath(exam) };
  for (const [code, tr] of translatedLandings(exam)) paths[code] = tr.landingPath;
  return paths;
}

const indexes = {
  en: "/practice-tests-by-state",
  es: "/es/examenes-practica-por-estado",
  vi: "/vi/thi-thu-dmv-theo-tieu-bang",
  ko: "/ko/juibyeol-dmv-pilgi-siheom",
  zh: "/zh/gezhou-dmv-bishi-lianxi",
};
const suffix = {
  en: "-dmv-practice-test",
  es: "-examen-practica-dmv",
  vi: "-thi-thu-dmv",
  ko: "-dmv-pilgi-siheom",
  zh: "-dmv-bishi-lianxi",
};

export function dmvLandingLanguages(path: string, language: TestLanguage) {
  if (path === "/dmv-practice-test") {
    return { lang: language, paths: Object.fromEntries(DMV_LANGUAGES.map(code => [code, path])) };
  }
  for (const lang of Object.keys(indexes) as (keyof typeof indexes)[]) {
    if (indexes[lang] === path) return { lang, paths: indexes };
    if (!path.endsWith(suffix[lang])) continue;
    const state = getStateBySlug(path.slice(path.lastIndexOf("/") + 1, -suffix[lang].length));
    if (!state) return;
    const paths: Partial<Record<TestLanguage, string>> = {};
    const offered = dmvLanguagesFor(state.code);
    for (const code of Object.keys(suffix) as (keyof typeof suffix)[]) {
      if (offered.includes(code)) paths[code] = (code === "en" ? "/" : "/" + code + "/") + state.slug + suffix[code];
    }
    if (paths[lang] === path) return { lang, paths };
  }
}
