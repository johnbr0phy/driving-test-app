import { CARD, ROW, STICKY_COL, TableScroll } from "@/components/admin/AdminTabParts";
import { Variations, VariationFrame } from "@/components/admin/Variations";
import { APPLE_PAY_PAYWALL_TEST_ID } from "@/lib/paywallPreviewTestIds";
import type { PaywallExperimentReport } from "@/lib/server/paywallExperimentReport";

const cell = "whitespace-nowrap px-2 py-2 text-right tabular-nums";
const header = "whitespace-nowrap px-2 py-2 text-right font-medium";
const percent = (buyers: number, browsers: number) => browsers ? (100 * buyers / browsers).toFixed(2) + "%" : "Pending";

function comparison(report: PaywallExperimentReport, challenger: string) {
  const [classic, treatment] = report.variants;
  if (!report.since) return "Waiting for the first eligible browser.";
  if (!classic.mature || !treatment.mature) return "Waiting for complete seven-day windows in both groups.";
  if (!classic.buyers && !treatment.buyers) return "No confirmed buyers in the completed windows yet.";
  const difference = 100 * (treatment.buyers / treatment.mature - classic.buyers / classic.mature);
  const delta = (difference > 0 ? "+" : "") + difference.toFixed(2);
  return `${challenger}’s observed buyer rate minus Classic’s is ${delta} percentage points.`;
}

export function PaywallExperimentCard({ report }: { report: PaywallExperimentReport }) {
  const john = report.test === APPLE_PAY_PAYWALL_TEST_ID;
  const challenger = john ? "John" : "Preview";
  return (
    <section className={`${CARD} mb-3 sm:mb-4 text-gray-900 dark:text-gray-50`}>
      <h2 className="text-base font-semibold">{john ? "Classic vs John with Apple Pay (ended)" : "Classic vs contextual Preview (ended)"}</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        {john
          ? "Enrollment ended on Dec 12 2026, and every browser now gets Classic with Apple Pay. This run split eligible English-language web browsers 50/50 when a paid lock first opened a paywall. Both designs offered Apple Pay on supported devices and regular checkout on all devices. Results are as of the end."
          : "Enrollment has ended. This run compared Classic with contextual Preview for eligible English-language mobile browsers."}
      </p>
      <TableScroll className="mt-3 -mx-2">
        <table className="w-full text-sm">
          <thead className="text-xs text-gray-500 dark:text-gray-400">
            <tr className={ROW}>
              <th scope="col" className={`px-2 py-2 text-left font-medium ${STICKY_COL}`}>Paywall</th>
              <th scope="col" className={header}>Exposed browsers</th>
              <th scope="col" className={header}>Started checkout</th>
              <th scope="col" className={header}>{john ? "Declined offer" : "Chose free practice"}</th>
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
                  {r.arm === "classic" ? "Classic (control)" : challenger}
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
      <p className="mt-3 text-sm font-medium">{comparison(report, challenger)}</p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Checkout starts and declines count unique browsers within seven days, including windows still open.
        The buyer rate uses only browsers observed for a full seven days and counts each at most once.
        *Fully refunded purchases are excluded from the rate. A buyer with a separate retained purchase still counts.
      </p>
      {john && (
        <Variations>
          {report.variants.map(({ arm }) => {
            const demo = `/admin/preview/paywall?paywall=${arm}&exam=rbt`;
            return (
              <div key={arm}>
                <VariationFrame name={arm === "classic" ? "Classic (control)" : "John"}
                  note="First visit on RBT, with Apple Pay available." src={demo} />
                <p className="mt-1 flex gap-3 text-xs text-blue-700 dark:text-blue-300">
                  <a href={`${demo}&paywallHit=2`} target="_blank" rel="noreferrer" className="underline">Second visit</a>
                  <a href={`${demo}&paywallHit=3`} target="_blank" rel="noreferrer" className="underline">Third visit onward</a>
                </p>
              </div>
            );
          })}
        </Variations>
      )}
    </section>
  );
}
