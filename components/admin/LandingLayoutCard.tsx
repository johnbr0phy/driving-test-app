"use client";

import { useState } from "react";
import { CARD, ROW, STICKY_COL, TableScroll } from "@/components/admin/AdminTabParts";
import { LAYOUT_SCREENS, type LayoutArm, type LayoutReport, type LayoutScreen, type LayoutTotals } from "@/lib/landingLayoutTest";

type Screen = "all" | LayoutScreen;
type Metric = Exclude<keyof LayoutTotals, "shown">;
const metrics: [Metric, string][] = [
  ["card", "First card answered"],
  ["answered", "Answered anywhere"],
  ["dashboard", "Reached a dashboard"],
  ["signup", "Created an account"],
];
const cell = "py-2 pl-4 text-right tabular-nums whitespace-nowrap";

function totals(report: LayoutReport, arm: LayoutArm, screen: Screen) {
  const sum: LayoutTotals = { shown: 0, card: 0, answered: 0, dashboard: 0, signup: 0 };
  for (const size of LAYOUT_SCREENS) {
    if (screen !== "all" && screen !== size) continue;
    const group = report.groups[`${arm}_${size}`];
    sum.shown += group?.shown ?? 0;
    for (const [metric] of metrics) sum[metric] += group?.[metric] ?? 0;
  }
  return sum;
}

const points = (x: number) => `${x > 0 ? "+" : ""}${(100 * x).toFixed(1)}`;
const rate = (k: number, n: number) => n ? `${k.toLocaleString()} (${(100 * k / n).toFixed(1)}%)` : "Pending";

export function LandingLayoutCard({ report }: { report: LayoutReport }) {
  const [screen, setScreen] = useState<Screen>("all");
  const a = totals(report, "a", screen);
  const b = totals(report, "b", screen);
  const both = a.shown > 0 && b.shown > 0;
  return (
    <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-900 dark:text-gray-50`}>
      <h2 className="text-base font-semibold">Does leading with the question get more first answers?</h2>
      <p className="mt-1 text-gray-600 dark:text-gray-300">
        A puts the start button first. B puts the same question first. Each eligible signed-out browser counts once,
        even if the visitor never scrolls to the choices.
        {report.since && ` Counting since ${report.since.slice(0, 10)}.`}
      </p>
      <div className="mt-3 inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 text-xs">
        {(["all", ...LAYOUT_SCREENS] as const).map((size) => (
          <button key={size} type="button" aria-pressed={screen === size} onClick={() => setScreen(size)}
            className={`px-3 py-1 rounded-md capitalize font-medium ${screen === size ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" : "text-gray-600 dark:text-gray-300"}`}>
            {size}
          </button>
        ))}
      </div>
      <TableScroll className="mt-2">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-gray-500 dark:text-gray-400">
              <th className={`text-left font-medium ${STICKY_COL}`}>Outcome</th>
              <th className={cell}>A · Start</th>
              <th className={cell}>B · Question</th>
              <th className={cell}>B minus A</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            <tr className={ROW}>
              <th scope="row" className={`text-left font-normal pr-2 ${STICKY_COL}`}>Browsers</th>
              <td className={cell}>{a.shown.toLocaleString()}</td>
              <td className={cell}>{b.shown.toLocaleString()}</td>
              <td />
            </tr>
            {metrics.map(([key, label]) => (
              <tr key={key} className={`${ROW} ${key === "card" ? "font-semibold" : ""}`}>
                <th scope="row" className={`text-left font-[inherit] pr-2 ${STICKY_COL}`}>{label}</th>
                <td className={cell}>{rate(a[key], a.shown)}</td>
                <td className={cell}>{rate(b[key], b.shown)}</td>
                <td className={cell}>{both ? `${points(b[key] / b.shown - a[key] / a.shown)} pp` : "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        The primary measure is a first answer on the original landing card. All rates use exposed browsers.
        Outcomes count for 24 hours, so recent visits are still accumulating outcomes. Differences are in percentage points.
        Mobile means a screen up to 840 pixels wide at the first visit.
      </p>
    </div>
  );
}
