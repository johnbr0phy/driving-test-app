"use client";

import { useState } from "react";
import { CARD, ShowAllButton, TabHeader, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import { SYNC_STATUSES, syncErrorRows, type SyncErrorAccount } from "@/lib/syncErrorsAdmin";

type Payload = { accounts: SyncErrorAccount[]; internalAccounts: number };
const FILTERS = ["All", ...SYNC_STATUSES] as const;
const BADGE = {
  Unresolved: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  Recovered: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  Unknown: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};
const fmt = (n: number) => n.toLocaleString("en-US");
const time = (iso: string) => iso.slice(0, 19).replace("T", " ");

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);
}

export function SyncErrorsCard() {
  const { data, error, loading, refreshing, updating, reload } = useAdminFetch<Payload>("/api/admin/sync-errors");
  const [filter, setFilter] = useState<typeof FILTERS[number]>("All");
  const issues = syncErrorRows(data?.accounts ?? []);
  const rows = useTopN(filter === "All" ? issues : issues.filter((row) => row.status === filter));
  if (loading) return <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading progress errors...</div>;
  const accounts = data?.accounts ?? [];
  const since = (n: number) => {
    const from = daysAgo(n - 1);
    return accounts.filter((a) => Object.keys(a.days).some((d) => d >= from)).length;
  };
  const near = accounts.filter((a) => (a.docBytes ?? 0) >= 900 * 1024).length;
  return (
    <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-900 dark:text-gray-50`}>
      <h2 className="mb-1 text-base font-semibold">Progress load and save errors</h2>
      <TabHeader
        subtitle={`Times in UTC. Internal accounts excluded${data?.internalAccounts ? ` (${fmt(data.internalAccounts)} affected)` : ""}.`}
        refreshing={refreshing}
        updating={updating}
        onRefresh={() => reload(true)}
      />
      {error || !data ? (
        <p role="alert" className="text-red-700 dark:text-red-300">Could not load the error report. Try refreshing.</p>
      ) : accounts.length === 0 ? (
        <p>No errors reported.</p>
      ) : (
        <>
          <p className="tabular-nums">
            Affected accounts today <strong>{fmt(since(1))}</strong> · Last 7 days <strong>{fmt(since(7))}</strong> · All time <strong>{fmt(accounts.length)}</strong>
            {near > 0 && <> · {fmt(near)} near the size limit (900 of 1,024 KB or more)</>}
          </p>
          <p className="mt-2 text-xs text-gray-600 dark:text-gray-300">
            Each account shows its latest load and save errors separately. Unresolved means no successful retry reported yet.
            Unknown means recovery tracking was unavailable. Counts beside Load and Save include repeat reports.
          </p>
          <div role="group" aria-label="Filter errors by status" className="my-3 flex flex-wrap gap-2">
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className="rounded-full border border-gray-200 px-3 py-2 text-xs font-medium tabular-nums aria-pressed:bg-gray-900 aria-pressed:text-white dark:border-gray-700 dark:aria-pressed:bg-white dark:aria-pressed:text-gray-900"
              >
                {option} {fmt(option === "All" ? issues.length : issues.filter((row) => row.status === option).length)}
              </button>
            ))}
          </div>
          {!rows.shown.length && <p>No {filter.toLowerCase()} errors.</p>}
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {rows.shown.map(({ account: a, kind, status, at, recoveredAt, code, message, path, docBytes, completedTests, answerHistory }) => (
              <li key={`${a.uid}-${kind}`} className="grid gap-2 py-3 text-xs sm:grid-cols-[12rem_1fr] sm:gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded px-2 py-1 font-medium ${BADGE[status]}`}>{status}</span>
                    <span className="font-medium">{kind === "load" ? "Load" : "Save"} ({fmt(a[kind])})</span>
                  </div>
                  {at && <p className="mt-1 tabular-nums">Failed {time(at)}</p>}
                  {recoveredAt && <p className="tabular-nums">Recovered {time(recoveredAt)}</p>}
                </div>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-mono" title={a.uid}>{a.uid.slice(0, 10)}</span>
                    {docBytes != null && <> · {fmt(Math.round(docBytes / 1024))} KB</>}
                    {completedTests != null && <> · Tests {fmt(completedTests)}</>}
                    {answerHistory != null && <> · Answers {fmt(answerHistory)}</>}
                  </p>
                  <p className="mt-1 text-sm">{[code, message].filter(Boolean).join(" · ") || "No error details recorded."}</p>
                  {path && <p className="text-gray-500 dark:text-gray-400">{path}</p>}
                </div>
              </li>
            ))}
          </ul>
          <ShowAllButton hidden={rows.hidden} all={rows.all} onToggle={rows.toggle} noun="more errors" />
        </>
      )}
    </div>
  );
}
