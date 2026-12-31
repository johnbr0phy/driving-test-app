"use client";

import { useState } from "react";
import { CARD, ShowAllButton, TabError, TabHeader, TabLoading, fmtUpdated, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import { QuestionSheet } from "@/components/admin/QuestionSheet";
import { ReplyDialog } from "@/components/admin/ReplyDialog";
import type { QuestionHealthPayload } from "@/lib/server/questionHealth";
import type { HeldChoice, HeldReportCard } from "@/lib/heldReportCard";

// Question quality, as the spreadsheet John liked (Dec 30 2026): every student
// report and audit finding in one sheet (components/admin/QuestionSheet.tsx),
// then what the automation did this week. The daily audit settles flags and
// reports and fixes findings in PRs that merge themselves. Two things wait for
// John, in the yellow "Your call" cells: a report the audit could not settle,
// and the reply to any student who left an email, since no email is sent
// without his okay. The review dashboard asks the same (/api/cron/review-dash).
// Data from /api/admin/questions (lib/server/questionHealth.ts).

function Tile({ label, value }: { label: string; value: number | string }) {
  return (
    <div className={CARD}>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-50">{value}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
    </div>
  );
}

export function QuestionsTab() {
  const { data, error, loading, refreshing, updating, reload } = useAdminFetch<QuestionHealthPayload>("/api/admin/questions");
  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  return <QuestionsView data={data} reload={reload} refreshing={refreshing} updating={updating} />;
}

export function QuestionsView({ data, reload, refreshing, updating }: { data: QuestionHealthPayload; reload: (refresh?: boolean) => void; refreshing: boolean; updating: boolean }) {
  const upcoming = useTopN(data.upcoming);
  const [picked, setPicked] = useState<{ card: HeldReportCard; choice: HeldChoice } | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [settled, setSettled] = useState<string[]>([]);
  const busy = data.inProgress;
  // A call just made drops out at once, before the refreshed sheet lands.
  const held = data.held.filter((c) => !settled.includes(c.id));
  const inProgress = busy.findings + busy.reports + busy.flags + busy.sources;

  return (
    <div className="space-y-4 sm:space-y-6">
      <TabHeader
        subtitle={data.lastAudit ? `Last audit ${fmtUpdated(data.lastAudit.at)}: ${data.lastAudit.checked} questions checked` : "No audit has run yet"}
        onRefresh={() => reload(true)}
        refreshing={refreshing}
        updating={updating}
      />

      <p className="text-sm text-gray-600 dark:text-gray-300">
        <span className="font-semibold text-gray-900 dark:text-gray-50">
          {held.length > 0 ? `${held.length === 1 ? "1 report waits" : `${held.length} reports wait`} for your call. ` : "Nothing here needs you. "}
        </span>
        No student is emailed until you okay it.
        {inProgress > 0 && ` ${inProgress} items are being worked on now (${busy.findings} findings, ${busy.reports} reports, ${busy.flags} flags, ${busy.sources} pages).`}
      </p>
      {saved && (
        <p role="status" className="text-sm font-medium text-green-700 dark:text-green-400">
          {saved}
        </p>
      )}

      <QuestionSheet sheet={data.sheet} held={held} onPick={(card, choice) => setPicked({ card, choice })} />
      {picked && (
        <ReplyDialog
          card={picked.card}
          choice={picked.choice}
          onClose={() => setPicked(null)}
          onDone={(text) => {
            setSettled((ids) => [...ids, picked.card.id]);
            setSaved(text);
            setPicked(null);
            reload(true);
          }}
        />
      )}

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <Tile label="Questions fixed (7 days)" value={data.week.fixed} />
        <Tile label="Doubts checked, kept" value={data.week.kept} />
        <Tile label="Students replied to" value={data.week.replies} />
        <Tile label="Official pages handled" value={data.week.sources} />
        <Tile label="Exam updates merged" value={data.week.upkeep} />
      </div>

      <section className={CARD}>
        <h2 className="font-semibold">Exam changes the weekly upkeep will apply</h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Each one is taken within 7 days of its date, checked on the official source, and merged.</p>
        {upcoming.shown.length === 0 ? (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">None.</p>
        ) : (
          <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
            {upcoming.shown.map((e) => (
              <li key={`${e.exam}|${e.date}`} className="py-2 text-sm">
                <span className="font-medium text-gray-900 dark:text-gray-50">
                  {e.exam}, {e.recheck ? `rechecking ${e.recheck}` : e.date}
                </span>
                <span className="text-gray-600 dark:text-gray-300">: {e.what}</span>
              </li>
            ))}
          </ul>
        )}
        <ShowAllButton hidden={upcoming.hidden} all={upcoming.all} onToggle={upcoming.toggle} />
      </section>
    </div>
  );
}
