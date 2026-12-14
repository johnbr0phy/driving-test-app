"use client";

import { CARD, ROW, STICKY_COL, ShowAllButton, TableScroll, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import { formatPrice, priceFromStripe } from "@/lib/pricing";
import { GIFT_STAGE_LABELS, type GiftAdminPayload, type GiftStage } from "@/lib/giftAdmin";
import { GIFT_SOURCE_LABELS } from "@/lib/giftSource";

// Gift Premium sales (/api/admin/gifts, lib/giftAdmin.ts), on the Conversion
// tab: totals, where paid gifts are now, sales by occasion and every gift,
// newest first. Gift revenue is also in the tab's revenue tiles.

const H2 = "text-base font-semibold text-gray-900 dark:text-gray-50";
const SUB = "mt-1 text-sm text-gray-500 dark:text-gray-400";
const TH = "text-right font-medium pb-2 pl-4 whitespace-nowrap";
const THL = "text-left font-medium pb-2 pl-4 whitespace-nowrap";
const TD = "py-2 pl-4 text-right tabular-nums whitespace-nowrap";
const TDL = "py-2 pl-4 whitespace-nowrap";
const NOTE = "text-[11px] text-gray-500 dark:text-gray-400";

const fmtInt = (n: number) => n.toLocaleString("en-US");
const fmtRate = (sold: number, visits: number) => (visits > 0 ? `${((sold / visits) * 100).toFixed(1)}%` : "");
const fmtUsd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fmtPaid = (amount: number, currency: string) => formatPrice(priceFromStripe(currency, amount));
const fmtDay = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "";
const STAGE_COLOR: Record<GiftStage, string> = {
  scheduled: "text-blue-700 dark:text-blue-300",
  unclaimed: "text-amber-700 dark:text-amber-300",
  claimed: "text-green-700 dark:text-green-300",
  refunded: "text-red-700 dark:text-red-300",
};
const STAGES: GiftStage[] = ["scheduled", "unclaimed", "claimed", "refunded"];

export function GiftsCard() {
  const { data, error, loading } = useAdminFetch<GiftAdminPayload>("/api/admin/gifts");
  const rows = useTopN(data?.recent ?? []);
  if (loading) return <div className={`${CARD} mt-4 text-sm text-gray-500`}>Loading gift sales...</div>;
  if (error || !data || !data.stages || !data.bySource) return null;
  return (
    <div className={`${CARD} mt-4`}>
      <h2 className={H2}>Gift sales</h2>
      <p className={SUB}>
        Premium bought as a gift at /gift. Revenue is net of refunds, in US dollars, and is already in the revenue tiles above. Internal accounts are
        left out{data.internal > 0 ? ` (${data.internal} gifts)` : ""}.
      </p>
      {data.placements?.some(p => p.enrolled > 0) && (
        <>
          <h3 className="mt-5 text-sm font-semibold text-gray-900 dark:text-gray-50">Gift link test</h3>
          <p className={SUB}>Compare net gift revenue per enrolled buyer after seven full days. Includes signed-in gifts bought through any link. Buyers assigned to Settings count even if they never visit that page.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {data.placements.map(p => (
              <div key={p.arm} className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 text-sm text-gray-900 dark:text-gray-50">
                <p>{p.arm === "control" ? "Usual links only" : GIFT_SOURCE_LABELS[p.arm]}</p>
                <p className="mt-1 font-semibold tabular-nums">{p.complete ? fmtUsd(p.revenueCents / p.complete) + " per buyer" : "Waiting for 7 days"}</p>
                <p className={NOTE}>{fmtInt(p.complete)} of {fmtInt(p.enrolled)} buyers observed for 7 days · {fmtInt(p.sold)} gifts · {fmtUsd(p.revenueCents)} net</p>
              </div>
            ))}
          </div>
        </>
      )}
      {data.sold === 0 && data.abandoned === 0 && !data.visitsSince ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">No gift visits or sales yet.</p>
      ) : (
        <>
          <p className="mt-3 text-sm text-gray-900 dark:text-gray-50">
            <span className="font-semibold tabular-nums">{fmtInt(data.sold)}</span> sold for{" "}
            <span className="font-semibold tabular-nums">{fmtUsd(data.revenueCents)}</span>;{" "}
            <span className="tabular-nums">{fmtInt(data.sold30d)}</span> in the last 30 days ({fmtUsd(data.revenue30dCents)}).{" "}
            <span className="text-gray-500 dark:text-gray-400">{fmtInt(data.abandoned)} checkouts opened but not paid.</span>
          </p>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STAGES.map((s) => (
              <div key={s} className="rounded-lg border border-gray-200/80 dark:border-gray-800/80 px-3 py-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">{GIFT_STAGE_LABELS[s]}</p>
                <p className={`text-xl font-semibold tabular-nums ${STAGE_COLOR[s]}`}>{fmtInt(data.stages[s])}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-5 text-sm font-semibold text-gray-900 dark:text-gray-50">Where buyers come from</h3>
          <p className={`mt-1 ${NOTE}`}>
            Visits to /gift, once per browser tab, by the link that brought them
            {data.visitsSince ? ` (counted since ${fmtDay(`${data.visitsSince}T12:00:00`)})` : " (none counted yet)"}. Checkouts and sales are
            gifts started and paid from that visit. Sale rate is sales per visit.
          </p>
          <TableScroll className="mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 dark:text-gray-400">
                  <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Source</th>
                  <th className={TH}>Visits 30d</th>
                  <th className={TH}>Visits</th>
                  <th className={TH}>Checkouts</th>
                  <th className={TH}>Sold</th>
                  <th className={TH}>Sale rate</th>
                  <th className={TH}>Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.bySource.map((r) => (
                  <tr key={r.source} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                    <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{r.label}</td>
                    <td className={TD}>{r.source === "unknown" ? "" : fmtInt(r.visits30d)}</td>
                    <td className={TD}>{r.source === "unknown" ? "" : fmtInt(r.visits)}</td>
                    <td className={TD}>{fmtInt(r.checkouts)}</td>
                    <td className={TD}>{fmtInt(r.sold)}</td>
                    <td className={TD}>{r.source === "unknown" ? "" : fmtRate(r.sold, r.visits)}</td>
                    <td className={TD}>{fmtUsd(r.revenueCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>

          <h3 className="mt-5 text-sm font-semibold text-gray-900 dark:text-gray-50">By occasion</h3>
          <TableScroll className="mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 dark:text-gray-400">
                  <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Occasion</th>
                  <th className={TH}>Sold</th>
                  <th className={TH}>Claimed</th>
                  <th className={TH}>Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.byOccasion.map((o) => (
                  <tr key={o.occasion} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                    <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{o.occasion}</td>
                    <td className={TD}>{fmtInt(o.sold)}</td>
                    <td className={TD}>{fmtInt(o.claimed)}</td>
                    <td className={TD}>{fmtUsd(o.revenueCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>

          <h3 className="mt-5 text-sm font-semibold text-gray-900 dark:text-gray-50">Every gift, newest first</h3>
          <TableScroll className="mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 dark:text-gray-400">
                  <th className={`text-left font-medium pb-2 ${STICKY_COL}`}>Paid</th>
                  <th className={THL}>Occasion</th>
                  <th className={THL}>Status</th>
                  <th className={THL}>Sends</th>
                  <th className={THL}>Claimed</th>
                  <th className={TH}>Paid</th>
                  <th className={TH}>USD net</th>
                  <th className={THL}>Country</th>
                  <th className={THL}>Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {rows.shown.map((g) => (
                  <tr key={g.id} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                    <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{fmtDay(g.paidAt)}</td>
                    <td className={TDL}>{g.occasion}</td>
                    <td className={`${TDL} ${STAGE_COLOR[g.stage]}`}>{GIFT_STAGE_LABELS[g.stage]}</td>
                    <td className={TDL}>{g.sendNow ? "At once" : fmtDay(g.sendAt)}</td>
                    <td className={TDL}>{fmtDay(g.claimedAt)}</td>
                    <td className={TD}>{fmtPaid(g.amount, g.currency)}</td>
                    <td className={TD}>{fmtUsd(g.netUsdCents)}</td>
                    <td className={TDL}>{g.country ?? ""}</td>
                    <td className={TDL}>{g.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <ShowAllButton hidden={rows.hidden} all={rows.all} onToggle={rows.toggle} noun="more gifts" />
        </>
      )}
    </div>
  );
}
