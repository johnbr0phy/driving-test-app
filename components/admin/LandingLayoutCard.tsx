"use client";

import { useState } from "react";
import { CARD, ROW, STICKY_COL, TableScroll } from "@/components/admin/AdminTabParts";
import { LAYOUT_SCREENS, type LayoutActivity, type LayoutArm, type LayoutReport, type LayoutReturnTotals, type LayoutScreen, type LayoutTotals } from "@/lib/landingLayoutTest";

type Screen = "all" | LayoutScreen;
type Metric = Exclude<keyof LayoutTotals, "shown">;
const metrics: [Metric, string][] = [
  ["card", "First card answered"],
  ["answered", "Answered anywhere"],
  ["completed", "Finished a practice set"],
  ["dashboard", "Reached a dashboard"],
  ["signup", "Created an account"],
];
const cell = "py-2 pl-1.5 sm:pl-4 text-right tabular-nums sm:whitespace-nowrap";

function totals(report: LayoutReport, arm: LayoutArm, screen: Screen) {
  const sum: LayoutTotals = { shown: 0, card: 0, answered: 0, completed: 0, dashboard: 0, signup: 0 };
  const activity: LayoutActivity = { shown: 0, questions: 0, premium: 0 };
  const returns: LayoutReturnTotals = { shown: 0, day1: 0, back1: 0, day3: 0, back3: 0, day7: 0, back7: 0 };
  for (const size of LAYOUT_SCREENS) {
    if (screen !== "all" && screen !== size) continue;
    const group = report.groups[`${arm}_${size}`];
    sum.shown += group?.shown ?? 0;
    for (const [metric] of metrics) sum[metric] += group?.[metric] ?? 0;
    // The experiment predates activity tracking. Only use browsers observed for these outcomes.
    const tracked = report.activity?.groups[`${arm}_${size}`];
    activity.shown += tracked?.shown ?? 0;
    activity.questions += tracked?.questions ?? 0;
    activity.premium += tracked?.premium ?? 0;
    const back = report.returns?.groups[`${arm}_${size}`];
    for (const key of ["shown", "day1", "back1", "day3", "back3", "day7", "back7"] as const) returns[key] += back?.[key] ?? 0;
  }
  return { ...sum, activity, returns };
}

const count = (n: number) => n.toLocaleString("en-US");
const rate = (k: number, n: number, digits = 1) => n ? `${count(k)} (${(100 * k / n).toFixed(digits)}%)` : "Pending";
const average = (group: LayoutActivity) => group.shown ? (group.questions / group.shown).toFixed(2) : "Pending";

