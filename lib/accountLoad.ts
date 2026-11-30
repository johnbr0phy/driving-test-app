import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const ACCOUNT_LOAD_TIMEOUT_MS = 10_000;
// After a read on this page has timed out, later reads (Try again) wait longer.
// A large account on a slow phone connection can need more than 10 seconds,
// and until it loads once nothing can save (or shrink it, lib/userDocBudget.ts).
export const ACCOUNT_LOAD_RETRY_TIMEOUT_MS = 45_000;

let timedOut = false;

/** A stalled read must not keep auth and practice screens waiting forever. */
export async function readAccount(userId: string) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const ms = timedOut ? ACCOUNT_LOAD_RETRY_TIMEOUT_MS : ACCOUNT_LOAD_TIMEOUT_MS;
  try {
    return await Promise.race([
      getDoc(doc(db, 'users', userId)),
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
