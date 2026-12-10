import { getApps } from 'firebase-admin/app';
import type { Firestore } from 'firebase-admin/firestore';
import { getStripe } from '@/lib/stripe';
import { monthKey } from '@/lib/apiBudget';
import {
  API_DAILY_SINCE, COST_SOURCES, addDailyUsd, costDays, lastDays, sumBillingExport, sumVercelCharges,
  type CostSource, type CostsPayload, type SourceStatus,
} from '@/lib/costs';

// Data for the /admin Costs tab (docs/claude/admin.md, "Costs"): what running
// the site costs a day, from five places.
//   Vercel       GET /v1/billing/charges with VERCEL_BILLING_TOKEN (a team token
//                John made; the tab says "off" without it).
//   Firebase     the Cloud Billing export to BigQuery in the Firebase project,
//                read with the site's service account ("off" until the
//                export is turned on in the Google Cloud console).
//   Claude API   apiSpend/{YYYY-MM}.days (lib/server/apiBudget.ts, aiBudget.ts).
//   OpenAI API   openaiSpend/{grant}.days (lib/server/aiBudget.ts).
//   Stripe fees  balance transaction fees (USD balance only).
// One failing source never blocks the others: it shows as an error line.

// Team ID, not slug: a slug can be renamed.
const VERCEL_TEAM_ID = 'team_DSXvMf3fZPQOgWPLFDxqHNxR';

async function vercelCosts(from: string, to: string) {
  const token = process.env.VERCEL_BILLING_TOKEN;
  if (!token) return { status: { state: 'off', note: 'Add VERCEL_BILLING_TOKEN to show Vercel charges.' } as SourceStatus };
  const url = new URL('https://api.vercel.com/v1/billing/charges');
  url.searchParams.set('teamId', VERCEL_TEAM_ID);
  url.searchParams.set('from', `${from}T00:00:00.000Z`);
  url.searchParams.set('to', `${to}T00:00:00.000Z`);
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, 'Accept-Encoding': 'gzip' },
    signal: AbortSignal.timeout(30_000),
    cache: 'no-store',
  });
  if (!res.ok) {
    // Vercel answers 404 (not 403) when the token cannot see the team.
    let detail = '';
    try {
      const body = await res.json();
      if (typeof body?.error?.message === 'string') detail = ` (${body.error.message.slice(0, 160)})`;
    } catch { /* not JSON */ }
    const hint = res.status === 404
      ? ': the token cannot see the team. Make a token scoped to the johnbr0phy\'s projects team'
      : res.status === 401 || res.status === 403 ? ': check the token' : '';
    return { status: { state: 'error', note: `Vercel answered ${res.status}${hint}${detail}.` } as SourceStatus };
  }
  const sums = sumVercelCharges(await res.text());
  return {
    status: { state: 'ok', ...(sums.skipped ? { note: `${sums.skipped} rows skipped (not USD or unreadable).` } : {}) } as SourceStatus,
    ...sums,
  };
}

const BQ = 'https://bigquery.googleapis.com/bigquery/v2/projects';

async function googleToken(): Promise<{ token: string; projectId: string }> {
  const app = getApps()[0];
  const credential = app?.options.credential;
  const projectId = app?.options.projectId;
  if (!credential || !projectId) throw new Error('Firebase Admin has no service account.');
  return { token: (await credential.getAccessToken()).access_token, projectId };
}

async function bq<T>(token: string, url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(30_000),
    cache: 'no-store',
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`BigQuery answered ${res.status}: ${String(body?.error?.message ?? '').slice(0, 160)}`);
  return body as T;
}

/** The standard billing export table (gcp_billing_export_v1_*) in any dataset of the project. */
async function findBillingTable(token: string, projectId: string): Promise<string | null> {
  const ds = await bq<{ datasets?: { datasetReference: { datasetId: string } }[] }>(token, `${BQ}/${projectId}/datasets`);
  for (const d of ds.datasets ?? []) {
    const id = d.datasetReference.datasetId;
    const t = await bq<{ tables?: { tableReference: { tableId: string } }[] }>(token, `${BQ}/${projectId}/datasets/${id}/tables?maxResults=1000`);
    const table = t.tables?.map((x) => x.tableReference.tableId).find((n) => n.startsWith('gcp_billing_export_v1_'));
    if (table) return `${projectId}.${id}.${table}`;
  }
  return null;
}

async function firebaseCosts(from: string) {
  const { token, projectId } = await googleToken();
  const table = await findBillingTable(token, projectId);
  if (!table) {
    return { status: { state: 'off', note: 'Turn on the Cloud Billing export to BigQuery (standard usage cost, into a dataset in the Firebase project).' } as SourceStatus };
  }
  // Cost after credits (credits are negative), by the UTC day the usage happened.
  const query = `SELECT FORMAT_DATE('%F', DATE(usage_start_time)) AS day, currency,
      SUM(cost) + SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)) AS usd
    FROM \`${table}\`
    WHERE DATE(usage_start_time) >= @from AND project.id = @project
    GROUP BY day, currency`;
  const out = await bq<{ jobComplete?: boolean; rows?: { f: { v: unknown }[] }[] }>(token, `${BQ}/${projectId}/queries`, {
    method: 'POST',
    body: JSON.stringify({
      query,
      useLegacySql: false,
      timeoutMs: 25_000,
      parameterMode: 'NAMED',
      queryParameters: [
        { name: 'from', parameterType: { type: 'DATE' }, parameterValue: { value: from } },
        { name: 'project', parameterType: { type: 'STRING' }, parameterValue: { value: projectId } },
      ],
    }),
  });
  if (!out.jobComplete) throw new Error('The billing query did not finish in time.');
  const sums = sumBillingExport((out.rows ?? []).map((r) => ({ day: r.f[0]?.v, currency: r.f[1]?.v, usd: r.f[2]?.v })));
  return {
    status: {
      state: 'ok',
      note: `Google adds usage to the export several times a day, so the last day or two fill in late.${sums.skipped ? ` ${sums.skipped} rows skipped (not USD).` : ''}`,
    } as SourceStatus,
    byDay: sums.byDay,
  };
}

