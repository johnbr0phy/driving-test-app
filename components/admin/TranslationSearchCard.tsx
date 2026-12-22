"use client";

import { CARD, ROW, STICKY_COL, ShowAllButton, TableScroll, useTopN } from "@/components/admin/AdminTabParts";
import { TEST_LANGUAGES } from "@/i18n";
import type { TranslationReport } from "@/lib/gscTranslations";

type Page = TranslationReport["pages"][number];
const order: Record<Page["kind"], number> = { pilot: 0, base: 1, spanish: 2, existing: 3 };

function SearchValues({ values }: { values: Page["current"] }) {
  if (!values) return <span className="text-gray-500 dark:text-gray-400">No row</span>;
  return (
    <span className="grid grid-cols-4 text-right tabular-nums gap-2">
      <span>{values.clicks.toLocaleString("en-US")}</span>
      <span>{values.impressions.toLocaleString("en-US")}</span>
      <span>{(values.ctr * 100).toFixed(1)}%</span>
      <span>{values.position.toFixed(1)}</span>
    </span>
  );
}

export function TranslationSearchCard({ report }: { report?: TranslationReport | null }) {
  const rows = [...(report?.pages ?? [])].sort((a, b) =>
    order[a.kind] - order[b.kind] || (b.batch ?? 0) - (a.batch ?? 0) || (b.current?.clicks ?? -1) - (a.current?.clicks ?? -1)
  );
  const { shown, hidden, all, toggle } = useTopN(rows);
  return (
    <section id="translated-landings" className={`${CARD} mt-4`}>
      <h2 className="text-base font-semibold">Translated landing pages</h2>
      {!report || !rows.length ? (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">No weekly Search Console comparison is available yet.</p>
      ) : (
        <>
          <p className="mt-1 mb-3 text-sm text-gray-600 dark:text-gray-300">
            Google Search Console, {report.start} to {report.end}. The second line compares {report.prevStart} to {report.prevEnd}.
            {" "}NYC Food Protection appears first, then the latest Spanish batches and earlier translations. A lower average position is better.
          </p>
          <TableScroll>
            <table className="w-full text-xs">
              <thead>
                <tr className={ROW}>
                  <th className={`${STICKY_COL} py-2 pr-3 text-left`}>Landing page</th>
                  <th className="py-2 px-2 text-left">Period</th>
                  <th className="py-2 px-2 min-w-[360px]">
                    <span className="grid grid-cols-4 text-right gap-2">
                      <span>Clicks</span><span>Impressions</span><span>CTR</span><span>Avg. position</span>
                    </span>
                  </th>
                  <th className="py-2 pl-3 text-left">URL inspection</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(page => (
                  <tr key={page.path} className={`${ROW} border-t border-gray-100 dark:border-gray-800`}>
                    <td className={`${STICKY_COL} py-3 pr-3`}>
                      <span className="font-semibold">{TEST_LANGUAGES.find(item => item.code === page.lang)?.englishName ?? page.lang}{page.kind === "base" && " (base)"}{page.batch && ` (batch ${page.batch})`}</span>
                      <div className="max-w-[210px] break-words">{page.path}</div>
                    </td>
                    <td className="py-3 px-2">Current<div className="text-gray-500 dark:text-gray-400">Previous</div></td>
                    <td className="py-3 px-2">
                      <SearchValues values={page.current} />
                      <div className="text-gray-500 dark:text-gray-400"><SearchValues values={page.previous} /></div>
                    </td>
                    <td className="py-3 pl-3">
                      {page.verdict ?? "No result"}
                      {page.canonical && <div className="min-w-32 break-all">Google chose {page.canonical}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <ShowAllButton hidden={hidden} all={all} onToggle={toggle} noun="more pages" />
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            “No row” means Search Console returned no metrics for that URL and period. URL inspection is a separate indexing check.
          </p>
        </>
      )}
    </section>
  );
}
