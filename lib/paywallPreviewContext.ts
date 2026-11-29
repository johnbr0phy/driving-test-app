import { safeAuthDestination } from "@/lib/authDestination";
import { isChildPath } from "@/lib/privacyRegion";
import { getCatalogEntry } from "@/lib/testCatalog";

/** Shared offers can belong to a children's course even when their own URL is /upgrade. */
export function childPreviewContext(path: string, search = "", originExamId?: string): boolean {
  if (isChildPath(path)) return true;
  if (path === "/upgrade") {
    const target = safeAuthDestination(new URLSearchParams(search).get("redirect"), "/create");
    if (isChildPath(decodeURIComponent(target.split(/[?#]/, 1)[0]))) return true;
  }
  const course = originExamId && getCatalogEntry(originExamId);
  return !!course && isChildPath(course.dashboardHref);
}