function difference(a: number, b: number, digits: number, unit = "") {
  const rounded = Number((b - a).toFixed(digits));
  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(digits)}${unit}`;
}

function row(label: string, a: string, b: string, change = "", primary = false) {
  return (
    <tr key={label} className={`${ROW} ${primary ? "font-semibold" : ""}`}>
      <th scope="row" className={`text-left py-2 pr-1 sm:pr-2 ${primary ? "font-semibold" : "font-normal"} ${STICKY_COL}`}>{label}</th>
      <td className={cell}>{a}</td>
      <td className={cell}>{b}</td>
      <td className={`${cell} whitespace-nowrap`}>{change}</td>
    </tr>
  );
}

function ComparisonTable({ label, hybrid, children }: { label: string; hybrid: boolean; children: React.ReactNode }) {
  return (
    <TableScroll className="mt-2">
      <table className="w-full text-[13px] sm:text-sm" aria-label={label}>
        <thead>
          <tr className={`${ROW} text-xs text-gray-500 dark:text-gray-400`}>
            <th scope="col" className={`w-[34%] text-left font-medium ${STICKY_COL}`}>Outcome</th>
            <th scope="col" className={`${cell} w-[22%]`}>A<span className="hidden sm:inline"> ·</span> <span className="block sm:inline">Start</span></th>
            <th scope="col" className={`${cell} w-[22%]`}>{hybrid ? "D" : "B"}<span className="hidden sm:inline"> ·</span> <span className="block sm:inline">{hybrid ? "Hybrid" : "Question"}</span></th>
            <th scope="col" className={`${cell} whitespace-nowrap`}>{hybrid ? "D" : "B"} minus A</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">{children}</tbody>
      </table>
    </TableScroll>
  );
}

export function LandingLayoutCard({ report, hybrid = false }: { report: LayoutReport; hybrid?: boolean }) {
  const [screen, setScreen] = useState<Screen>("all");
  const a = totals(report, hybrid ? "start2" : "a", screen);
  const b = totals(report, hybrid ? "d" : "b", screen);
  const both = a.shown > 0 && b.shown > 0;
  const trackedA = a.activity;
  const trackedB = b.activity;
  const bothTracked = trackedA.shown > 0 && trackedB.shown > 0;
  const backA = a.returns;
  const backB = b.returns;
  const backRow = (label: string, base: "day1" | "day3" | "day7", back: "back1" | "back3" | "back7") =>
    row(label, rate(backA[back], backA[base]), rate(backB[back], backB[base]), backA[base] && backB[base]
      ? difference(100 * backA[back] / backA[base], 100 * backB[back] / backB[base], 1, " pp") : "Pending");
  return (
    <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-900 dark:text-gray-50`}>
      <h2 className="text-base font-semibold">{hybrid ? "Does going to the dashboard after one answer help people finish a set?" : "Does leading with the question get more first answers?"}</h2>
      <p className="mt-1 text-gray-600 dark:text-gray-300">
        A puts the start button first. {hybrid ? "D opens with a question. “Keep going” opens the dashboard with step 1 complete and the same sign-up card as A." : "B puts the same question first."} Each eligible signed-out browser counts once,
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
      <ComparisonTable label="Landing page results" hybrid={hybrid}>
        {row("Browsers", count(a.shown), count(b.shown))}
        {metrics.filter(([key]) => hybrid || key !== "completed").map(([key, label]) => row(label, rate(a[key], a.shown), rate(b[key], b.shown),
          both ? difference(100 * a[key] / a.shown, 100 * b[key] / b.shown, 1, " pp") : "Pending", key === (hybrid ? "completed" : "card")))}
      </ComparisonTable>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {hybrid ? "The primary measure is the share of browsers that master at least one training set, part or drill within 24 hours. Answering the opening question alone does not count as finishing a set." : "The primary measure is a first answer on the original landing card."} Mobile means a screen up to 840 pixels wide at the first visit.
      </p>
      <h3 className="mt-4 border-t border-gray-200 dark:border-gray-800 pt-4 font-semibold">Practice and Premium</h3>
      <p className="mt-1 text-gray-600 dark:text-gray-300">
        {report.activity?.since
          ? <>New browsers since <time dateTime={report.activity.since} className="whitespace-nowrap">{report.activity.since.slice(0, 16).replace("T", " ")} UTC</time>.</>
          : "Waiting for the first eligible browser."}
      </p>
      <ComparisonTable label="Practice and Premium" hybrid={hybrid}>
        {row("Browsers tracked", count(trackedA.shown), count(trackedB.shown))}
        {row("Avg questions answered", average(trackedA), average(trackedB), bothTracked
          ? difference(trackedA.questions / trackedA.shown, trackedB.questions / trackedB.shown, 2) : "Pending")}
        {row("Total questions answered", trackedA.shown ? count(trackedA.questions) : "Pending",
          trackedB.shown ? count(trackedB.questions) : "Pending")}
        {row("Premium buyers", rate(trackedA.premium, trackedA.shown, 2), rate(trackedB.premium, trackedB.shown, 2), bothTracked
          ? difference(100 * trackedA.premium / trackedA.shown, 100 * trackedB.premium / trackedB.shown, 2, " pp") : "Pending")}
      </ComparisonTable>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        Averages include browsers with zero answers. Skipped questions do not count.
        Premium is a one-time purchase. We count each paying browser once when checkout tracking is allowed.
        We exclude gifts and fully refunded orders.
      </p>
      <h3 className="mt-4 border-t border-gray-200 dark:border-gray-800 pt-4 font-semibold">Coming back</h3>
      <p className="mt-1 text-gray-600 dark:text-gray-300">
        {report.returns?.since
          ? <>New browsers since <time dateTime={report.returns.since} className="whitespace-nowrap">{report.returns.since.slice(0, 16).replace("T", " ")} UTC</time>.</>
          : "Waiting for the first eligible browser."}
      </p>
      <ComparisonTable label="Coming back" hybrid={hybrid}>
        {row("Browsers tracked", count(backA.shown), count(backB.shown))}
        {row("Old enough for day 1", count(backA.day1), count(backB.day1))}
        {backRow("Back on day 1", "day1", "back1")}
        {row("Old enough for day 3", count(backA.day3), count(backB.day3))}
        {backRow("Back within 3 days", "day3", "back3")}
        {row("Old enough for day 7", count(backA.day7), count(backB.day7))}
        {backRow("Back within 7 days", "day7", "back7")}
      </ComparisonTable>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        A return is any later page view on the same browser, signed in or not. Day 1 means 24 to 48 hours after the
        first landing. Within 3 days and within 7 days mean from 24 hours after it up to day 3 or day 7. Each rate counts only browsers first seen on a
        UTC day that is fully past its window, so recent browsers wait in the tracked count.
        Arms are random, so a clear gap here comes from the layout itself, not from who chose to open a dashboard.
      </p>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        The first two tables track the first 24 hours on the same browser. Recent visits are still in progress.
        Rate differences are in percentage points (pp).
      </p>
    </div>
  );
}
