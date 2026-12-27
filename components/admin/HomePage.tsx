"use client";

import { fmtUsd as fmtDollars } from "@/lib/costs";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { CARD, ShowAllButton, TabHeader, fmtUpdated, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import { BriefCard } from "@/components/admin/OpportunitiesView";
import { homeMovers, moverLine, type Mover } from "@/lib/homeMovers";
import { costWindows, missingLabel, type MoneyResponse } from "@/lib/money";
import { adminHref } from "@/lib/adminTabs";
import type { OpportunitiesPayload } from "@/lib/server/opportunities";
import type { DailyBrief } from "@/lib/server/dailyBrief";

// The /admin Home page: a snapshot, with nothing to act on (John's review
// dashboard, linked from the menu, is where things to do live). Top to
// bottom: the scoreboard for the last 7 or 30 days against the period before,
// what is moving this week (lib/homeMovers.ts), and the daily brief. Revenue, purchases and new accounts are the Today
// numbers (lib/server/opportunities.ts); costs come from the Money page's
// payload (lib/money.ts), so profit here matches the Money page.

type OppResponse = OpportunitiesPayload & { brief?: DailyBrief | null; briefPaused?: boolean };

// Same validated colors as the other tabs.
const UP = "#006300";
const DOWN = "#d03b3b";

const fmtInt = (n: number) => n.toLocaleString("en-US");

/** Up or down against the period before, as a percent, or "no earlier data". */
function Delta({ now, prev, format = fmtInt, lowerIsBetter = false }: { now: number; prev: number | null; format?: (n: number) => string; lowerIsBetter?: boolean }) {
  if (prev === null) return <span className="text-gray-400">no earlier data</span>;
  if (prev === 0) return <span className="text-gray-500 dark:text-gray-400">vs {format(0)}</span>;
  const change = now / prev - 1;
  const good = lowerIsBetter ? change <= 0 : change >= 0;
  return (
    <span style={{ color: good ? UP : DOWN }} className="tabular-nums">
      {change >= 0 ? "▲" : "▼"} {Math.abs(Math.round(change * 100))}% <span className="text-gray-500 dark:text-gray-400">vs {format(prev)}</span>
    </span>
  );
}

/** Profit can cross zero, so it moves by dollars, not percent. */
function DeltaDollars({ now, prev }: { now: number; prev: number | null }) {
  if (prev === null) return <span className="text-gray-400">no earlier data</span>;
  const diff = now - prev;
  return (
    <span style={{ color: diff >= 0 ? UP : DOWN }} className="tabular-nums">
      {diff >= 0 ? "▲" : "▼"} {fmtDollars(Math.abs(diff))} <span className="text-gray-500 dark:text-gray-400">vs {fmtDollars(prev)}</span>
    </span>
  );
}

function Tile({ label, value, sub, note, info }: { label: string; value: string; sub: React.ReactNode; note?: string | null; info?: string | null }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800/80 shadow-sm p-3 sm:p-4">
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-gray-50 tabular-nums mt-1">{value}</p>
      <p className="text-[11px] mt-1">{sub}</p>
      {note && <p className="text-[11px] mt-1 text-amber-700 dark:text-amber-400">{note}</p>}
      {info && <p className="text-[11px] mt-1 text-gray-500 dark:text-gray-400">{info}</p>}
    </div>
  );
}

