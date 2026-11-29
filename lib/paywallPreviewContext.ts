import { safeAuthDestination } from "@/lib/authDestination";
import { isChildPath } from "@/lib/privacyRegion";
// Most course IDs are also their URL slugs. Keep the exceptions here so the
// payment and exposure endpoints do not need the full exam catalog.
const childCoursePaths: Record<string, string> = {
  mapgrowth: "/map-growth", staaralg1: "/staar-algebra-1", timestables: "/times-tables",
  ks2: "/ks2-sats", elevenplus: "/eleven-plus", naplan7: "/naplan-year-7",
  ocnsw: "/oc-test", nswsel: "/nsw-selective",
};

/** Shared offers can belong to a children's course even when their own URL is /upgrade. */
export function childPreviewContext(path: string, search = "", originExamId?: string): boolean {
  if (isChildPath(path)) return true;
  if (path === "/upgrade") {
    const target = safeAuthDestination(new URLSearchParams(search).get("redirect"), "/create");
    if (isChildPath(decodeURIComponent(target.split(/[?#]/, 1)[0]))) return true;
  }
  return !!originExamId && isChildPath(Object.hasOwn(childCoursePaths, originExamId) ? childCoursePaths[originExamId] : `/${originExamId}`);
}
