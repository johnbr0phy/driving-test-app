"use client";

import { useState, type ReactNode } from "react";
import { CARD, ROW, STICKY_COL, ShowAllButton, useTopN } from "@/components/admin/AdminTabParts";
import { QuestionDialog } from "@/components/admin/QuestionDialog";
import { SHEET_ACTIONS, type SheetAction, type SheetRow } from "@/lib/questionSheet";
import type { QuestionSheet as Sheet } from "@/lib/server/questionSheet";
import type { HeldChoice, HeldReportCard } from "@/lib/heldReportCard";

// Reported questions laid out like the spreadsheet John liked (Dec 30 2026):
// a summary by best course of action, then a tab of student reports and a tab
// of what our own audit found, one row each, with a yellow "Your call" cell.
// A wide table from the md breakpoint, one card per row on a phone. Both are
// drawn from the same column list, so they never differ. The table scrolls both
// ways inside a box no taller than the screen, so its sideways scrollbar is
// always in reach (this section is also full width: FULL_WIDTH in app/admin/page.tsx).

const TONE: Record<SheetAction, string> = {
  change: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  reword: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  explain: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  look: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  checking: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  keep: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  fixed: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  removed: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};
const LABEL = Object.fromEntries(SHEET_ACTIONS.map((a) => [a.value, a.label])) as Record<SheetAction, string>;
const YELLOW = "bg-yellow-50 dark:bg-yellow-950";

