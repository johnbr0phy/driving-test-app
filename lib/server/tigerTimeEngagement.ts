import { FieldValue, type Firestore, type Transaction } from 'firebase-admin/firestore';
import { TIGER_ENGAGEMENT_DAYS, type TigerDelta } from '@/lib/tigerTimeEngagement';

export function writeTigerDelta(tx: Transaction, db: Firestore, day: string, delta: TigerDelta) {
  tx.set(db.collection(TIGER_ENGAGEMENT_DAYS).doc(day), Object.fromEntries(
    Object.entries(delta).map(([key, value]) => [key, FieldValue.increment(value)]),
  ), { merge: true });
}