function Scoreboard({ opp, money, moneyError }: { opp: OppResponse | null; money: MoneyResponse | null; moneyError: string | null }) {
  const [span, setSpan] = useState<7 | 30>(7);
  const costs = useMemo(() => (money ? costWindows(money, money.fixedCosts ?? []) : null), [money]);
  if (!opp) return <div className={`${CARD} mb-4 sm:mb-6 text-sm text-gray-500`}>Loading the scoreboard...</div>;
  const s = opp.scoreboard;
  const pick = <T,>(w: { cur7: T; prev7: T | null; cur30: T; prev30: T | null }) => (span === 7 ? { cur: w.cur7, prev: w.prev7 } : { cur: w.cur30, prev: w.prev30 });
  const revenue = pick(s.revenue);
  const purchases = pick(s.purchases);
  const signups = pick(s.signups);
  const visits = pick(s.visits ?? { cur7: 0, prev7: null, cur30: 0, prev30: null });
  const answers = pick(s.answers ?? { cur7: 0, prev7: null, cur30: 0, prev30: null });
  const per1k = (rev: number | null, v: number | null) => (rev === null || !v ? null : Math.round((rev / v) * 1000));
  const perK = { cur: per1k(revenue.cur, visits.cur), prev: per1k(revenue.prev, visits.prev) };
  const c = costs ? (span === 7 ? { cur: costs.cur7, prev: costs.prev7 } : { cur: costs.cur30, prev: costs.prev30 }) : null;
  const hasFixed = (money?.fixedCosts ?? []).length > 0;
  const costCur = c ? c.cur.variable + c.cur.fixed : null;
  const costPrev = c ? c.prev.variable + c.prev.fixed : null;
  const profitCur = costCur === null ? null : revenue.cur - costCur;
  const profitPrev = costPrev === null || revenue.prev === null ? null : revenue.prev - costPrev;
  // Never a silent zero: name any source with days missing, now or in the period before.
  const missingNow = c?.cur.missing ?? [];
  const missingPrev = (c?.prev.missing ?? []).filter((x) => !missingNow.includes(x));
  const costNote = !money
    ? moneyError ? `Costs could not load: ${moneyError}` : null
    : [
        missingNow.length ? `Missing ${missingLabel(missingNow)} for some days.` : "",
        missingPrev.length ? `Earlier period missing ${missingLabel(missingPrev)}.` : "",
      ].filter(Boolean).join(" ") || null;
  // Claude and OpenAI API use is paid by the plans' credits: shown for information, never a cost.
  const coveredNote = c && c.cur.covered > 0 ? `Plus ${fmtDollars(c.cur.covered)} of AI API use, covered by plan credits.` : null;

  return (
    <section className="mb-4 sm:mb-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50">Last {span} days</h2>
        <div className="flex gap-1" role="group" aria-label="Period">
          {([7, 30] as const).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={span === n}
              onClick={() => setSpan(n)}
              className={`text-xs font-medium rounded-full px-3 py-1 border ${span === n ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800"}`}
            >
              {n} days
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {s.missingPayments > 0 && <p>Revenue and profit exclude {s.missingPayments} payments with missing USD details across all dates.</p>}
        <Tile label="Revenue" value={fmtDollars(revenue.cur)} sub={<Delta now={revenue.cur} prev={revenue.prev} format={fmtDollars} />} />
        <Tile label="Purchases" value={fmtInt(purchases.cur)} sub={<Delta now={purchases.cur} prev={purchases.prev} />} />
        <Tile
          label={hasFixed ? "Costs" : "Variable costs"}
          value={costCur === null ? "..." : fmtDollars(costCur)}
          sub={costCur === null ? <span className="text-gray-400">{moneyError ? "not available" : "loading"}</span> : <Delta now={costCur} prev={costPrev} format={fmtDollars} lowerIsBetter />}
          note={costNote}
          info={coveredNote}
        />
        <Tile
          label={hasFixed ? "Profit" : "Profit before fixed bills"}
          value={profitCur === null ? "..." : fmtDollars(profitCur)}
          sub={profitCur === null ? <span className="text-gray-400">{moneyError ? "not available" : "loading"}</span> : <DeltaDollars now={profitCur} prev={profitPrev} />}
          note={missingNow.length > 0 ? "Costs incomplete, so profit is too high." : null}
        />
        <Tile label="New accounts" value={fmtInt(signups.cur)} sub={<Delta now={signups.cur} prev={signups.prev} />} />
        <Tile label="Visitors" value={fmtInt(visits.cur)} sub={<Delta now={visits.cur} prev={visits.prev} />} />
        <Tile label="Answers" value={fmtInt(answers.cur)} sub={<Delta now={answers.cur} prev={answers.prev} />} />
        <Tile
          label="Revenue per 1,000 visitors"
          value={perK.cur === null ? "..." : fmtDollars(perK.cur)}
          sub={perK.cur === null ? <span className="text-gray-400">no visitors yet</span> : <Delta now={perK.cur} prev={perK.prev} format={fmtDollars} />}
        />
      </div>
      <p className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">
        US dollars, after refunds. Costs are Vercel, Firebase and Stripe fees
        {hasFixed ? " plus the fixed bills" : "; add fixed bills on the Money page"}. Claude and OpenAI API use is covered by the
        credits that come with the plans, so it is not a cost.{" "}
        <Link href={adminHref("money")} scroll={false} className="underline underline-offset-2">Profit by week and month</Link>
      </p>
    </section>
  );
}

function MoverList({ title, rows, up }: { title: string; rows: Mover[]; up: boolean }) {
  const top = useTopN(rows, 5);
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <div className="min-w-0">
      <h3 className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 mb-2">
        <Icon className="h-3.5 w-3.5" style={{ color: up ? UP : DOWN }} aria-hidden />
        {title}
      </h3>
      {rows.length === 0 ? (
        <p className="text-xs text-gray-500 dark:text-gray-400">Nothing big this week.</p>
      ) : (
        <ul className="space-y-1.5">
          {top.shown.map((m) => (
            <li key={m.id} className="text-sm leading-snug text-gray-900 dark:text-gray-50">{moverLine(m)}</li>
          ))}
        </ul>
      )}
      <ShowAllButton hidden={top.hidden} all={top.all} onToggle={top.toggle} noun="more" />
    </div>
  );
}

