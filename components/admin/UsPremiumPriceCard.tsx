import { CARD, ROW, STICKY_COL, TableScroll } from "@/components/admin/AdminTabParts";
import type { UsPremiumPriceReport } from "@/lib/server/usPremiumPriceReport";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (cents: number) => usd.format(cents / 100);
const count = (n: number) => n.toLocaleString("en-US");
const when = (iso: string) => new Date(iso).toLocaleString("en-US", {
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});

// Below this many buyers in each arm, the gap between prices is mostly noise.
const MIN_BUYERS = 100;

const per1000 = (cents: number, browsers: number) => browsers ? money(Math.round(cents * 1000 / browsers)) : "Pending";
const shownShare = (shown: number, assigned: number) =>
  assigned ? `${count(shown)} (${(shown * 100 / assigned).toFixed(1)}%)` : count(shown);

function comparison({ control, higher, firstExposureAt, running }: UsPremiumPriceReport) {
  if (!firstExposureAt) return running ? "Waiting for the first eligible browser to see a price." : "No offers recorded.";
  const a = control.netCentsPer1000Exposed;
  const b = higher.netCentsPer1000Exposed;
  if (a === null || b === null || Math.min(control.payingBrowsers, higher.payingBrowsers) < MIN_BUYERS) {
    return `Too early to call. Each price needs ${MIN_BUYERS} buyers in completed windows. ${money(control.priceCents)} has ${count(control.payingBrowsers)} and ${money(higher.priceCents)} has ${count(higher.payingBrowsers)}.`;
  }
  if (a === b) return "Both prices have the same net revenue per 1,000 browsers so far.";
  const difference = a ? ` (${(Math.abs(b - a) * 100 / a).toFixed(1)}%)` : "";
  return `So far, ${money(higher.priceCents)} earned ${money(Math.abs(b - a))}${difference} ${b > a ? "more" : "less"} per 1,000 browsers than ${money(control.priceCents)}.`;
}

export function UsPremiumPriceCard({ report }: { report: UsPremiumPriceReport }) {
  const groups = [report.control, report.higher];
  type Arm = UsPremiumPriceReport["control"];
  function row(label: string, value: (arm: Arm) => string, primary = false) {
    return (
      <tr className={primary ? "bg-blue-50 dark:bg-blue-950 font-semibold" : ROW}>
        <th scope="row" className={`${STICKY_COL} text-left px-2 py-2 ${primary ? "font-semibold" : "font-normal"}`}>{label}</th>
        {groups.map(arm => (
          <td key={arm.priceCents} className="px-2 py-2 text-right tabular-nums whitespace-nowrap">{value(arm)}</td>
        ))}
      </tr>
    );
  }
  return (
    <section className={`${CARD} mb-3 sm:mb-4 text-gray-900 dark:text-gray-50`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold">US Premium price</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">Updated {when(report.asOf)}</span>
      </div>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        {report.running ? "Eligible US web browsers get one of two prices, split 50/50." : "Enrollment has stopped."}
        {report.firstExposureAt && ` First offer shown ${when(report.firstExposureAt)}.`}
      </p>
      <TableScroll className="mt-3 -mx-2">
        <table className="w-full text-sm" aria-label="US Premium price results">
          <thead>
            <tr className={ROW}>
              <th scope="col" className={`${STICKY_COL} text-left px-2 py-2 font-medium`}>Offer</th>
              {groups.map((arm, i) => (
                <th key={arm.priceCents} scope="col" className="text-right px-2 py-2 tabular-nums">
                  {money(arm.priceCents)}
                  <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">{i ? "Higher" : "Control"}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {row("Browsers shown price", a => count(a.exposedBrowsers))}
            {row("Purchases so far", a => count(a.settledPurchases + a.pendingPurchases))}
            {row("Refunds so far", a => money(a.refundsCents + a.pendingRefundsCents))}
            {row("Net revenue so far", a => money(a.netCents + a.pendingNetCents))}
            {row("Net per 1,000 browsers so far (preliminary)", a => per1000(a.netCents + a.pendingNetCents, a.exposedBrowsers))}
          </tbody>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            <tr><th scope="rowgroup" colSpan={3} className="text-left px-2 pt-4 pb-2 font-semibold">Completed 7-day windows</th></tr>
            {row("Net per 1,000 browsers", a => a.netCentsPer1000Exposed === null ? "Pending" : money(a.netCentsPer1000Exposed), true)}
            {row("Browsers", a => count(a.matureBrowsers))}
            {row("Buyers", a => count(a.payingBrowsers))}
            {row("Conversion", a => a.conversion === null ? "Pending" : (a.conversion * 100).toFixed(2) + "%")}
            {row("Refunds", a => money(a.refundsCents))}
            {row("Net revenue", a => money(a.netCents))}
          </tbody>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            <tr><th scope="rowgroup" colSpan={3} className="text-left px-2 pt-4 pb-2 font-semibold">Split check: US guests who answered a question</th></tr>
            {row("Assigned to price", a => count(a.assignedGuests))}
            {row("Of those, shown price", a => shownShare(a.assignedGuestsShown, a.assignedGuests))}
          </tbody>
        </table>
      </TableScroll>
      <p className="mt-3 text-sm font-medium">{comparison(report)}</p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Purchases include refunded orders placed within seven days of the first offer. Net revenue is after refunds and before processing fees.
        Buyers and conversion count each browser that purchased once, refunded or not. Refunds can still change net revenue.
        Preliminary figures include browsers still inside their seven days, so they can still rise.
        If the shown share is similar for both prices, an uneven split is most likely chance, not lost offers.
      </p>
      {(report.unmatchedPurchases > 0 || report.priceMismatches > 0) && (
        <p className="mt-2 text-sm text-amber-800 dark:text-amber-300">
          Check tracking before comparing prices. Excluded payments include {count(report.unmatchedPurchases)} without a matching offer and {count(report.priceMismatches)} with a different price.
        </p>
      )}
    </section>
  );
}
