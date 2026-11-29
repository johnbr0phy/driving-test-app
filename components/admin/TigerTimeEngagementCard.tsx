"use client";

import { CARD, ROW, STICKY_COL, ShowAllButton, TableScroll, useAdminFetch, useTopN } from '@/components/admin/AdminTabParts';
import { sumTigerDays, type TigerEngagementPayload } from '@/lib/tigerTimeEngagement';

const fmt = (n: number) => n.toLocaleString('en-US');
const rate = (n: number, d: number) => d ? `${Math.round(n / d * 100)}% (${fmt(n)}/${fmt(d)})` : 'No eligible learners yet';
const cell = 'px-3 py-2 text-right tabular-nums whitespace-nowrap';

export function TigerTimeEngagementCard() {
  const { data, error, loading, reload, refreshing, updating } = useAdminFetch<TigerEngagementPayload>('/api/admin/tiger-time');
  const rows = useTopN(data?.days ?? []);
  if (loading) return <div className={`${CARD} mb-4 text-sm text-gray-500`}>Loading Tiger Time engagement...</div>;
  if (error || !data) return <div className={`${CARD} mb-4 text-sm`} role="status">Could not load Tiger Time engagement. <button className="underline" onClick={() => void reload(true)}>Retry</button></div>;
  // Completed days only: today's partial count is never compared to a full day.
  const days = data.days.filter(d => d.day < data.today);
  const cutoff = new Date(`${data.today}T12:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - 7);
  const from = cutoff.toISOString().slice(0, 10);
  const week = days.filter(d => d.day >= from);
  const total = sumTigerDays(week);
  const first = data.days[data.days.length - 1];
  return (
    <section className={`${CARD} mb-4`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-50">Tiger Time engagement</h2>
        <button disabled={refreshing} className="text-xs underline text-gray-600 dark:text-gray-300 disabled:opacity-50" onClick={() => void reload(true)}>{refreshing || updating ? 'Updating...' : 'Refresh'}</button>
      </div>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Are learners checking their rank, practicing, then checking again? Signed-in learners only, counted once per Eastern day for each behavior.
        Repeat checks must be at least 30 seconds apart. Practice and a follow-up check must happen within 30 minutes of the preceding check.
      </p>
      {!data.days.length ? <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">Waiting for the first visible stats-page rank check. Collection starts with this release; older visits cannot be backfilled.</p> : <>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Last 7 completed days: {from} to the day before {data.today}. {week.length} day(s) with observations.
          {' '}Oldest observation shown: {first?.startedAt ? new Date(first.startedAt).toLocaleString('en-US', { timeZone: 'America/New_York' }) : first?.day} Eastern.
        </p>
        <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Checked rank again', rate(total.repeatCheckers, total.checkers)],
            ['Practiced after checking', rate(total.resumed, total.checkers)],
            ['Checked, practiced, checked', rate(total.loopCheckers, total.checkers)],
            ['Places 2-10: kept practicing', rate(total.nearTopResumed, total.nearTop)],
          ].map(([label, value]) => <div key={label} className="rounded-xl bg-gray-50 p-3 dark:bg-gray-800"><dt className="text-xs text-gray-600 dark:text-gray-300">{label}</dt><dd className="mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-gray-50">{value}</dd></div>)}
        </dl>
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-200">
          {fmt(total.answers)} first-attempt answers after checks ({fmt(total.correct)} correct).
          {' '}{fmt(total.reachedFirst)} learner-days observed in 1st after practicing from a lower place.
        </p>
        <TableScroll className="mt-3">
          <table className="w-full text-sm">
            <thead><tr className="text-xs text-gray-500 dark:text-gray-400">
              <th className={`py-2 text-left ${STICKY_COL}`}>Day (Eastern)</th>
              {['Learners checking', 'Checks', 'Checked again', 'Practiced after', 'Full sequence', 'Answers after', '2-10 kept going', 'Reached 1st'].map(h => <th key={h} className={`${cell} font-medium`}>{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {rows.shown.map(d => <tr key={d.day} className={`${ROW} text-gray-900 dark:text-gray-50`}>
                <td className={`py-2 pr-2 whitespace-nowrap ${STICKY_COL}`}>{d.day}{d.day === data.today ? ' (partial)' : ''}</td>
                <td className={cell}>{fmt(d.checkers)}</td><td className={cell}>{fmt(d.checks)}</td>
                <td className={cell}>{rate(d.repeatCheckers, d.checkers)}</td><td className={cell}>{rate(d.resumed, d.checkers)}</td>
                <td className={cell}>{rate(d.loopCheckers, d.checkers)}</td><td className={cell}>{fmt(d.answers)}</td>
                <td className={cell}>{rate(d.nearTopResumed, d.nearTop)}</td><td className={cell}>{fmt(d.reachedFirst)}</td>
              </tr>)}
            </tbody>
          </table>
        </TableScroll>
        <ShowAllButton hidden={rows.hidden} all={rows.all} onToggle={rows.toggle} noun="more days" />
      </>}
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        A check means at least half the rank panel was visible on a stats page. Results cards and automatic refreshes are excluded.
        Answers are newly accepted first attempts, including wrong answers; retries and imported guest progress do not count.
        A learner can count on several days, so weekly totals are learner-days, not unique people. Rank estimates can lag by 15 minutes; reaching 1st here is not a daily win.
        Internal, test and analytics-declined browsers and bots are excluded. These are behavioral signals, not proof that Tiger Time caused extra practice.
      </p>
    </section>
  );
}
