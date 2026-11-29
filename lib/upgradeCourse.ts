import { getExamByPath, getExamVariants } from "@/lib/exams";
import { isDmvPath } from "@/lib/pageLanguage";
import { isChildPath } from "@/lib/privacyRegion";
import { getExamV2ByPath } from "@/lib/v2/registry";

/** Resolve the course behind an explicit /upgrade return URL. Creator URLs have no course. */
export function upgradeCourse(returnPath: string) {
  const path = returnPath.split(/[?#]/, 1)[0];
  if (isDmvPath(path)) return { id: "dmv", familyId: "dmv", name: "DMV", free: false };
  const family = getExamByPath(path);
  if (family) {
    const variant = getExamVariants(family.id).find(exam => path === exam.slug || path.startsWith(exam.slug + "/"));
    const exam = variant ?? family;
    return { id: exam.id, familyId: family.id, name: exam.shortName, free: isChildPath(path) };
  }
  const exam = getExamV2ByPath(path);
  if (exam) return { id: exam.id, familyId: exam.id, name: exam.shortName, free: !exam.premium || isChildPath(path) };
}
