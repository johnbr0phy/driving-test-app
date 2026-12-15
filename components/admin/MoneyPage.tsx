"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { AlertTriangle, Pencil, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  CARD, ROW, STICKY_COL, ShowAllButton, TabError, TabHeader, TabLoading, TableScroll, fmtUpdated, useAdminFetch, useTopN,
} from "@/components/admin/AdminTabParts";
import { API_DAILY_SINCE, COST_SOURCES, COST_SOURCE_LABELS } from "@/lib/costs";
import { estimatedTaxReserve, parseTaxReserveRate, isCovered, missingLabel, monthPeriods, profitRow, weekPeriods, type FixedCost, type MoneyResponse, type ProfitRow } from "@/lib/money";

// The top of the /admin Money page: profit by week (12) and by month (6), and
// the fixed monthly bills John enters by hand. The Conversion and Costs
// sections sit under it (app/admin/page.tsx). Payload from /api/admin/money
// (lib/server/moneyAdmin.ts); the math is lib/money.ts, run here so an edited
// bill shows at once without rebuilding the costs.

const fmtDollars = (cents: number) => `${cents < 0 ? "-" : ""}$${Math.round(Math.abs(cents) / 100).toLocaleString("en-US")}`;
const fmtUsd = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

// Keep only a planning percentage in this browser; no tax records or API writes.
const TAX_RATE_KEY = "tigertest.admin.tax-reserve-rate";
function readTaxRate() {
  try { return window.localStorage.getItem(TAX_RATE_KEY) ?? ""; } catch { return ""; }
}
function subscribeToTaxRate(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}
const blankTaxRate = () => "";

function Th({ children, right, sticky, title }: { children: React.ReactNode; right?: boolean; sticky?: boolean; title?: string }) {
  return (
    <th title={title} className={`font-medium pb-2 px-2 whitespace-nowrap ${right ? "text-right" : "text-left"} ${sticky ? STICKY_COL : ""}`}>
      {children}
    </th>
  );
}

