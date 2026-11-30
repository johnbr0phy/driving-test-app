"use client";

import { CARD, ROW, STICKY_COL, ShowAllButton, TableScroll, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";

// Accounts whose progress failed to load or save (lib/syncErrorReport.ts,
// /api/sync-error, /api/admin/sync-errors). One row per account.

type Account = {
  uid: string; total: number; load: number; save: number; lastAt: string; lastKind: string; lastCode: string;
  lastMessage: string; lastPath: string; docBytes: number | null; completedTests: number | null; answerHistory: number | null;
  days: Record<string, number>;
};
type Payload = { accounts: Account[]; internalAccounts: number };

const H2 = "text-base font-semibold text-gray-900 dark:text-gray-50";
const SUB = "mt-1 text-sm text-gray-600 dark:text-gray-300";
const TH = "text-right font-medium pb-2 px-2 whitespace-nowrap";
const TD = "py-2 px-2 text-right tabular-nums whitespace-nowrap";
const fmt = (n: number) => n.toLocaleString("en-US");
const kb = (n: number | null) => (n == null ? "-" : `${Math.round(n / 1024)} KB`);

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);
}

export function SyncErrorsCard() {
  const { data, error, loading } = useAdminFetch<Payload>("/api/admin/sync-errors");
  const rows = useTopN(data?.accounts ?? []);
  if (loading) return <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading progress save errors...</div>;
  if (error || !data) return null;
  const since = (n: number) => {
    const from = daysAgo(n - 1);
    return data.accounts.filter((a) => Object.keys(a.days).some((d) => d >= from)).length;
  };
  const near = data.accounts.filter((a) => (a.docBytes ?? 0) >= 900 * 1024).length;
  return (
    <div className={`${CARD} mb-3 sm:mb-4`}>
      <h2 className={H2}>Progress load and save errors</h2>
      <p className={SUB}>
        Signed-in accounts whose page failed to load or save their progress, newest first. Size is the account document when the error came in (the
        limit is 1,024 KB). Internal accounts are left out{data.internalAccounts > 0 ? ` (${data.internalAccounts} affected)` : ""}. Days are UTC.
      </p>
      {data.accounts.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">No errors reported.</p>
      ) : (
        <>
          <p className="mt-3 text-sm text-gray-900 dark:text-gray-50">
            <span className="font-semibold tabular-nums">{fmt(since(1))}</span> accounts today,{" "}
            <span className="tabular-nums">{fmt(since(7))}</span> in the last 7 days,{" "}
            <span className="tabular-nums">{fmt(data.accounts.length)}</span> since counting began
            {near > 0 ? <>; <span className="tabular-nums">{fmt(near)}</span> at 900 KB or more</> : null}.
          </p>
          <TableScroll className="mt-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 dark:text-gray-400">
                  <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Account</th>
                  <th className={TH}>Last</th>
                  <th className={TH}>Loads</th>
                  <th className={TH}>Saves</th>
                  <th className={TH}>Size</th>
                  <th className={TH}>Tests</th>
                  <th className={TH}>Answers</th>
                  <th className="text-left font-medium pb-2 px-2">Last error</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {rows.shown.map((a) => (
                  <tr key={a.uid} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                    <td className={`py-2 pr-2 font-mono text-xs ${STICKY_COL}`}>{a.uid.slice(0, 10)}</td>
                    <td className={TD}>{a.lastAt.slice(0, 16).replace("T", " ")}</td>
                    <td className={TD}>{fmt(a.load)}</td>
                    <td className={TD}>{fmt(a.save)}</td>
                    <td className={TD}>{kb(a.docBytes)}</td>
                    <td className={TD}>{a.completedTests == null ? "-" : fmt(a.completedTests)}</td>
                    <td className={TD}>{a.answerHistory == null ? "-" : fmt(a.answerHistory)}</td>
                    <td className="py-2 px-2 text-xs text-gray-600 dark:text-gray-300 min-w-[16rem]">
                      {a.lastKind} {a.lastCode}: {a.lastMessage.slice(0, 120)} <span className="text-gray-400">{a.lastPath}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <ShowAllButton hidden={rows.hidden} all={rows.all} onToggle={rows.toggle} noun="more accounts" />
        </>
      )}
    </div>
  );
}
