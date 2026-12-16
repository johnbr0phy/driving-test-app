import { Timestamp, type DocumentData } from 'firebase/firestore';
import { doc, getDoc } from 'firebase/firestore/lite';
import { auth, restDb } from '@/lib/firebase';
import { decodeAccountFields } from '@/lib/accountRest';

export const ACCOUNT_LOAD_TIMEOUT_MS = 10_000;
// After a read on this page has timed out, later reads (Try again) wait longer.
// A large account on a slow phone connection can need more than 10 seconds,
// and until it loads once nothing can save (or shrink it, lib/userDocBudget.ts).
export const ACCOUNT_LOAD_RETRY_TIMEOUT_MS = 45_000;
export const ACCOUNT_LOAD_FALLBACK_MS = 4_000;

let timedOut = false;

const codeOf = (error: unknown) => (error as { code?: unknown } | null)?.code;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface AccountSnapshot {
  exists: () => boolean;
  // Typed like the SDK's own snapshot: callers check exists() first.
  data: () => DocumentData;
}

// The Lite SDK has its own Timestamp class, which the main SDK refuses to
// write. Hand callers the main SDK's, so a loaded value can be saved back.
function toMainSdkValues(value: unknown): unknown {
  if (!value || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(toMainSdkValues);
  const proto = Object.getPrototypeOf(value);
  if (proto === Object.prototype || proto === null) {
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value)) out[key] = toMainSdkValues(v);
    return out;
  }
  const t = value as { seconds?: unknown; nanoseconds?: unknown; toMillis?: unknown };
  if (typeof t.seconds === 'number' && typeof t.nanoseconds === 'number' && typeof t.toMillis === 'function') {
    return new Timestamp(t.seconds, t.nanoseconds);
  }
  return value;
}

/**
 * Reads users/{uid} with one HTTPS request. Every one-off account read goes
 * through here, never the main SDK's getDoc: that waits for a streaming
 * connection which often never opens on phones ("Account load timed out" and
 * "client is offline" with the browser online, Dec 2026), while a plain
 * request works wherever the site itself loads. Security rules apply the same.
 */
export async function getAccountDoc(userId: string): Promise<AccountSnapshot> {
  const snap = await getDoc(doc(restDb, 'users', userId));
  return {
    exists: () => snap.exists(),
    data: () => toMainSdkValues(snap.data()) as DocumentData,
  };
}

// A request that never reached the server: the ID token refresh failing
// (auth/network-request-failed) or fetch itself throwing a TypeError ("Load
// failed" on Safari and iOS Chrome, "Failed to fetch" on Chrome, "NetworkError
// ..." on Firefox). Seen in 0 seconds on phones that were online, Dec 3, 2026.
export function isNetworkError(error: unknown): boolean {
  if (codeOf(error) === 'auth/network-request-failed') return true;
  // The Lite SDK wraps a fetch that threw as code "unknown", "Request failed
  // with error: undefined" (the TypeError has no statusText), Dec 10, 2026.
  if (codeOf(error) === 'unknown' && /^Request failed with error: undefined$/.test(String((error as { message?: unknown })?.message))) return true;
  const e = error as { name?: unknown; message?: unknown } | null;
  return e?.name === 'TypeError' && typeof e.message === 'string' && /load failed|failed to fetch|networkerror|network request failed/i.test(e.message);
}

// One read with a single quick second try for the errors that are often
// momentary (Dec 1, 2026): permission-denied right after sign-in, when the
// first request can leave before the new session's token is attached (a
// refreshed token fixes it), and unavailable or a network error, when the
// connection was not up yet. Repeated connection failures can use the relay.
async function readOnce(userId: string, signal: AbortSignal) {
  const session = auth?.currentUser;
  try {
    return await getAccountDoc(userId);
  } catch (error) {
    const code = codeOf(error);
    if (signal.aborted || (code !== 'permission-denied' && code !== 'unavailable' && !isNetworkError(error))) throw error;
    if (code === 'permission-denied') {
      // Only the account that is signed in can be read; never retry for another uid.
      if (auth?.currentUser?.uid !== userId) throw error;
      await auth.currentUser.getIdToken(true).catch(() => undefined);
    } else {
      await wait(1_500);
    }
    if (signal.aborted || auth?.currentUser !== session) throw error;
    return await getAccountDoc(userId);
  }
}

async function readViaSite(userId: string, signal: AbortSignal): Promise<AccountSnapshot> {
  const user = auth?.currentUser;
  if (user?.uid !== userId) throw new Error('Account changed');
  const token = await user.getIdToken();
  if (signal.aborted || auth.currentUser !== user) throw new Error('Account changed');
  const response = await fetch('/api/account/load', {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }, signal, cache: 'no-store', redirect: 'error',
  });
  if (!response.ok) throw new Error('Account fallback unavailable');
  const { uid, fields } = await response.json();
  if (auth.currentUser !== user || uid !== userId || !fields || typeof fields !== 'object' || Array.isArray(fields)) {
    throw new Error('Invalid account response');
  }
  const data = decodeAccountFields(fields);
  return { exists: () => true, data: () => data };
}

/** A stalled read must not keep auth and practice screens waiting forever. */
export async function readAccount(userId: string, timeoutMs?: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
  const controller = new AbortController();
  const ms = timeoutMs ?? (timedOut ? ACCOUNT_LOAD_RETRY_TIMEOUT_MS : ACCOUNT_LOAD_TIMEOUT_MS);
  try {
    const direct = readOnce(userId, controller.signal);
    // Leave fast reads alone. On a stall, take the first success within
    // the same deadline. A failed relay must not cancel a working SDK read.
    const fallback = new Promise<AccountSnapshot>((resolve, reject) => {
      const start = () => {
        fallbackTimer = undefined;
        resolve(readViaSite(userId, controller.signal));
      };
      fallbackTimer = setTimeout(start, ACCOUNT_LOAD_FALLBACK_MS);
      direct.catch((error) => {
        if (controller.signal.aborted || fallbackTimer === undefined) return;
        clearTimeout(fallbackTimer);
        // A blocked host can also fail both direct attempts immediately.
        if (isNetworkError(error) || codeOf(error) === 'unavailable') start();
        else reject(error);
      });
    });
    return await Promise.race([
      Promise.any([direct, fallback]).catch((error: AggregateError) => { throw error.errors[0]; }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          timedOut = true;
          reject(new Error('Account load timed out'));
        }, ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
    clearTimeout(fallbackTimer);
    controller.abort();
  }
}

// When a page's first read of the account fails, the store tries once more by
// itself after this pause, with this deadline, before anything is shown
// (store/useStore.ts, loadUserData). Most failures are momentary (Dec 3, 2026).
export const QUIET_RETRY_DELAY_MS = 3_000;
export const QUIET_RETRY_TIMEOUT_MS = 20_000;
