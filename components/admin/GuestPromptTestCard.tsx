"use client";

import { useMemo, useState } from "react";
import { CARD, ROW, STICKY_COL, TableScroll, useAdminFetch } from "@/components/admin/AdminTabParts";
import {
  GUEST_PROMPT_TEST_ID,
  GUEST_PROMPT_VARIANTS,
  GUEST_PROMPT_VARIANT_NAMES,
  GUEST_PROMPT_WINNER,
  twoProportionP,
  type GuestPromptCounts,
  type GuestPromptVariant,
} from "@/lib/guestPromptTest";

// The final counts of the ended sign-up message test (lib/guestPromptTest.ts).
// The measure is sign-ups per showing. "First showing only" is the clean split
// between browsers; "every showing" has more data but the same people saw
// several designs.

type Payload = {
  test: string | null;
  since: string | null;
  variants: Partial<Record<GuestPromptVariant, GuestPromptCounts & { first?: GuestPromptCounts }>>;
};

const H2 = "text-base font-semibold text-gray-900 dark:text-gray-50";
const SUB = "mt-1 text-sm text-gray-600 dark:text-gray-300";
const TH = "text-right font-medium pb-2 px-2 whitespace-nowrap";
const TD = "py-2 px-2 text-right tabular-nums whitespace-nowrap";
const fmtPct = (x: number, n: number) => (n > 0 ? `${((x / n) * 100).toFixed(1)}%` : "n/a");

export function GuestPromptTestCard() {
  const { data, error, loading } = useAdminFetch<Payload>("/api/admin/guest-prompt-test");
  const [scope, setScope] = useState<"first" | "all">("all");

  const rows = useMemo(() => {
    if (!data || data.test !== GUEST_PROMPT_TEST_ID) return [];
    const pick = (v: GuestPromptVariant) => {
      const raw = data.variants[v] ?? {};
      const c = scope === "first" ? raw.first ?? {} : raw;
      return { shown: c.shown ?? 0, taps: (c.google ?? 0) + (c.email ?? 0), signup: c.signup ?? 0, skipped: c.skipped ?? 0 };
    };
    const control = pick("v01");
    return GUEST_PROMPT_VARIANTS.map((v) => {
      const r = pick(v);
      return { v, ...r, p: v === "v01" ? null : twoProportionP(r.signup, r.shown, control.signup, control.shown) };
    }).sort((a, b) => (b.shown ? b.signup / b.shown : -1) - (a.shown ? a.signup / a.shown : -1));
  }, [data, scope]);

  if (loading) return <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the sign-up step test...</div>;
  if (error || !data) return null;

  return (
    <div className={`${CARD} mb-3 sm:mb-4`}>
      <h2 className={H2}>Which sign-up message works best?</h2>
      <p className={SUB}>
        Ended 2026-12-06. Winner: {GUEST_PROMPT_WINNER}, now shown to everyone in every language. Signed-out English readers saw a different design each time, in an
        order shuffled per browser. A sign-up counted for a design when the account was made within an hour of tapping its button.
        {data.since && ` Counted from ${data.since.slice(0, 10)}.`} Six designs were dropped in November, so they have fewer showings.
      </p>
      <div className="mt-3 inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 text-xs">
        {(["all", "first"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setScope(s)}
            className={`px-3 py-1 rounded-md font-medium ${scope === s ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" : "text-gray-600 dark:text-gray-300"}`}
          >
            {s === "all" ? "Every showing" : "First showing only"}
          </button>
        ))}
      </div>
      <DesignTable rows={rows} />
    </div>
  );
}

type Row = { v: GuestPromptVariant; shown: number; taps: number; signup: number; skipped: number; p: number | null };

function DesignTable({ rows }: { rows: Row[] }) {
  return (
    <TableScroll className="mt-3">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-gray-500 dark:text-gray-400">
            <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Design</th>
            <th className={TH}>Shown</th>
            <th className={TH}>Tapped sign-up</th>
            <th className={TH}>Signed up</th>
            <th className={TH}>Sign-ups per 100</th>
            <th className={TH}>Skipped</th>
            <th className={TH}>vs control</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {rows.map((r) => (
            <tr key={r.v} className={`${ROW} text-gray-900 dark:text-gray-50`}>
              <td className={`py-2 pr-2 ${STICKY_COL} max-w-[14rem]`}>
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400 mr-1">{r.v}</span>
                {GUEST_PROMPT_VARIANT_NAMES[r.v]}
                {r.v === GUEST_PROMPT_WINNER && <span className="ml-1 font-semibold text-green-700 dark:text-green-300">Winner</span>}
              </td>
              <td className={TD}>{r.shown}</td>
              <td className={TD}>{r.taps} <span className="text-gray-500 dark:text-gray-400">({fmtPct(r.taps, r.shown)})</span></td>
              <td className={TD}>{r.signup}</td>
              <td className={`${TD} font-semibold`}>{fmtPct(r.signup, r.shown)}</td>
              <td className={TD}>{fmtPct(r.skipped, r.shown)}</td>
              <td className={TD}>{r.p === null ? "control" : r.p < 0.05 ? <span className="font-semibold text-green-700 dark:text-green-300">p {r.p.toFixed(3)}</span> : `p ${r.p.toFixed(2)}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableScroll>
  );
}
