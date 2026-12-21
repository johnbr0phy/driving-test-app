"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import {
  CARD, ROW, STICKY_COL, ShowAllButton, TabError, TabHeader, TabLoading, TableScroll, fmtUpdated, useAdminFetch, useTopN,
} from "@/components/admin/AdminTabParts";
import { COST_SOURCES, COST_SOURCE_LABELS, firebaseCharges, firebaseWeekChanges, fmtUsd, sumRows, type CostSource, type CostsPayload } from "@/lib/costs";

// What running the site costs a day (lib/server/costsAdmin.ts, /api/admin/costs).

const H2 = "text-base font-semibold text-gray-900 dark:text-gray-50";
const SUB = "mt-1 text-sm text-gray-600 dark:text-gray-300";
const TH = "text-right font-medium pb-2 px-2 whitespace-nowrap";
const TD = "py-2 px-2 text-right tabular-nums whitespace-nowrap";

const COLORS: Record<CostSource, string> = {
  vercel: "#1f2937",
  firebase: "#e11d48",
  claude: "#d97706",
  openai: "#0d9488",
  stripe: "#6366f1",
};

const fmtDay = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function Tile({ label, cents, sub }: { label: string; cents: number; sub?: string }) {
  return (
    <div className={CARD}>
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">{fmtUsd(cents)}</p>
      {sub && <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{sub}</p>}
    </div>
  );
}

const signedUsd = (cents: number) => (cents > 0 ? "+" : "") + fmtUsd(cents);
type ChargeRow = ReturnType<typeof firebaseCharges>[number];
type WeeklyRow = NonNullable<ReturnType<typeof firebaseWeekChanges>>["changes"][number];

