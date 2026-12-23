import type { DocumentData, DocumentReference, Firestore } from 'firebase-admin/firestore';

/**
 * Creates a document unless it already exists. Returns false when it does,
 * leaving the stored one alone.
 *
 * Use this, not `ref.create()`, wherever the document may already be there.
 * Firestore runs over REST here (lib/firebase-admin.ts), and the REST client
 * reports "already exists" (HTTP 409) as ABORTED. `create()` retries ABORTED
 * for up to ten minutes, so the request hangs until Vercel stops it at 300
 * seconds. A transaction reads first, and reads again after a lost race.
 */
export function createOnce(db: Firestore, ref: DocumentReference, data: DocumentData): Promise<boolean> {
  return db.runTransaction(async tx => {
    if ((await tx.get(ref)).exists) return false;
    tx.create(ref, data);
    return true;
  });
}
