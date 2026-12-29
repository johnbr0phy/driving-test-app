import { TRANSLATED_RELEASES } from "./translatedReleases";
import { spanishV2Path } from "./v2/spanishLandings";
import { translatedLandings, ALL_EXAMS, EXAMS, examLandingPath } from "./exams";
import { EXAMS_V2 } from "./v2/registry";
import { states, getStateByCode } from "@/data/states";
import { VI_STATE_CODES } from "@/data/viStates";
import { KO_STATE_CODES } from "@/data/koStates";
import { ZH_STATE_CODES } from "@/data/zhStates";
import {
  DMV_LANGUAGE_PAGES_UPDATED_AT,
  HUB_PAGES_UPDATED_AT,
  QUIZZES_PAGES_UPDATED_AT,
  STATE_PAGES_UPDATED_AT,
  ABOUT_PAGE_UPDATED_AT,
} from "./seoDates";

// The sitemap is split into one file per page family so Search Console
// reports indexing per segment: a drop in "dmv" coverage shows on its own
// instead of being averaged with thirty new exam landings.
//   /sitemap.xml            index
//   /sitemaps/dmv.xml       home, state hub, 51 state DMV pages
//   /sitemaps/dmv-es-vi-ko.xml  Spanish, Vietnamese, Korean and Chinese DMV pages (name kept from before Chinese, so Search Console keeps its history)
//   /sitemaps/exams.xml     /tests hub and every exam landing
//   /sitemaps/quizzes.xml   /quizzes library, /create, /developers, /terms, and every public quiz with enough plays (read from Firestore)
export const SITEMAP_SEGMENTS = ["dmv", "dmv-es-vi-ko", "exams", "quizzes"] as const;
export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number];

export interface SitemapEntry {
  url: string;
  /** ISO date (YYYY-MM-DD). Stable until the page family changes. */
  lastModified: string;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
}

export { SITE_URL } from "@/lib/siteUrl";
import { SITE_URL } from "@/lib/siteUrl";
import { REGIONS, regionHomePath } from "@/lib/region";
import { stateLandingUpdatedAt, landingUpdatedAt, latestLandingUpdate } from "@/lib/landingDates";
import { allStateLandings } from "./stateLandings";
import { spanishReleaseDates, withoutHeld } from "./indexHold";
import spanishRelease from "./spanishRelease.json";

import { EXAM_HUBS } from "./examHubs";
import { teachPagePath, teachPageTests } from "./teachPages";
import { STATE_EXAM_LANDINGS_UPDATED_AT, TOPIC_PAGES_UPDATED_AT } from "./seoDates";
import { examTopics, mostMissedPath, topicExams, topicPath } from "./topicPages";
import { examTopicsV2, topicExamsV2, topicPathV2 } from "./v2/topicPages";

// Only the newly listed translations need a new lastmod for IndexNow.
// Later content edits take precedence over the release date.
const listedOn = new Map([
  ...spanishReleaseDates.flatMap((date, i) => spanishRelease.batches[i].map(path => [path, date] as const)),
  ...TRANSLATED_RELEASES.flatMap(({ date, paths }) => paths.map(path => [path, date] as const)),
]);
function translatedLastModified(path: string, updated: string) {
  const released = listedOn.get(path);
  return released && released > updated ? released : updated;
}

export function isSitemapSegment(value: string): value is SitemapSegment {
  return (SITEMAP_SEGMENTS as readonly string[]).includes(value);
}

/**
 * One sitemap segment, without the pages held from the index
 * (lib/indexHold.ts). The sitemap routes, IndexNow and the Search Console
 * report all read this, so a held page is left out of all three.
 */
export async function buildSegment(segment: SitemapSegment): Promise<SitemapEntry[]> {
  return withoutHeld(await buildSegmentAll(segment));
}

