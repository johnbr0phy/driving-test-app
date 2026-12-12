/**
 * Google's AI features (AI Overviews and AI Mode) in the weekly Search Console
 * report (scripts/gsc-report.ts, docs/claude/seo.md). The Search Analytics API
 * returns them with `scope: "generativeAi"` (Dec 9 2026; data from May 18
 * 2026): clicks, impressions and click rate by page, country, device or date,
 * but not by query and with no average position. These clicks are part of the
 * overall Search totals, not extra traffic. Pure functions so tests can run
 * them without the API.
 */

export type AiRow = { keys?: string[]; clicks: number; impressions: number; ctr: number };

/** What the report got: data, no data (the API answered with no rows), or an error. */
export type GenerativeAi =
  | { status: "ok"; totals: AiRow; prevTotals: AiRow | null; pages: { page: string; clicks: number; impressions: number; ctr: number }[] }
  | { status: "empty" }
  | { status: "error"; error: string };

/** The request body for one generative AI query. Never group by query or searchAppearance: the API answers 400. */
export function generativeAiBody(start: string, end: string, dimensions: ("page" | "date" | "country" | "device")[], startRow = 0) {
  return { startDate: start, endDate: end, dimensions, type: "web", scope: "generativeAi", rowLimit: 25000, startRow };
}

/** Builds the section's data from the API rows. No total row, or a total with no impressions, is "empty". */
export function generativeAiResult(totals: AiRow[], prevTotals: AiRow[], pages: AiRow[], top = 20): GenerativeAi {
  const t = totals[0];
  if (!t || !t.impressions) return { status: "empty" };
  return {
    status: "ok",
    totals: { clicks: t.clicks, impressions: t.impressions, ctr: t.ctr },
    prevTotals: prevTotals[0] ? { clicks: prevTotals[0].clicks, impressions: prevTotals[0].impressions, ctr: prevTotals[0].ctr } : null,
    pages: [...pages]
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, top)
      .map((r) => ({ page: r.keys?.[0] ?? "", clicks: r.clicks, impressions: r.impressions, ctr: r.ctr })),
  };
}

/** Markdown lines for the report. `short` trims the site host from a page URL. */
export function generativeAiSection(ai: GenerativeAi, short: (u: string) => string): string[] {
  const L = ["", "## Google AI Overviews and AI Mode", ""];
  if (ai.status === "error") {
    L.push(`Not available this run: the API returned an error (${ai.error}). The rest of the report is unaffected.`);
    return L;
  }
  if (ai.status === "empty") {
    L.push("The API answered with no AI Overviews or AI Mode data for these 28 days.");
    return L;
  }
  const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
  const prev = ai.prevTotals;
  L.push(
    `**${ai.totals.clicks.toLocaleString("en-US")} clicks**, ${ai.totals.impressions.toLocaleString("en-US")} impressions, click rate ${pct(ai.totals.ctr)}` +
      (prev ? ` (28 days before: ${prev.clicks.toLocaleString("en-US")} clicks, ${prev.impressions.toLocaleString("en-US")} impressions).` : "."),
    "",
    "These are part of the Search totals above, not extra traffic. Google gives no query or position for them.",
    ""
  );
  if (ai.pages.length) {
    L.push("| Page | Impressions | Clicks | Click rate |", "| --- | --- | --- | --- |");
    for (const r of ai.pages) L.push(`| ${short(r.page)} | ${r.impressions} | ${r.clicks} | ${pct(r.ctr)} |`);
  }
  return L;
}
