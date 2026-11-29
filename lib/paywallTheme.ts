import { examFamilyId, getExamById } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { v2ThemeStyle } from "@/lib/v2/darkTheme";

/** Radix mounts the upsell in document.body, outside the exam layout. */
export function paywallTheme(examId: string) {
  const v2 = EXAMS_V2.find(exam => exam.id === examId);
  if (v2) return { className: "v2-shell", style: v2ThemeStyle(v2.theme) };
  const v1 = getExamById(examId);
  return { className: "", id: v1 && examFamilyId(v1) };
}