/** One sitemap segment including held pages. Only tests should call this. */
export async function buildSegmentAll(segment: SitemapSegment): Promise<SitemapEntry[]> {
  switch (segment) {
    case "dmv":
      return [
        { url: SITE_URL, lastModified: HUB_PAGES_UPDATED_AT, changeFrequency: "daily", priority: 1 },
        { url: `${SITE_URL}/dmv-practice-test`, lastModified: landingUpdatedAt("dmv"), changeFrequency: "weekly", priority: 0.9 },
        {
          url: `${SITE_URL}/practice-tests-by-state`,
          lastModified: STATE_PAGES_UPDATED_AT,
          changeFrequency: "weekly",
          priority: 0.9,
        },
        ...states.map((state) => ({
          url: `${SITE_URL}/${state.slug}-dmv-practice-test`,
          lastModified: STATE_PAGES_UPDATED_AT,
          changeFrequency: "monthly" as const,
          priority: 0.9,
        })),
      ];
    case "dmv-es-vi-ko":
      return [
        {
          url: `${SITE_URL}/es/examenes-practica-por-estado`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...states.map((state) => ({
          url: `${SITE_URL}/es/${state.slug}-examen-practica-dmv`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
        {
          url: `${SITE_URL}/vi/thi-thu-dmv-theo-tieu-bang`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...VI_STATE_CODES.map((code) => ({
          url: `${SITE_URL}/vi/${getStateByCode(code)!.slug}-thi-thu-dmv`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
        {
          url: `${SITE_URL}/ko/juibyeol-dmv-pilgi-siheom`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...KO_STATE_CODES.map((code) => ({
          url: `${SITE_URL}/ko/${getStateByCode(code)!.slug}-dmv-pilgi-siheom`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
        {
          url: `${SITE_URL}/zh/gezhou-dmv-bishi-lianxi`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...ZH_STATE_CODES.map((code) => ({
          url: `${SITE_URL}/zh/${getStateByCode(code)!.slug}-dmv-bishi-lianxi`,
          lastModified: DMV_LANGUAGE_PAGES_UPDATED_AT,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
      ];
    case "exams":
      return [
        { url: `${SITE_URL}/tests`, lastModified: HUB_PAGES_UPDATED_AT, changeFrequency: "weekly", priority: 0.8 },
        // Country homepages (lib/region.ts); "/" is the US one, in the dmv segment.
        // Every country homepage, from REGIONS, so a new country is never left out
        // (Poland and the Netherlands were missing from a hand-typed list, Nov 2026).
        ...REGIONS.filter((r) => r.code !== "US").map((r) => ({ url: `${SITE_URL}${regionHomePath(r.code)}`, lastModified: HUB_PAGES_UPDATED_AT, changeFrequency: "daily" as const, priority: 0.9 })),
        { url: `${SITE_URL}/teach`, lastModified: HUB_PAGES_UPDATED_AT, changeFrequency: "monthly", priority: 0.7 },
        { url: `${SITE_URL}/about`, lastModified: ABOUT_PAGE_UPDATED_AT, changeFrequency: "monthly", priority: 0.4 },
        // Hub landings over a group of exams (/concealed-carry-practice-test).
        ...EXAM_HUBS.map((hub) => ({ url: `${SITE_URL}${hub.path}`, lastModified: hub.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 })),
        // Each landing's own last change (lib/landingDates.ts), not one date for all.
        ...EXAMS_V2.map((exam) => ({
          url: `${SITE_URL}${exam.landingPath}`,
          lastModified: landingUpdatedAt(exam.id),
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
        ...EXAMS.map((exam) => ({
          url: `${SITE_URL}${examLandingPath(exam)}`,
          lastModified: landingUpdatedAt(exam.id),
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
        // State versions of real estate and insurance (/real-estate-practice-test/california).
        ...allStateLandings().map(({ variant, path }) => ({
          url: `${SITE_URL}${path}`,
          lastModified: stateLandingUpdatedAt(variant.id),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
        // Per-exam pages for teachers (/teach/cna).
        ...teachPageTests().map((t) => ({ url: `${SITE_URL}${teachPagePath(t)}`, lastModified: HUB_PAGES_UPDATED_AT, changeFrequency: "monthly" as const, priority: 0.5 })),
        // Topic question pages (/questions/cna/basic-nursing-skills) and, where
        // the exam has Common Mistakes, its most-missed page.
        ...topicExams().flatMap((exam) =>
          examTopics(exam).map((t) => ({
            url: `${SITE_URL}${topicPath(exam, t)}`,
            lastModified: TOPIC_PAGES_UPDATED_AT,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          }))
        ),
        // v2 topic pages (/questions/asvab/arithmetic-reasoning, /questions/asvab/afqt).
        ...topicExamsV2().flatMap((exam) =>
          examTopicsV2(exam).map((t) => ({
            url: `${SITE_URL}${topicPathV2(exam, t)}`,
            lastModified: TOPIC_PAGES_UPDATED_AT,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          }))
        ),
        ...(await mostMissedEntries()),
        // Translated landings (/es/examen-practica-cdl).
        ...EXAMS_V2.flatMap((exam) => {
          const path = spanishV2Path(exam);
          return path ? [{
            url: `${SITE_URL}${path}`,
            lastModified: translatedLastModified(path, landingUpdatedAt(exam.id)),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          }] : [];
        }),
        ...ALL_EXAMS.flatMap((exam) =>
          translatedLandings(exam).map(([, tr]) => ({
            url: `${SITE_URL}${tr.landingPath}`,
            lastModified: translatedLastModified(tr.landingPath, exam.variantOf ? stateLandingUpdatedAt(exam.id) : landingUpdatedAt(exam.id)),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          }))
        ),
      ];
    case "quizzes":
      return [
        { url: `${SITE_URL}/quizzes`, lastModified: QUIZZES_PAGES_UPDATED_AT, changeFrequency: "daily", priority: 0.7 },
        { url: `${SITE_URL}/create`, lastModified: QUIZZES_PAGES_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
        { url: `${SITE_URL}/developers`, lastModified: QUIZZES_PAGES_UPDATED_AT, changeFrequency: "monthly", priority: 0.5 },
        { url: `${SITE_URL}/terms`, lastModified: QUIZZES_PAGES_UPDATED_AT, changeFrequency: "yearly", priority: 0.2 },
        ...(await publicQuizEntries()),
      ];
  }
}

/** Most-missed pages of the topic exams that have the data; none without a Firestore credential. */
async function mostMissedEntries(): Promise<SitemapEntry[]> {
  try {
    const { examsWithMostMissed } = await import("@/lib/server/mostMissed");
    const available = new Set(await examsWithMostMissed());
    return topicExams()
      .filter((exam) => available.has(exam.id))
      .map((exam) => ({ url: `${SITE_URL}${mostMissedPath(exam)}`, lastModified: TOPIC_PAGES_UPDATED_AT, changeFrequency: "weekly" as const, priority: 0.6 }));
  } catch {
    return [];
  }
}

/**
 * Public quizzes with enough plays (lib/server/quizzes.ts), most played first.
 * Loaded on demand so this module stays free of firebase-admin for robots.ts
 * and the static index; without a Firestore credential the segment is just
 * the two hub pages.
 */
async function publicQuizEntries(): Promise<SitemapEntry[]> {
  try {
    const { listPublicQuizzes } = await import("@/lib/server/quizzes");
    const { quizPath } = await import("@/lib/quizzes");
    const quizzes = await listPublicQuizzes(500);
    return quizzes.map((q) => ({
      url: `${SITE_URL}${quizPath(q.code)}`,
      lastModified: (q.updatedAt || q.createdAt || QUIZZES_PAGES_UPDATED_AT).slice(0, 10),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }));
  } catch (error) {
    console.warn("[sitemaps] public quizzes unavailable:", error instanceof Error ? error.message : error);
    return [];
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderUrlset(entries: SitemapEntry[]): string {
  const body = entries
    .map((e) => {
      const parts = [`<loc>${escapeXml(e.url)}</loc>`, `<lastmod>${e.lastModified}</lastmod>`];
      if (e.changeFrequency) parts.push(`<changefreq>${e.changeFrequency}</changefreq>`);
      if (e.priority !== undefined) parts.push(`<priority>${e.priority}</priority>`);
      return `  <url>${parts.join("")}</url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function renderIndex(): string {
  const latest = [
    STATE_PAGES_UPDATED_AT,
    DMV_LANGUAGE_PAGES_UPDATED_AT,
    latestLandingUpdate(),
    ...spanishReleaseDates,
    STATE_EXAM_LANDINGS_UPDATED_AT,
    HUB_PAGES_UPDATED_AT,
    QUIZZES_PAGES_UPDATED_AT,
    ...EXAM_HUBS.map((hub) => hub.updatedAt),
  ].sort().at(-1);
  const body = SITEMAP_SEGMENTS.map(
    (segment) =>
      `  <sitemap><loc>${escapeXml(`${SITE_URL}/sitemaps/${segment}.xml`)}</loc><lastmod>${latest}</lastmod></sitemap>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
