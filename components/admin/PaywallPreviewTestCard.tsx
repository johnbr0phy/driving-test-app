import { CARD, ROW, STICKY_COL, TableScroll } from "@/components/admin/AdminTabParts";
import type { PaywallPreviewReport } from "@/lib/server/paywallPreviewReport";

const cell = "whitespace-nowrap px-2 py-2 text-right tabular-nums";
const header = "whitespace-nowrap px-2 py-2 text-right font-medium";
const percent = (buyers: number, browsers: number) => browsers ? (100 * buyers / browsers).toFixed(2) + "%" : "Pending";

function comparison(report: PaywallPreviewReport) {
  const [classic, preview] = report.variants;
  if (!report.since) return "Waiting for the first eligible browser.";
  if (!classic.mature || !preview.mature) return "Waiting for complete seven-day windows in both groups.";
  if (!classic.buyers && !preview.buyers) return "No confirmed buyers in the completed windows yet.";
  const difference = 100 * (preview.buyers / preview.mature - classic.buyers / classic.mature);
  const delta = (difference > 0 ? "+" : "") + difference.toFixed(2);
  return `Observed difference, Preview minus Classic: ${delta} percentage points. Small cohorts can move sharply with one purchase.`;
}

export function PaywallPreviewTestCard({ report }: { report: PaywallPreviewReport }) {
  return (
    <section className={`${CARD} mb-3 sm:mb-4 text-gray-900 dark:text-gray-50`}>
      <h2 className="text-base font-semibold">Classic vs Preview paywall</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Eligible English-language mobile web browsers split 50/50 at their first paid lock.
        Each browser keeps its assignment across exams.
      </p>
      <TableScroll className="mt-3 -mx-2">
        <table className="w-full text-sm">
          <thead className="text-xs text-gray-500 dark:text-gray-400">
            <tr className={ROW}>
              <th scope="col" className={`px-2 py-2 text-left font-medium ${STICKY_COL}`}>Paywall</th>
              <th scope="col" className={header}>Exposed browsers</th>
              <th scope="col" className={header}>Started checkout</th>
              <th scope="col" className={header}>Chose free practice</th>
              <th scope="col" className={header}>7-day windows complete</th>
              <th scope="col" className={header}>7-day buyers</th>
              <th scope="col" className={header}>7-day buyer rate</th>
              <th scope="col" className={header}>Fully refunded buyers*</th>
            </tr>
          </thead>
          <tbody>
            {report.variants.map(r => (
              <tr key={r.arm} className={`${ROW} border-t border-gray-100 dark:border-gray-800`}>
                <th scope="row" className={`whitespace-nowrap px-2 py-2 text-left font-medium ${STICKY_COL}`}>
                  {r.arm === "classic" ? "Classic (control)" : "Preview"}
                </th>
                <td className={cell}>{r.exposed.toLocaleString()}</td>
                <td className={cell}>{r.checkouts.toLocaleString()}</td>
                <td className={cell}>{r.continued.toLocaleString()}</td>
                <td className={cell}>{r.mature.toLocaleString()}</td>
                <td className={cell}>{r.buyers.toLocaleString()}</td>
                <td className={`${cell} font-semibold`}>{percent(r.buyers, r.mature)}</td>
                <td className={cell}>{r.refunded.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
      <p className="mt-3 text-sm font-medium">{comparison(report)}</p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Checkout starts and free-practice clicks count unique browsers within seven days, including windows still open.
        The buyer rate uses only browsers observed for a full seven days and counts each at most once.
        *Fully refunded purchases are excluded from the rate. A buyer with a separate retained purchase still counts.
      </p>
    </section>
  );
}