function MovingCard({ opp }: { opp: OppResponse | null }) {
  const movers = useMemo(() => (opp ? homeMovers(opp) : null), [opp]);
  if (!movers) return null;
  return (
    <section className={`text-gray-900 dark:text-gray-50 ${CARD} mb-4 sm:mb-6`}>
      <h2 className="text-sm font-semibold">What&apos;s moving</h2>
      <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-3">
        This week against last week: exams and countries by practice answers, visitor sources by first visits.{" "}
        <Link href={adminHref("growth", "overview")} scroll={false} className="underline underline-offset-2">All the detail</Link>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <MoverList title="Rising" rows={movers.rising} up />
        <MoverList title="Falling" rows={movers.falling} up={false} />
      </div>
    </section>
  );
}

export function HomePage() {
  const { user } = useAuth();
  const opp = useAdminFetch<OppResponse>("/api/admin/opportunities");
  const money = useAdminFetch<MoneyResponse>("/api/admin/money");
  const [writingBrief, setWritingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);

  const writeBrief = async () => {
    setWritingBrief(true);
    setBriefError(null);
    try {
      const token = await user?.getIdToken();
      if (!token) throw new Error("Not authenticated");
      const res = await fetch("/api/admin/daily-brief", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `API error ${res.status}`);
      opp.setData((d) => (d ? { ...d, brief: body } : d));
    } catch (err) {
      setBriefError(err instanceof Error ? err.message : "Could not write the update");
    } finally {
      setWritingBrief(false);
    }
  };

  return (
    <div>
      <TabHeader
        subtitle={`How Tigertest is doing, and what is moving.${opp.data ? ` Numbers from ${fmtUpdated(opp.data.generatedAt)}.` : ""}`}
        onRefresh={() => {
          void opp.reload(true);
          void money.reload(true);
        }}
        refreshing={opp.refreshing || money.refreshing}
        updating={opp.updating || money.updating}
      />
      <Scoreboard opp={opp.data} money={money.data} moneyError={money.error} />
      <MovingCard opp={opp.data} />
      {opp.error && !opp.data ? (
        <div className={`${CARD} text-sm text-red-600 dark:text-red-400`}>{opp.error}</div>
      ) : opp.data ? (
        <BriefCard brief={opp.data.brief ?? null} paused={!!opp.data.briefPaused} onWrite={writeBrief} writing={writingBrief} error={briefError} />
      ) : (
        <div className={`${CARD} text-sm text-gray-500`}>Loading the daily brief...</div>
      )}
    </div>
  );
}
