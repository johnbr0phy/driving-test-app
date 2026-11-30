// Tells the server when a signed-in page fails to load or save the account
// (users/{uid}). Phones have no console, so without this a failure that only
// one account hits (for example a document near Firestore's 1 MiB limit) can
// not be diagnosed. The server logs it with the document's size
// (app/api/sync-error, "[sync-error]" in the Vercel runtime logs) and keeps a
// per-account tally in syncErrors/{uid}, shown on /admin (Users tab).
// Fire-and-forget, a few reports per page at most.

import { isTestBrowser } from '@/lib/internal';

const MAX_PER_PAGE = 5;
let sent = 0;

export type SyncErrorKind = 'load' | 'save';

export function reportSyncError(kind: SyncErrorKind, uid: string, error: unknown, extra: Record<string, number | string | boolean> = {}): void {
  if (typeof window === 'undefined' || sent >= MAX_PER_PAGE || isTestBrowser()) return;
  sent++;
  const e = error as { code?: unknown; name?: unknown; message?: unknown };
  const body = {
    kind,
    uid,
    code: typeof e?.code === 'string' ? e.code : typeof e?.name === 'string' ? e.name : 'unknown',
    message: (typeof e?.message === 'string' ? e.message : String(error)).slice(0, 300),
    path: window.location.pathname.slice(0, 200),
    online: navigator.onLine,
    ...extra,
  };
  try {
    void fetch('/api/sync-error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Reporting must never break the page.
  }
}
