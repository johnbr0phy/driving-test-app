import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const ACCOUNT_LOAD_TIMEOUT_MS = 10_000;

/** A stalled read must not keep auth and practice screens waiting forever. */
export async function readAccount(userId: string) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getDoc(doc(db, 'users', userId)),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Account load timed out')), ACCOUNT_LOAD_TIMEOUT_MS);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
