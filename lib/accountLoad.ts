import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export const ACCOUNT_LOAD_TIMEOUT_MS = 10_000;
// After a read on this page has timed out, later reads (Try again) wait longer.
// A large account on a slow phone connection can need more than 10 seconds,
// and until it loads once nothing can save (or shrink it, lib/userDocBudget.ts).
export const ACCOUNT_LOAD_RETRY_TIMEOUT_MS = 45_000;

let timedOut = false;

const codeOf = (error: unknown) => (error as { code?: unknown } | null)?.code;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// One read with a single quick second try for the two errors that are often
// momentary (Dec 1, 2026): permission-denied right after sign-in, when the
// first request can leave before the new session's token is attached (a
// refreshed token fixes it), and unavailable, when the connection was not up
// yet. Anything else, or a second failure, is reported as before.
async function readOnce(userId: string) {
  try {
    return await getDoc(doc(db, 'users', userId));
  } catch (error) {
    const code = codeOf(error);
    if (code !== 'permission-denied' && code !== 'unavailable') throw error;
    if (code === 'permission-denied') {
      // Only the account that is signed in can be read; never retry for another uid.
      if (auth?.currentUser?.uid !== userId) throw error;
      await auth.currentUser.getIdToken(true).catch(() => undefined);
    } else {
      await wait(1_500);
    }
    return await getDoc(doc(db, 'users', userId));
  }
}

/** A stalled read must not keep auth and practice screens waiting forever. */
export async function readAccount(userId: string) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const ms = timedOut ? ACCOUNT_LOAD_RETRY_TIMEOUT_MS : ACCOUNT_LOAD_TIMEOUT_MS;
  try {
    return await Promise.race([
      readOnce(userId),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          timedOut = true;
          reject(new Error('Account load timed out'));
        }, ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
