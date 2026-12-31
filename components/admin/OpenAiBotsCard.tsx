"use client";

import { CARD, ROW, STICKY_COL, ShowAllButton, TableScroll, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import { OPENAI_BOT_LABELS, type OpenAiBotReport } from "@/lib/openaiBots";

// Page fetches a day by the bots behind ChatGPT's links (lib/openaiBots.ts),
// next to ChatGPT visits, so a fall in visits can be read against crawling.

const TH = "text-right font-medium pb-2 px-2 whitespace-nowrap";
const TD = "py-2 px-2 text-right tabular-nums whitespace-nowrap";
const fmt = (n: number) => n.toLocaleString("en-US");

export function OpenAiBotsCard({ visits }: { visits: Record<string, number> }) {
  const { data, error, loading } = useAdminFetch<OpenAiBotReport>("/api/admin/openai-bots");
  const counted = Object.keys(data?.daily ?? {}).sort();
  // Every day since counting began: a day with no fetches is the one to notice.
  const days: string[] = [];
  if (counted.length) {
    for (let t = Date.now(); ; t -= 86_400_000) {
      const day = new Date(t).toISOString().slice(0, 10);
      if (day < counted[0]) break;
      days.push(day);
    }
  }
  const dayRows = useTopN(days);
  const errorRows = useTopN(data?.recentErrors ?? []);
  if (loading) return <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading ChatGPT crawling...</div>;
  if (error || !data) return <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Could not load ChatGPT crawling.</div>;
  return (
    <div className={`${CARD} mb-3 sm:mb-4`}>
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-50">ChatGPT crawling</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Pages fetched by {OPENAI_BOT_LABELS.search} (builds ChatGPT&apos;s search index) and {OPENAI_BOT_LABELS.user} (opens a page while answering
        someone). If visits fall while fetches hold, ChatGPT is reading us but linking less. Errors are pages that answered 4xx or 5xx when checked
        again right after the fetch. Days are UTC.
      </p>
      {days.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">No fetches counted yet.</p>
      ) : (
        <>
          <TableScroll className="mt-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 dark:text-gray-400">
                  <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Day</th>
                  <th className={TH}>{OPENAI_BOT_LABELS.search}</th>
                  <th className={TH}>{OPENAI_BOT_LABELS.user}</th>
                  <th className={TH}>Errors</th>
                  <th className={TH}>ChatGPT visitors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {dayRows.shown.map((d) => {
                  const row = data.daily[d];
                  const errors = (row?.searchErrors ?? 0) + (row?.userErrors ?? 0);
                  return (
                    <tr key={d} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                      <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{d}</td>
                      <td className={TD}>{fmt(row?.search ?? 0)}</td>
                      <td className={TD}>{fmt(row?.user ?? 0)}</td>
                      <td className={`${TD} ${errors ? "text-red-700 dark:text-red-300" : ""}`}>{fmt(errors)}</td>
                      <td className={TD}>{fmt(visits[d] ?? 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </TableScroll>
          <ShowAllButton hidden={dayRows.hidden} all={dayRows.all} onToggle={dayRows.toggle} noun="more days" />
          {data.recentErrors.length > 0 && (
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-gray-50">Recent errors</summary>
              <ul className="mt-2 space-y-1 text-sm">
                {errorRows.shown.map((e) => (
                  <li key={e.at + e.path} className="flex justify-between gap-3 text-gray-700 dark:text-gray-200">
                    <span className="break-all">{e.path}</span>
                    <span className="whitespace-nowrap tabular-nums">
                      {e.status}, {e.at.slice(0, 10)}
                    </span>
                  </li>
                ))}
              </ul>
              <ShowAllButton hidden={errorRows.hidden} all={errorRows.all} onToggle={errorRows.toggle} noun="more errors" />
            </details>
          )}
        </>
      )}
    </div>
  );
}
