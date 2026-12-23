import { EXAMS_V2 } from "./v2/registry";
import { spanishV2Path } from "./v2/spanishLandings";
import spanishRelease from "./spanishRelease.json";
import { ALL_EXAMS, examBaseLanguage, examLandingPath, translatedLandings } from "./exams";
import { isHeld } from "./indexHold";

type Target = { path: string; examId: string; lang: string; kind: "pilot" | "base" | "existing" | "spanish"; batch?: number };
type Metrics = { clicks: number; impressions: number; ctr: number; position: number };
type Periods = { start: string; end: string; prevStart: string; prevEnd: string };
export type Inspection = { verdict: string; canonical?: string };
type Page = Target & { current: Metrics | null; previous: Metrics | null } & Partial<Inspection>;
export type SpanishBatch = {
  batch: number;
  releasedOn?: string;
  pages: number;
  current: Metrics | null;
  previous: Metrics | null;
  currentRows: number;
  previousRows: number;
  inspected: number;
  indexed: number;
  canonicalMismatches: number;
};
export type TranslationReport = Periods & {
  pages: Page[];
  batches?: SpanishBatch[]; // Absent in reports saved before the Spanish rollout.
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

// Batch releases are applied in production builds. The weekly checkout of
// main has the full roster but does not know which batches are live.
export function liveTranslationTargets(site: string, live: ReadonlySet<string>) {
  return translationTargets([]).filter(t => t.kind === "spanish" ? live.has(site + t.path) : !isHeld(t.path));
}

type Row = Metrics & { keys: string[] };
function pageMetrics(rows: Row[]) {
  return new Map(rows.map(({ keys, clicks, impressions, ctr, position }) =>
    [keys[0], { clicks, impressions, ctr, position }] as const
  ));
}

// Search Analytics reports page-level averages. A high-impression URL
// contributes more to a batch's average position than a low-impression URL.
function batchMetrics(rows: Metrics[]): Metrics | null {
  let clicks = 0, impressions = 0, weightedPosition = 0;
  for (const row of rows) {
    clicks += row.clicks;
    impressions += row.impressions;
    weightedPosition += row.impressions * row.position;
  }
  if (!impressions) return null;
  return { clicks, impressions, ctr: clicks / impressions, position: weightedPosition / impressions };
}

function spanishBatches(site: string, pages: Page[], releasedOn: readonly string[]): SpanishBatch[] {
  const groups = new Map<number, Page[]>();
  for (const p of pages) {
    if (p.kind !== "spanish" || !p.batch) continue;
    const group = groups.get(p.batch) ?? [];
    group.push(p);
    groups.set(p.batch, group);
  }
  return [...groups].sort(([a], [b]) => b - a).map(([batch, group]) => {
    const current = group.flatMap(p => p.current ?? []);
    const previous = group.flatMap(p => p.previous ?? []);
    const inspected = group.filter(p => p.verdict && p.verdict !== "VERDICT_UNSPECIFIED");
    const date = releasedOn[batch - 1];
    return {
      batch,
      ...(date ? { releasedOn: date } : {}),
      pages: group.length,
      current: batchMetrics(current),
      previous: batchMetrics(previous),
      currentRows: current.length,
      previousRows: previous.length,
      inspected: inspected.length,
      indexed: inspected.filter(p => p.verdict === "PASS").length,
      canonicalMismatches: inspected.filter(p => p.canonical && p.canonical !== site + p.path).length,
    };
  });
}

export function translationReport(
  periods: Periods, site: string, targets: Target[], pages: Row[], prevPages: Row[], inspections: Map<string, Inspection>,
  releasedOn: readonly string[] = [],
): TranslationReport {
  const current = pageMetrics(pages), previous = pageMetrics(prevPages);
  const results = targets.map(target => {
    const url = site + target.path;
    return { ...target, current: current.get(url) ?? null, previous: previous.get(url) ?? null, ...inspections.get(url) };
  });
  return { ...periods, pages: results, batches: spanishBatches(site, results, releasedOn) };
}

export function translationSection(report: TranslationReport) {
  const values = (m: Metrics | null) => m
    ? `${m.clicks} / ${m.impressions} / ${(100 * m.ctr).toFixed(1)}% / ${m.position.toFixed(1)}`
    : "No row";
  const periods = `${report.start} to ${report.end} | ${report.prevStart} to ${report.prevEnd}`;
  const batches = report.batches ?? [];
  return [
    "## Translated landing pages", "",
    "Each period shows clicks, impressions, click rate and average position. No row means Search Console returned no data for that URL in that period.", "",
    ...(batches.length ? [
      "### Spanish release batches", "",
      "Totals use the exact URLs with Search Console data in each period. Pages with data are shown for the current and previous periods. Position is weighted by impressions. Missing inspections are excluded from the indexed count.", "",
      `| Batch | Released | Pages | Pages with data | ${periods} | Indexed / inspected | Other canonical |`,
      "| --- | --- | --- | --- | --- | --- | --- | --- |",
      ...batches.map(b => `| ${b.batch} | ${b.releasedOn ?? "Unknown"} | ${b.pages} | ${b.currentRows} / ${b.previousRows} | ${values(b.current)} | ${values(b.previous)} | ${b.inspected ? b.indexed + " / " + b.inspected : "No result"} | ${b.inspected ? b.canonicalMismatches : "No result"} |`),
      "", "### Individual landing pages", "",
    ] : []),
    `| Group | Page | ${periods} | Inspection | Google's canonical |`,
    "| --- | --- | --- | --- | --- | --- |",
    ...report.pages.map(p => `| ${p.batch ? "Spanish batch " + p.batch : p.kind} | ${p.path} | ${values(p.current)} | ${values(p.previous)} | ${p.verdict ?? "No result"} | ${p.canonical ?? ""} |`),
    "",
  ];
}