function ProfitTable({ rows, hasFixed, rateBps }: { rows: ProfitRow[]; hasFixed: boolean; rateBps: number | null }) {
  const top = useTopN(rows);
  return (
    <>
      <TableScroll className="-mx-2">
        <table className="w-full text-sm">
          <thead className="text-xs text-gray-500 dark:text-gray-400">
            <tr className={ROW}>
              <Th sticky>Period</Th>
              <Th right>Revenue</Th>
              {COST_SOURCES.map((s) => (
                <Th key={s} right title={isCovered(s) ? "Covered by the API credits that come with the plans: shown for information, not counted in profit" : undefined}>
                  {COST_SOURCE_LABELS[s]}
                  {isCovered(s) && <span className="block text-[10px] font-normal">covered</span>}
                </Th>
              ))}
              <Th right title="Fixed monthly bills, spread evenly over each month's days">Fixed bills</Th>
              <Th right title={hasFixed ? "Revenue minus every cost" : "Revenue minus variable costs; no fixed bills entered"}>
                {hasFixed ? "Profit" : "Profit before fixed"}
              </Th>
              {rateBps !== null && <Th right title="Planning estimate, not tax owed">Tax reserve (est.)</Th>}
              {rateBps !== null && <Th right title="Tracked profit less the estimated reserve">After reserve</Th>}
            </tr>
          </thead>
          <tbody>
            {top.shown.map((r) => {
              const reserve = estimatedTaxReserve(r, rateBps);
              return (
                <tr key={r.key} className={`${ROW} border-t border-gray-100 dark:border-gray-800`}>
                  <td className={`py-2 px-2 ${STICKY_COL}`}>
                    <p className="font-medium text-gray-900 dark:text-gray-50 whitespace-nowrap">{r.label}</p>
                    {(r.inProgress || r.missing.length > 0) && (
                      <p className="text-[11px] whitespace-nowrap">
                        {r.inProgress && <span className="text-gray-500 dark:text-gray-400">so far</span>}
                        {r.inProgress && r.missing.length > 0 && <span className="text-gray-400"> · </span>}
                        {r.missing.length > 0 && (
                          <span className="text-amber-700 dark:text-amber-400" title={`No ${missingLabel(r.missing)} figures for some of these days`}>
                            incomplete: {missingLabel(r.missing)}
                          </span>
                        )}
                      </p>
                    )}
                  </td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtDollars(r.revenue)}</td>
                  {COST_SOURCES.map((s) =>
                    isCovered(s) ? (
                      <td key={s} className="py-2 px-2 text-right tabular-nums text-gray-400 dark:text-gray-500" title="Covered by plan credits, not counted in profit">
                        {fmtDollars(r.costs[s])}
                      </td>
                    ) : (
                      <td key={s} className={`py-2 px-2 text-right tabular-nums ${r.missing.includes(s) ? "text-amber-700 dark:text-amber-400" : "text-gray-600 dark:text-gray-300"}`}>
                        {r.missing.includes(s) && r.costs[s] === 0 ? "?" : fmtDollars(r.costs[s])}
                      </td>
                    ),
                  )}
                  <td className="py-2 px-2 text-right tabular-nums text-gray-600 dark:text-gray-300">{hasFixed ? fmtDollars(r.fixed) : <span className="text-gray-400">·</span>}</td>
                  <td className={`py-2 px-2 text-right tabular-nums font-semibold ${r.profit < 0 ? "text-red-600 dark:text-red-400" : "text-gray-900 dark:text-gray-50"}`}>
                    {fmtDollars(r.profit)}
                  </td>
                  {rateBps !== null && (
                    <>
                      <td className="py-2 px-2 text-right tabular-nums">{reserve === null ? "Incomplete" : fmtUsd(reserve)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{reserve === null ? "Incomplete" : fmtUsd(r.profit - reserve)}</td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableScroll>
      <ShowAllButton hidden={top.hidden} all={top.all} onToggle={top.toggle} noun="older" />
    </>
  );
}

type Draft = { id?: string; name: string; monthlyUsd: string };

function FixedCostsCard({ costs, updatedAt, onSaved }: { costs: FixedCost[]; updatedAt: string | null; onSaved: (c: FixedCost[], at: string) => void }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [draft, setDraft] = useState<Draft>({ name: "", monthlyUsd: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sorted = useMemo(() => [...costs].sort((a, b) => b.monthlyCents - a.monthlyCents), [costs]);
  const top = useTopN(sorted);
  const total = costs.reduce((n, c) => n + c.monthlyCents, 0);

  const save = async (next: Draft[]) => {
    setSaving(true);
    setError(null);
    try {
      const token = await user?.getIdToken();
      if (!token) throw new Error("Not authenticated");
      const res = await fetch("/api/admin/fixed-costs", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ costs: next }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `API error ${res.status}`);
      onSaved(body.costs, body.updatedAt);
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  };
  const asDrafts = (list: FixedCost[]): Draft[] => list.map((c) => ({ id: c.id, name: c.name, monthlyUsd: (c.monthlyCents / 100).toFixed(2) }));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const list = asDrafts(costs);
    if (editing === "new") list.push(draft);
    else if (typeof editing === "number") list[costs.findIndex((c) => c.id === sorted[editing].id)] = draft;
    void save(list);
  };
  const remove = (id: string) => void save(asDrafts(costs.filter((c) => c.id !== id)));

  const form = (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2 py-2">
      <input
        aria-label="Bill name"
        placeholder="Name, e.g. Resend"
        value={draft.name}
        maxLength={60}
        onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
        className="flex-1 min-w-[9rem] text-sm rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 px-2 py-1.5"
      />
      <span className="inline-flex items-center gap-1 text-sm">
        $
        <input
          aria-label="Dollars a month"
          placeholder="20.00"
          inputMode="decimal"
          value={draft.monthlyUsd}
          onChange={(e) => setDraft((d) => ({ ...d, monthlyUsd: e.target.value }))}
          className="w-24 text-sm rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 px-2 py-1.5 tabular-nums"
        />
        <span className="text-xs text-gray-500">a month</span>
      </span>
      <button type="submit" disabled={saving} className="text-xs font-medium rounded-md px-3 py-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 disabled:opacity-50">
        {saving ? "Saving..." : "Save"}
      </button>
      <button type="button" onClick={() => { setEditing(null); setError(null); }} className="text-xs text-gray-500 underline underline-offset-2">
        Cancel
      </button>
    </form>
  );

  return (
    <section className={`text-gray-900 dark:text-gray-50 ${CARD} mb-4 sm:mb-6`}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold">Fixed monthly bills</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {costs.length > 0 ? `${fmtUsd(total)} a month` : "None entered yet"}
          {updatedAt ? ` · saved ${new Date(updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}
        </p>
      </div>
      {costs.length > 0 && (
        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
          {top.shown.map((c, i) =>
            editing === i ? (
              <li key={c.id}>{form}</li>
            ) : (
              <li key={c.id} className="flex items-center gap-3 py-2">
                <span className="flex-1 min-w-0 truncate text-sm">{c.name}</span>
                <span className="text-sm tabular-nums">{fmtUsd(c.monthlyCents)}</span>
                <button type="button" aria-label={`Edit ${c.name}`} disabled={saving} onClick={() => { setEditing(i); setDraft({ id: c.id, name: c.name, monthlyUsd: (c.monthlyCents / 100).toFixed(2) }); }} className="text-gray-400 hover:text-gray-900 dark:hover:text-gray-50 p-1">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label={`Remove ${c.name}`} disabled={saving} onClick={() => remove(c.id)} className="text-gray-400 hover:text-red-600 p-1">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ),
          )}
        </ul>
      )}
      <ShowAllButton hidden={top.hidden} all={top.all} onToggle={top.toggle} noun="more bills" />
      {editing === "new" ? form : (
        <button
          type="button"
          onClick={() => { setEditing("new"); setDraft({ name: "", monthlyUsd: "" }); setError(null); }}
          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50"
        >
          <Plus className="h-3.5 w-3.5" /> Add a bill
        </button>
      )}
      {error && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
      <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">
        Bills that cost the same every month and are not in the costs above (Resend, the domain, subscriptions). Each is spread evenly
        over the days of every month shown, including months before you added it.
      </p>
    </section>
  );
}

export function MoneyPage() {
  const { data, setData, error, loading, refreshing, updating, reload } = useAdminFetch<MoneyResponse>("/api/admin/money");
  const storedRate = useSyncExternalStore(subscribeToTaxRate, readTaxRate, blankTaxRate);
  const [editedRate, setEditedRate] = useState<string | null>(null);
  const taxRate = editedRate ?? storedRate;
  const rateBps = parseTaxReserveRate(taxRate);
  const [by, setBy] = useState<"week" | "month">("week");
  const fixed = useMemo(() => data?.fixedCosts ?? [], [data]);
  const rows = useMemo(() => {
    if (!data) return [];
    const periods = by === "week" ? weekPeriods(data.today, 12) : monthPeriods(data.today, 6);
    return periods.map((p) => profitRow(p, data, fixed));
  }, [data, by, fixed]);

  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  const hasFixed = fixed.length > 0;
  const problems = COST_SOURCES.filter((s) => data.sources[s]?.state !== "ok");

  return (
    <div>
      <TabHeader
        subtitle={`Revenue, costs and profit, in US dollars. Costs updated ${fmtUpdated(data.builtAt)}.`}
        onRefresh={() => void reload(true)}
        refreshing={refreshing}
        updating={updating}
      />
      <section className={`text-gray-900 dark:text-gray-50 ${CARD} mb-4 sm:mb-6`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{hasFixed ? "Profit" : "Profit before fixed bills"} by {by}</h2>
          <div className="flex gap-1" role="group" aria-label="Group by">
            {(["week", "month"] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={by === k}
                onClick={() => setBy(k)}
                className={`text-xs font-medium rounded-full px-3 py-1 border ${by === k ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800"}`}
              >
                {k === "week" ? "Weeks" : "Months"}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-3 rounded-lg border border-gray-200 p-3 dark:border-gray-800">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-sm font-medium" htmlFor="tax-reserve-rate">Tax reserve rate (%)</label>
            <input
              id="tax-reserve-rate"
              type="text"
              inputMode="decimal"
              maxLength={6}
              placeholder="Not set"
              value={taxRate}
              aria-describedby="tax-reserve-note"
              aria-invalid={taxRate.trim() !== "" && rateBps === null}
              onChange={(event) => {
                const value = event.target.value;
                setEditedRate(value);
                try {
                  if (!value.trim()) window.localStorage.removeItem(TAX_RATE_KEY);
                  else if (parseTaxReserveRate(value) !== null) window.localStorage.setItem(TAX_RATE_KEY, value);
                } catch { /* The input still works if storage is unavailable. */ }
              }}
              className="w-24 rounded border border-gray-300 bg-transparent px-2 py-1 text-sm dark:border-gray-700"
            />
          </div>
          <p id="tax-reserve-note" className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Use a rate agreed with your tax preparer. This is a cash reserve from tracked profit, not tax owed or paid.
            It skips periods with missing cost data and does not include expenses outside this dashboard.
            The rate is saved only in this browser.
          </p>
          {taxRate.trim() !== "" && rateBps === null && <p className="mt-1 text-xs text-red-600 dark:text-red-400">Enter 0 to 100 with up to two decimal places.</p>}
        </div>
        <ProfitTable rows={rows} hasFixed={hasFixed} rateBps={rateBps} />
        {problems.length > 0 && (
          <ul className="mt-3 space-y-1">
            {problems.map((s) => (
              <li key={s} className="flex gap-2 text-xs text-amber-700 dark:text-amber-400">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden />
                <span>
                  {COST_SOURCE_LABELS[s]} {data.sources[s].state === "off" ? "is not set up" : "could not be read"}
                  {data.sources[s].note ? `: ${data.sources[s].note}` : "."}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">
          Weeks run Monday to Sunday, UTC. Revenue is net of refunds; internal accounts never count. Incomplete means a source has no
          figures for some days (before its data starts, or a failed read), so its total is too low and profit too high; a question
          mark is a source with no figures at all for the period. Claude API and OpenAI API use is covered by the credits that come with
          the plans, so it is shown in gray for information and is not counted in profit. It is recorded by day since {API_DAILY_SINCE}, so
          weeks before then show only part of it; whole months use the Claude ledger&apos;s month total.
        </p>
      </section>
      <FixedCostsCard
        costs={fixed}
        updatedAt={data.fixedCostsUpdatedAt}
        onSaved={(costs, at) => setData((d) => (d ? { ...d, fixedCosts: costs, fixedCostsUpdatedAt: at } : d))}
      />
    </div>
  );
}
