import { FieldValue, type Firestore, type Transaction } from 'firebase-admin/firestore';
import { TIGER_ENGAGEMENT_DAYS, TIGER_METRICS, emptyTigerCounts, type TigerDelta, type TigerEngagementDay } from '@/lib/tigerTimeEngagement';

/**
 * Daily totals are sharded like the rank histogram: every answer flush of a
 * measured learner writes here inside recordRankAnswers' transaction, so one
 * doc per day would serialize them. Docs are `tigerTimeEngagementDays/{day}_{n}`
 * (a flat collection, so the admin reader keeps one document-id range query).
 * Writes are blind increments; nothing reads a shard inside a transaction.
 */
export const TIGER_SHARDS = 10;

export function tigerShardId(day: string, shard = Math.floor(Math.random() * TIGER_SHARDS)): string {
  return `${day}_${shard}`;
}

/** Upper bound of a day's shard ids for a document-id range ('~' sorts after '_' and digits). */
export function tigerShardRangeEnd(day: string): string {
  return `${day}~`;
}

export function writeTigerDelta(tx: Transaction, db: Firestore, day: string, delta: TigerDelta) {
  tx.set(db.collection(TIGER_ENGAGEMENT_DAYS).doc(tigerShardId(day)), Object.fromEntries(
    Object.entries(delta).map(([key, value]) => [key, FieldValue.increment(value)]),
  ), { merge: true });
}

export type TigerShardDoc = { id: string; data: Record<string, unknown>; createdAt?: string };

/**
 * Sums shard docs into one row per day, newest first. `startedAt` is the
 * earliest shard's creation time (the first measured check of the day); an
 * unsharded `{day}` doc from before sharding counts too and keeps its stored
 * startedAt.
 */
export function sumTigerShards(docs: TigerShardDoc[]): TigerEngagementDay[] {
  const days = new Map<string, TigerEngagementDay>();
  for (const doc of docs) {
    const day = doc.id.slice(0, 10);
    const row = days.get(day) ?? { ...emptyTigerCounts(), day, startedAt: '' };
    for (const k of TIGER_METRICS) row[k] += Number(doc.data[k]) || 0;
    const stored = typeof doc.data.startedAt === 'string' ? doc.data.startedAt : '';
    const started = stored || doc.createdAt || '';
    if (started && (!row.startedAt || started < row.startedAt)) row.startedAt = started;
    days.set(day, row);
  }
  return [...days.values()].sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : 0));
}