function FirebaseBreakdown({ data }: { data: CostsPayload }) {
  const [selected, setSelected] = useState("");
  const days = data.days.map((row) => row.day).reverse();
  const day = days.includes(selected) ? selected : "";
  const weeks = data.sources.firebase.state === "ok" ? firebaseWeekChanges(data.firebaseSkus ?? [], data.days) : null;
  const comparison = selected === "weekly" ? weeks : null;
  const charges = useTopN<ChargeRow | WeeklyRow>(comparison ? comparison.changes : firebaseCharges(data.firebaseSkus ?? [], day));
  if (!data.firebaseSkus?.length) return null;
  return (
    <div className={`${CARD} mb-3 sm:mb-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={H2}>Firebase by service and SKU</h2>
        <select
          aria-label="Firebase billing period"
          className="rounded-md border border-gray-300 bg-white p-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-50"
          value={comparison ? "weekly" : day}
          onChange={(event) => setSelected(event.target.value)}
        >
          <option value="">Last {days.length} days</option>
          {weeks && <option value="weekly">Week over week</option>}
          {days.map((d) => <option key={d} value={d}>{fmtDay(d)}</option>)}
        </select>
      </div>
      <p className={SUB}>Google Cloud charges after credits. The latest two days can change. Rounding can cause small differences in totals.</p>
      {comparison && (
        <div className={SUB}>
          <p className="font-medium tabular-nums text-gray-900 dark:text-gray-50">
            {fmtDay(comparison.recent.from)} to {fmtDay(comparison.recent.to)} · {fmtUsd(comparison.recent.cents)}
            {" "}({signedUsd(comparison.recent.cents - comparison.previous.cents)})
          </p>
          <p>Compared with {fmtDay(comparison.previous.from)} to {fmtDay(comparison.previous.to)} · {fmtUsd(comparison.previous.cents)}</p>
          <p>Excludes today and yesterday (UTC). Increases appear first, followed by savings.</p>
        </div>
      )}
      {charges.shown.length === 0 && <p className={SUB}>{comparison
        ? "No changes of one cent or more by service and SKU."
        : "No charges of one cent or more reported for this period."}</p>}
      <ul className="mt-3 divide-y divide-gray-100 text-sm dark:divide-gray-800">
        {charges.shown.map((r) => (
          <li key={JSON.stringify([r.service, r.sku])} className="flex justify-between gap-3 py-2 text-gray-900 dark:text-gray-50">
            <div className="min-w-0 break-words">
              <p>{r.sku}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{r.service}</p>
            </div>
            {"delta" in r ? (
              <div className="shrink-0 text-right tabular-nums">
                <p className="font-medium">{signedUsd(r.delta)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{fmtUsd(r.before)} to {fmtUsd(r.cents)}</p>
              </div>
            ) : <span className="shrink-0 font-medium tabular-nums">{fmtUsd(r.cents)}</span>}
          </li>
        ))}
      </ul>
      <ShowAllButton hidden={charges.hidden} all={charges.all} onToggle={charges.toggle} noun="more charges" />
    </div>
  );
}

function CostsView({ data, onRefresh, refreshing, updating }: {
  data: CostsPayload;
  onRefresh: () => void;
  refreshing: boolean;
  updating: boolean;
}) {
  const rows = data.days;
  const last7 = rows.slice(-7);
  const last30 = rows.slice(-30);
  const monthTotal = COST_SOURCES.reduce((n, s) => n + (data.monthToDate?.[s] ?? 0), 0);
  const newestFirst = [...rows].reverse();
  const dayRows = useTopN(newestFirst);
  const services = data.vercelServices ?? [];
  const serviceRows = useTopN(services);
  // A source the payload lacks (an older cached copy) reads as not set up, never a crash.
  const status = (s: CostSource) => data.sources?.[s] ?? { state: "off" as const, note: "No data yet. Press Refresh." };
  const chart = rows.map((r) => ({ ...r, label: fmtDay(r.day) }));
  const notes = COST_SOURCES.filter((s) => status(s).state !== "ok" || status(s).note)
    .filter((s, i, all) => s !== "openai" || !all.includes("claude"));

  return (
    <div>
      <TabHeader
        subtitle={<>Daily running costs in US dollars, by UTC day. Updated {fmtUpdated(data.builtAt)}.</>}
        onRefresh={onRefresh}
        refreshing={refreshing}
        updating={updating}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-3 sm:mb-4">
        <Tile label="Last 7 days" cents={sumRows(last7, "total")} sub={`${fmtUsd(Math.round(sumRows(last7, "total") / 7))} a day`} />
        <Tile label="Last 30 days" cents={sumRows(last30, "total")} sub={`${fmtUsd(Math.round(sumRows(last30, "total") / 30))} a day`} />
        <Tile label="This month so far" cents={monthTotal} />
        <Tile label="Yesterday" cents={rows[rows.length - 2]?.total ?? 0} sub="Today is still filling in" />
      </div>

      {notes.length > 0 && (
        <div className={`${CARD} mb-3 sm:mb-4`}>
          <ul className="space-y-1 text-sm">
            {notes.map((s) => (
              <li key={s} className={status(s).state === "error" ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-300"}>
                <span className="font-medium">{s === "claude" ? "Claude and OpenAI API" : COST_SOURCE_LABELS[s]}:</span>{" "}
                {status(s).state === "off" ? "not set up. " : status(s).state === "error" ? "could not load. " : ""}
                {status(s).note}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={`${CARD} mb-3 sm:mb-4`}>
        <h2 className={H2}>Cost a day</h2>
        <p className={SUB}>
          Vercel&apos;s figures lag by a few hours, and its plan charges land on the day they are billed. Firebase is Google Cloud
          usage after credits. Stripe fees are on sales. Fixed bills (Resend, the domain) are not included yet.
        </p>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#ececea" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#898781" }} tickLine={false} axisLine={{ stroke: "#d6d4cd" }} interval="preserveStartEnd" minTickGap={16} />
              <YAxis tick={{ fontSize: 11, fill: "#898781" }} tickLine={false} axisLine={false} width={44} tickFormatter={(c: number) => `$${Math.round(c / 100)}`} />
              <Tooltip formatter={(c, name) => [fmtUsd(Number(c ?? 0)), String(name)]} labelStyle={{ fontSize: 12 }} contentStyle={{ fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {COST_SOURCES.map((s) => (
                <Bar key={s} dataKey={s} name={COST_SOURCE_LABELS[s]} stackId="cost" fill={COLORS[s]} isAnimationActive={false} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`${CARD} mb-3 sm:mb-4`}>
        <h2 className={H2}>By day</h2>
        <TableScroll className="mt-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Day</th>
                <th className={TH}>Total</th>
                {COST_SOURCES.map((s) => <th key={s} className={TH}>{COST_SOURCE_LABELS[s]}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {dayRows.shown.map((r) => (
                <tr key={r.day} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                  <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{fmtDay(r.day)}</td>
                  <td className={`${TD} font-semibold`}>{fmtUsd(r.total)}</td>
                  {COST_SOURCES.map((s) => <td key={s} className={TD}>{fmtUsd(r[s] ?? 0)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
        <ShowAllButton hidden={dayRows.hidden} all={dayRows.all} onToggle={dayRows.toggle} noun="more days" />
      </div>

      <FirebaseBreakdown data={data} />

      {services.length > 0 && (
        <div className={CARD}>
          <h2 className={H2}>Vercel by service, last {rows.length} days</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {serviceRows.shown.map((r) => (
              <li key={r.name} className="flex justify-between gap-3 text-gray-700 dark:text-gray-200">
                <span>{r.name}</span>
                <span className="tabular-nums">{fmtUsd(r.cents)}</span>
              </li>
            ))}
          </ul>
          <ShowAllButton hidden={serviceRows.hidden} all={serviceRows.all} onToggle={serviceRows.toggle} noun="more services" />
        </div>
      )}
    </div>
  );
}

export function CostsTab() {
  const { data, error, loading, refreshing, updating, reload } = useAdminFetch<CostsPayload>("/api/admin/costs");
  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  return <CostsView data={data} onRefresh={() => reload(true)} refreshing={refreshing} updating={updating} />;
}
