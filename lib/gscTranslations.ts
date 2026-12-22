import { EXAMS_V2 } from "./v2/registry";
import { spanishV2Path } from "./v2/spanishLandings";
import spanishRelease from "./spanishRelease.json";
import { ALL_EXAMS, examBaseLanguage, examLandingPath, translatedLandings } from "./exams";
import { isHeld } from "./indexHold";

type Target = { path: string; examId: string; lang: string; kind: "pilot" | "base" | "existing" | "spanish"; batch?: number };
type Metrics = { clicks: number; impressions: number; ctr: number; position: number };
type Periods = { start: string; end: string; prevStart: string; prevEnd: string };
export type Inspection = { verdict: string; canonical?: string };
export type TranslationReport = Periods & {
  pages: (Target & { current: Metrics | null; previous: Metrics | null } & Partial<Inspection>)[];
};

// The pilot stays fixed even if the registry grows. The English page gives us
// a comparison for changes in overall interest in this exam.
export function translationTargets(held?: readonly string[]): Target[] {
  const pilot: Target[] = [], existing: Target[] = [];
  const spanish = new Map(spanishRelease.batches.flatMap((paths, i) => paths.map(path => [path, i + 1] as const)));
  function add(examId: string, lang: string, path: string) {
    const batch = spanish.get(path);
    existing.push(batch ? { examId, lang, path, kind: "spanish", batch } : { examId, lang, path, kind: "existing" });
  }
  for (const exam of ALL_EXAMS) {
    const examId = exam.id;
    for (const [lang, { landingPath: path }] of translatedLandings(exam)) {
      if (examId === "nycfood" && ["es", "zh", "ru", "bn"].includes(lang)) {
        pilot.push({ examId, lang, path, kind: "pilot" });
      } else {
        add(examId, lang, path);
      }
    }
    if (examId === "nycfood") {
      pilot.push({ examId, lang: examBaseLanguage(exam), path: examLandingPath(exam), kind: "base" });
    }
  }
  for (const exam of EXAMS_V2) {
    const path = spanishV2Path(exam);
    if (path) add(exam.id, "es", path);
  }
  return [...pilot, ...existing].filter(({ path }) => !isHeld(path, held));
}

// Use the live sitemap so a report run before deployment skips unpublished URLs.
// Translations count against the existing inspection budget.
export function inspectionSample(targetUrls: string[], live: Set<string>, national: string[], limit: number) {
  return [...new Set([...targetUrls.filter(url => live.has(url)), ...national])].slice(0, limit);
}

type Row = Metrics & { keys: string[] };
function pageMetrics(rows: Row[]) {
  return new Map(rows.map(({ keys, clicks, impressions, ctr, position }) =>
    [keys[0], { clicks, impressions, ctr, position }] as const
  ));
}

export function translationReport(
  periods: Periods, site: string, targets: Target[], pages: Row[], prevPages: Row[], inspections: Map<string, Inspection>
): TranslationReport {
  const current = pageMetrics(pages), previous = pageMetrics(prevPages);
  return {
    ...periods,
    pages: targets.map(target => {
      const url = site + target.path;
      return { ...target, current: current.get(url) ?? null, previous: previous.get(url) ?? null, ...inspections.get(url) };
    }),
  };
}

export function translationSection(report: TranslationReport) {
  const values = (m: Metrics | null) => m
    ? `${m.clicks} / ${m.impressions} / ${(100 * m.ctr).toFixed(1)}% / ${m.position.toFixed(1)}`
    : "No row";
  return [
    "## Translated landing pages", "",
    "Each period shows clicks, impressions, click rate and average position. No row means Search Console returned no data for that URL in that period.", "",
    `| Group | Page | ${report.start} to ${report.end} | ${report.prevStart} to ${report.prevEnd} | Inspection | Google's canonical |`,
    "| --- | --- | --- | --- | --- | --- |",
    ...report.pages.map(p => `| ${p.batch ? "Spanish batch " + p.batch : p.kind} | ${p.path} | ${values(p.current)} | ${values(p.previous)} | ${p.verdict ?? "No result"} | ${p.canonical ?? ""} |`),
    "",
  ];
}