async function stripeFees(sinceDay: string) {
  if (!process.env.STRIPE_SECRET_KEY) return { status: { state: 'off', note: 'No Stripe key.' } as SourceStatus };
  const byDay: Record<string, number> = {};
  let otherCurrency = 0;
  const created = Math.floor(Date.parse(`${sinceDay}T00:00:00.000Z`) / 1000);
  for await (const tx of getStripe().balanceTransactions.list({ created: { gte: created }, limit: 100 })) {
    if (!tx.fee) continue;
    if (tx.currency !== 'usd') {
      otherCurrency++;
      continue;
    }
    const day = new Date(tx.created * 1000).toISOString().slice(0, 10);
    byDay[day] = (byDay[day] ?? 0) + tx.fee;
  }
  return {
    status: { state: 'ok', ...(otherCurrency ? { note: `${otherCurrency} fees in another currency left out.` } : {}) } as SourceStatus,
    byDay,
  };
}

async function apiCosts(db: Firestore, months: string[]) {
  const claude: Record<string, number> = {};
  const openai: Record<string, number> = {};
  const claudeMonth: Record<string, number> = {};
  const [claudeDocs, openaiDocs] = await Promise.all([
    Promise.all(months.map((m) => db.doc(`apiSpend/${m}`).get())),
    db.collection('openaiSpend').get(),
  ]);
  claudeDocs.forEach((snap, i) => {
    const data = snap.data() ?? {};
    addDailyUsd(claude, data.days);
    claudeMonth[months[i]] = Math.round((data.totalUsd ?? 0) * 100);
  });
  for (const snap of openaiDocs.docs) addDailyUsd(openai, snap.data().days);
  return { claude, openai, claudeMonth };
}

function settled<T>(r: PromiseSettledResult<T>, label: string): T | { status: SourceStatus } {
  if (r.status === 'fulfilled') return r.value;
  console.error(`[admin/costs] ${label}:`, r.reason);
  return { status: { state: 'error', note: r.reason instanceof Error ? r.reason.message : 'Read failed.' } };
}

export async function buildCostsAdmin(db: Firestore, now = new Date()): Promise<CostsPayload> {
  const days = lastDays(undefined, now);
  const from = days[0];
  const tomorrow = new Date(Date.parse(`${days[days.length - 1]}T00:00:00.000Z`) + 86_400_000).toISOString().slice(0, 10);
  const months = [...new Set(days.map((d) => d.slice(0, 7)))];

  const [v, f, s, a] = await Promise.allSettled([vercelCosts(from, tomorrow), firebaseCosts(from), stripeFees(from), apiCosts(db, months)]);
  const vercel = settled(v, 'vercel');
  const firebase = settled(f, 'firebase');
  const stripe = settled(s, 'stripe');
  const api = a.status === 'fulfilled' ? a.value : null;
  if (!api) console.error('[admin/costs] api ledger:', (a as PromiseRejectedResult).reason);

  const bySource: Record<CostSource, Record<string, number>> = {
    vercel: ('byDay' in vercel && vercel.byDay) || {},
    firebase: ('byDay' in firebase && firebase.byDay) || {},
    claude: api?.claude ?? {},
    openai: api?.openai ?? {},
    stripe: ('byDay' in stripe && stripe.byDay) || {},
  };
  const apiStatus: SourceStatus = api
    ? { state: 'ok', note: `Recorded by day since ${API_DAILY_SINCE}.` }
    : { state: 'error', note: 'Could not read the API spend ledger.' };
  const rows = costDays(days, bySource);

  const month = monthKey(now);
  const monthToDate = Object.fromEntries(COST_SOURCES.map((src) => [
    src,
    rows.filter((r) => r.day.startsWith(month)).reduce((n, r) => n + r[src], 0),
  ])) as Record<CostSource, number>;
  // The ledger's month total also covers days before daily recording began.
  if (api) monthToDate.claude = Math.max(monthToDate.claude, api.claudeMonth[month] ?? 0);

  return {
    days: rows,
    sources: { vercel: vercel.status, firebase: firebase.status, claude: apiStatus, openai: apiStatus, stripe: stripe.status },
    vercelServices: Object.entries(('byService' in vercel && vercel.byService) || {})
      .map(([name, cents]) => ({ name, cents }))
      .filter((r) => r.cents !== 0)
      .sort((x, y) => y.cents - x.cents),
    monthToDate,
    apiDailySince: API_DAILY_SINCE,
    builtAt: now.toISOString(),
  };
}