function ActionPill({ action }: { action: SheetAction }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${TONE[action]}`}>{LABEL[action]}</span>;
}

const fmtDay = (iso: string) => (iso ? new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }) : "");

interface Column {
  label: string;
  /** Pixels in the table. */
  width: number;
  cell: (r: SheetRow) => ReactNode;
}

/** Opens the row's own question (QuestionDialog). */
function SeeQuestion({ row }: { row: SheetRow }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="mt-1 block text-blue-700 dark:text-blue-300 underline underline-offset-2">
        See question
      </button>
      {open && <QuestionDialog row={row} onClose={() => setOpen(false)} />}
    </>
  );
}

const QUESTION: Column = {
  label: "Question",
  width: 290,
  cell: (r) =>
    r.question ? (
      <>
        <span className="font-medium text-gray-900 dark:text-gray-50">{r.question}</span>
        <SeeQuestion row={r} />
      </>
    ) : (
      "No longer in the bank."
    ),
};
const OPTIONS: Column = {
  label: "Options",
  width: 210,
  cell: (r) =>
    r.options.length ? (
      <ul className="space-y-0.5">
        {r.options.map((o, i) => (
          <li key={i}>
            {"ABCDEF"[i]}) {o}
          </li>
        ))}
      </ul>
    ) : r.question ? (
      "Not multiple choice"
    ) : null,
};
const ANSWER: Column = { label: "Our answer", width: 160, cell: (r) => r.answer };
const EXAM: Column = { label: "Exam", width: 150, cell: (r) => r.examName };
const CHANGE: Column = { label: "What to change", width: 280, cell: (r) => r.change };
const HAPPENED: Column = { label: "What happened so far", width: 190, cell: (r) => r.happened };
const ID: Column = { label: "Question ID", width: 130, cell: (r) => <span className="font-mono text-[11px]">{r.questionId}</span> };

const REPORT_COLUMNS: Column[] = [
  EXAM,
  QUESTION,
  OPTIONS,
  ANSWER,
  { label: "Student picked", width: 160, cell: (r) => r.picked },
  { label: "Why they reported it", width: 140, cell: (r) => r.reason },
  { label: "What the student said", width: 220, cell: (r) => (r.words ? <span className="italic">&ldquo;{r.words}&rdquo;</span> : "No comment") },
  { label: "Who is right", width: 110, cell: (r) => r.who },
  { label: "Why we think so", width: 300, cell: (r) => r.why },
  CHANGE,
  HAPPENED,
  { label: "Reported on", width: 100, cell: (r) => `${fmtDay(r.at)}${r.lang !== "en" ? ` (${r.lang})` : ""}` },
  ID,
];

const FINDING_COLUMNS: Column[] = [
  EXAM,
  QUESTION,
  OPTIONS,
  ANSWER,
  { label: "What is wrong", width: 300, cell: (r) => r.why },
  CHANGE,
  HAPPENED,
  { label: "Found on", width: 100, cell: (r) => fmtDay(r.at) },
  ID,
];

type Pick = (card: HeldReportCard, choice: HeldChoice) => void;

/** John's cell: the choices while a row waits for him, otherwise that nothing is needed. */
function YourCall({ card, onPick }: { card: HeldReportCard | undefined; onPick: Pick }) {
  if (!card) return <span className="text-gray-500 dark:text-gray-400">Nothing needed</span>;
  return (
    <div className="flex flex-col items-start gap-1.5">
      {card.choices.map((ch) => (
        <button
          key={ch.decision}
          type="button"
          onClick={() => onPick(card, ch)}
          className="w-full rounded-md border border-yellow-400 dark:border-yellow-700 bg-white dark:bg-gray-900 px-2 py-1 text-left text-xs font-medium text-gray-900 dark:text-gray-50 hover:bg-yellow-100 dark:hover:bg-yellow-900"
        >
          {ch.label}
        </button>
      ))}
    </div>
  );
}

function Rows({ rows, columns, calls, onPick }: { rows: SheetRow[]; columns: Column[]; calls: Map<string, HeldReportCard> | null; onPick: Pick }) {
  const list = useTopN(rows);
  const width = 150 + (calls ? 190 : 0) + columns.reduce((n, c) => n + c.width, 0);
  if (rows.length === 0) return <p className="p-4 text-sm text-gray-500 dark:text-gray-400">Nothing here.</p>;
  return (
    <>
      <div
        role="region"
        aria-label="Questions table"
        tabIndex={0}
        className="admin-sheet-scroll hidden md:block overflow-auto max-h-[calc(100dvh-6rem)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-400"
      >
        <table className="table-fixed min-w-full text-xs text-gray-700 dark:text-gray-200" style={{ width }}>
          <colgroup>
            <col style={{ width: 150 }} />
            {calls && <col style={{ width: 190 }} />}
            {columns.map((c) => (
              <col key={c.label} style={{ width: c.width }} />
            ))}
          </colgroup>
          <thead className="sticky top-0 z-[2] shadow-[0_1px_0] shadow-gray-200 dark:shadow-gray-800">
            <tr className={ROW}>
              <th className={`${STICKY_COL} px-3 py-2 text-left font-semibold`}>Best course of action</th>
              {calls && <th className="px-3 py-2 text-left font-semibold">Your call</th>}
              {columns.map((c) => (
                <th key={c.label} className="px-3 py-2 text-left font-semibold">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {list.shown.map((r) => (
              <tr key={r.id} className={`${ROW} align-top`}>
                <td className={`${STICKY_COL} px-3 py-3`}>
                  <ActionPill action={r.action} />
                </td>
                {calls && (
                  <td className={`px-3 py-3 ${YELLOW}`}>
                    <YourCall card={calls.get(r.id)} onPick={onPick} />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.label} className="px-3 py-3 break-words">
                    {c.cell(r)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
        {list.shown.map((r) => (
          <li key={r.id} className="p-4 text-sm">
            <ActionPill action={r.action} />
            <dl className="mt-2 space-y-2">
              {columns.map((c) => {
                const value = c.cell(r);
                return value ? (
                  <div key={c.label}>
                    <dt className="text-xs text-gray-500 dark:text-gray-400">{c.label}</dt>
                    <dd className="text-gray-800 dark:text-gray-100 break-words">{value}</dd>
                  </div>
                ) : null;
              })}
            </dl>
            {calls?.has(r.id) && (
              <div className={`mt-3 rounded-lg p-3 ${YELLOW}`}>
                <p className="mb-2 text-xs font-semibold text-gray-900 dark:text-gray-50">Your call</p>
                <YourCall card={calls.get(r.id)} onPick={onPick} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="px-4 pb-4">
        <ShowAllButton hidden={list.hidden} all={list.all} onToggle={list.toggle} />
      </div>
    </>
  );
}

export function QuestionSheet({ sheet, held, onPick }: { sheet: Sheet; held: HeldReportCard[]; onPick: Pick }) {
  const [tab, setTab] = useState<"reports" | "findings">("reports");
  const [only, setOnly] = useState<SheetAction | null>(null);
  const calls = new Map(held.map((c) => [c.id, c]));
  const count = (rows: SheetRow[], a: SheetAction) => rows.filter((r) => r.action === a).length;
  const summary = SHEET_ACTIONS.map((a) => ({ ...a, reports: count(sheet.reports, a.value), findings: count(sheet.findings, a.value) })).filter((a) => a.reports + a.findings > 0);
  const rows = (only ? sheet[tab].filter((r) => r.action === only) : sheet[tab]) as SheetRow[];
  const tabs = [
    { id: "reports" as const, label: "Student reports" },
    { id: "findings" as const, label: "Found by our audit" },
  ];

  return (
    <>
      <section className={`${CARD} !p-0`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Best course of action</th>
                <th className="px-3 py-2 text-right font-medium">Student reports</th>
                <th className="px-3 py-2 text-right font-medium">Found by our audit</th>
                <th className="hidden md:table-cell px-4 py-2 text-left font-medium">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {summary.map((a) => (
                <tr key={a.value} className={only === a.value ? "bg-gray-50 dark:bg-gray-800" : ""}>
                  <td className="px-4 py-2">
                    <button type="button" aria-pressed={only === a.value} onClick={() => setOnly(only === a.value ? null : a.value)} title="Show only these">
                      <ActionPill action={a.value} />
                    </button>
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.reports}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.findings}</td>
                  <td className="hidden md:table-cell px-4 py-2 text-gray-600 dark:text-gray-300">{a.means}</td>
                </tr>
              ))}
              <tr className="font-semibold">
                <td className="px-4 py-2">Total</td>
                <td className="px-3 py-2 text-right tabular-nums">{sheet.reports.length}</td>
                <td className="px-3 py-2 text-right tabular-nums">{sheet.findings.length}</td>
                <td className="hidden md:table-cell" />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${CARD} !p-0`}>
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 dark:border-gray-800 px-4 py-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${tab === t.id ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900" : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"}`}
            >
              {t.label} ({sheet[t.id].length})
            </button>
          ))}
          {only && (
            <button type="button" onClick={() => setOnly(null)} className="text-xs text-gray-600 dark:text-gray-300 underline underline-offset-2">
              Showing only {LABEL[only]}. Show all
            </button>
          )}
        </div>
        <Rows key={`${tab}|${only}`} rows={rows} columns={tab === "reports" ? REPORT_COLUMNS : FINDING_COLUMNS} calls={tab === "reports" ? calls : null} onPick={onPick} />
      </section>
    </>
  );
}
