import { EXAMS, EXAM_VARIANTS, ExamConfig } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import type { ExamV2Config } from "@/lib/v2/types";
import { STATE_FAMILIES } from "@/lib/stateFamilies";

// The shared exam app routes serve every v1 and v2 exam: app/[slug]/test/[id],
// app/[slug]/test/[id]/results and app/[slug]/practice/[n] since Nov 2026 (about
// 650 per-exam dynamic routes passed Vercel's 2,048-route deployment limit), and
// app/[slug]/dashboard, /stats, /drill plus the /<exam> redirect since Dec 2026
// (about 1,800 per-exam wrapper pages took the production build past 13 GB of
// memory, one client manifest per page). A per-exam folder that still has its
// own page wins over these routes; only the state families keep one
// (STATE_FAMILY_IDS).

export type ExamAppRoute = { kind: "v1"; exam: ExamConfig } | { kind: "v2"; exam: ExamV2Config };

/** The exam whose app lives at /<slug> (families only: state versions keep their own [state] routes). */
export function examForAppSlug(slug: string): ExamAppRoute | undefined {
  const path = `/${slug}`;
  const v1 = EXAMS.find((e) => e.slug === path);
  if (v1) return { kind: "v1", exam: v1 };
  const v2 = EXAMS_V2.find((e) => e.slug === path);
  return v2 ? { kind: "v2", exam: v2 } : undefined;
}

/**
 * Families with state versions (real estate, insurance, notary) keep their own
 * app/<slug>/ folder: its [state] route would catch /<slug>/dashboard before
 * the shared app/[slug]/dashboard could. A family in lib/stateFamilies.ts keeps
 * its folder before its first state row lands (security guard, Dec 2026).
 */
export const STATE_FAMILY_IDS: ReadonlySet<string> = new Set([
  ...STATE_FAMILIES,
  ...EXAM_VARIANTS.flatMap((v) => (v.variantOf ? [v.variantOf as string] : [])),
]);

/** Slugs (without the slash) whose bare /<slug> app/[slug]/page.tsx redirects to /<slug>/dashboard. */
export function examRedirectSlugs(): string[] {
  return [...EXAMS.filter((e) => !STATE_FAMILY_IDS.has(e.id)), ...EXAMS_V2].map((e) => e.slug.slice(1));
}

/** The dashboard a bare /<slug> redirects to, or undefined when the slug is not an exam's. */
export function examRedirectTarget(slug: string): string | undefined {
  const route = examForAppSlug(slug);
  if (!route || STATE_FAMILY_IDS.has(route.exam.id)) return undefined;
  return `${route.exam.slug}/dashboard`;
}
