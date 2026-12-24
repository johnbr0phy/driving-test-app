import { isHeld } from "@/lib/indexHold";
import { SITE_URL } from "@/lib/siteUrl";
import { hasSpanishV2, installedSpanishV2 } from "./languages";
import { EXAMS_V2, getExamV2 } from "./registry";
import type { ExamV2Config } from "./types";

// Use the public landing's credential name (AZ-900, for example). The
// /es/[slug] route already serves the Spanish DMV pages.
export function spanishV2Path(exam: ExamV2Config): string | undefined {
  return hasSpanishV2(exam.id) ? installedSpanishV2Path(exam) : undefined;
}

/** The same path while the Spanish version is hidden too: the page then redirects to the original landing. */
export function installedSpanishV2Path(exam: ExamV2Config): string | undefined {
  if (!installedSpanishV2(exam.id)) return;
  return "/es/practica" + exam.landingPath.replace(/-practice-test$/, "");
}

export function spanishV2Exam(path: string) {
  return EXAMS_V2.find(exam => spanishV2Path(exam) === path);
}

// A page held for indexing is still usable. Do not advertise it in either
// direction until both pages are published.
export function v2LandingAlternates(value: string | ExamV2Config) {
  const exam = typeof value === "string" ? getExamV2(value) : value;
  const path = spanishV2Path(exam);
  if (!path || isHeld(path) || isHeld(exam.landingPath)) return;
  const en = SITE_URL + exam.landingPath;
  return { en, es: SITE_URL + path, "x-default": en };
}
