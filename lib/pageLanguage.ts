// Which language a page's interface runs in. The person's language
// ("preferred": their pick, else their country's) applies everywhere except
// landing pages whose URL is in a language (/es/test-dgt-permiso-b, the
// DMV state pages) and a country homepage the person has not picked a
// language for, which shows in its country's language. A test's questions
// have their own language (hooks/useTestLanguage.ts).
// contexts/LanguageContext.tsx applies this.

import { isJapaneseV2Landing } from "@/lib/v2/japaneseLandings";
import { isArabicV2Landing } from "./v2/arabicLandings";
import { isFrenchV2Landing } from "@/lib/v2/frenchLandings";
import { isChineseV2Landing } from "@/lib/v2/chineseLandings";
import { isGermanV2Landing } from "@/lib/v2/germanLandings";
import { installedSpanishV2Path, spanishV2Exam } from "@/lib/v2/spanishLandings";
import { getExamV2ByPath } from "@/lib/v2/registry";
import { isKoreanV2Landing } from "@/lib/v2/koreanLandings";
import { v2Language } from "@/lib/v2/languages";
import { DMV_LANGUAGES, type Language, type TestLanguage } from "@/i18n";
import {
  examBaseLanguage, examLandingPath, examPracticeLanguages, getExamByPath,
  getExamVariants, translatedLandings, type ExamConfig,
} from "@/lib/exams";
import { dmvLanguagesFor, testLanguageFor } from "@/lib/testLanguage";
import { REGIONS, regionHomePath, regionOfTest, type Region } from "@/lib/region";

// State landing suffixes in every DMV language (app/[slug], app/<lang>/[slug]).
const DMV_SUFFIXES = ["-dmv-practice-test", "-examen-practica-dmv", "-thi-thu-dmv", "-dmv-pilgi-siheom", "-dmv-bishi-lianxi"];
const DMV_BASES = ["/dmv", "/test", "/practice", "/training", "/stats", "/drill", "/onboarding"];
const DMV_PAGES = new Set([
  "/dmv-practice-test",
  "/practice-tests-by-state",
  "/es/examenes-practica-por-estado",
  "/vi/thi-thu-dmv-theo-tieu-bang",
  "/ko/juibyeol-dmv-pilgi-siheom",
  "/zh/gezhou-dmv-bishi-lianxi",
]);

/** True on the DMV flow's pages: its app routes, landing and state pages. */
export function isDmvPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (DMV_PAGES.has(pathname)) return true;
  if (DMV_BASES.some((b) => pathname === b || pathname.startsWith(`${b}/`))) return true;
  return DMV_SUFFIXES.some((s) => pathname.endsWith(s));
}

/** The DMV landing and state pages (not its app routes, which follow the person's language). */
export function isDmvLandingPath(pathname: string): boolean {
  return DMV_PAGES.has(pathname) || DMV_SUFFIXES.some((s) => pathname.endsWith(s));
}

const HOME_LANG = new Map(REGIONS.map((r) => [regionHomePath(r.code), r.lang]));

/** Only landing URLs determine the page's language independently of a test pick. */
export function examLandingLanguage(exam: ExamConfig, pathname: string): TestLanguage | undefined {
  if (pathname === examLandingPath(exam)) return examBaseLanguage(exam);
  // A state landing has its own URL below the base landing, with no switcher.
  if (exam.landingPath && pathname.startsWith(`${exam.landingPath}/`)) return examBaseLanguage(exam);
  return translatedLandings(exam).find(([, tr]) => tr.landingPath === pathname)?.[0];
}

/** getExamByPath identifies the family for theming, but each state runs its own bank. */
export function examForAppPath(family: ExamConfig, pathname: string): ExamConfig {
  return getExamVariants(family.id).find(v => pathname === v.slug || pathname.startsWith(`${v.slug}/`)) ?? family;
}

/** Content language, including exam-only landings. `chosen` says
 *  whether `preferred` is the person's own pick or only their country's. */
export function pageLanguage(pathname: string | null | undefined, preferred: Language, chosen = true): TestLanguage {
  if (!pathname) return preferred;
  if (pathname.startsWith("/ko/moui-gosa/") && isKoreanV2Landing(pathname)) return "ko";
  if (pathname.startsWith("/zh/moni-kaoshi/") && isChineseV2Landing(pathname)) return "zh";
  if (pathname.startsWith("/jp/") && isJapaneseV2Landing(pathname)) return "ja";
  if (pathname.startsWith("/de/") && isGermanV2Landing(pathname)) return "de";
  if (pathname.startsWith("/ar/") && isArabicV2Landing(pathname)) return "ar";
  if (pathname.startsWith("/fr/examen-blanc/") && isFrenchV2Landing(pathname)) return "fr";
  if (pathname.startsWith("/es/practica/") && spanishV2Exam(pathname)) return "es";
  const exam = getExamByPath(pathname);
  if (exam) return examLandingLanguage(exam, pathname) ?? preferred;
  // A native-language v2 exam (Högskoleprovet, the Italian A2 test) runs in
  // its own language on its landing and app pages, like a v1 exam's.
  const v2 = getExamV2ByPath(pathname);
  if (v2?.landingPath === pathname && installedSpanishV2Path(v2)) return "en";
  if (v2?.language) return v2.language;
  // The DMV landing and state pages have one URL per DMV language.
  if (isDmvLandingPath(pathname)) return DMV_LANGUAGES.includes(preferred) ? preferred : "en";
  const home = HOME_LANG.get(pathname);
  if (home && !chosen) return home;
  return preferred;
}

/**
 * On a test's own pages (its dashboard, tests, training, results, stats) the
 * whole page runs in the test's language, so picking "Questions in Español"
 * turns the cards, buttons and questions Spanish together. Null elsewhere.
 */
export function testPageLanguage(
  pathname: string | null | undefined,
  preferred: Language,
  testLanguages: Partial<Record<string, TestLanguage>>,
  dmvState: string | null
): TestLanguage | null {
  if (!pathname) return null;
  const family = getExamByPath(pathname);
  if (family) {
    if (examLandingLanguage(family, pathname)) return null;
    const exam = examForAppPath(family, pathname);
    return testLanguageFor(testLanguages[exam.id], examPracticeLanguages(exam), preferred, examBaseLanguage(exam));
  }
  const v2 = getExamV2ByPath(pathname);
  // Match V2Shell, including exams whose default language is English.
  if (v2 && pathname !== v2.landingPath) return v2Language(v2, testLanguages[v2.id]);
  if (DMV_BASES.some((b) => pathname === b || pathname.startsWith(`${b}/`))) {
    return testLanguageFor(testLanguages.dmv, dmvLanguagesFor(dmvState), preferred, "en");
  }
  return null;
}

/** True on a test's own pages, which run in the test's language. */
export function isTestPagePath(pathname: string | null | undefined): boolean {
  return testPageLanguage(pathname, "en", {}, null) !== null;
}

/** Route identity wins over a saved country. Shared pages use the chosen country.
 * English spelling is independent of the question-language selection. */
export function pageEnglishLocale(pathname: string | null | undefined, selectedRegion: Region = "US"): "en-GB" | "en-US" {
  const exam = pathname ? getExamByPath(pathname) ?? getExamV2ByPath(pathname) : undefined;
  if (exam) {
    const region = regionOfTest(exam.id);
    if (region !== "GLOBAL") return region === "UK" ? "en-GB" : "en-US";
  }
  if (isDmvPath(pathname)) return "en-US";
  const home = REGIONS.find((r) => regionHomePath(r.code) === pathname);
  return (home?.code ?? selectedRegion) === "UK" ? "en-GB" : "en-US";
}
