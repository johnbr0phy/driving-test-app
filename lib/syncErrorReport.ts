// Best effort only. Never put reporting on the critical path of a load or
// save. Send a recovery only after a failure on this browser, never for every
// answer. The server checks the account, kind and exact failure ID.
import { isTestBrowser } from '@/lib/internal';
import { auth } from '@/lib/firebase';

const MAX_PER_PAGE = 5;
let sent = 0;

export type SyncErrorKind = 'load' | 'save';

const keyFor = (kind: SyncErrorKind, uid: string) => `tt-sync:${kind}:${uid}`;
const pending = new Map<string, string>();
const sending = new Map<string, Promise<void>>();
const recovering = new Set<string>();

function readId(key: string) {
  if (pending.has(key)) return pending.get(key);
  try { return localStorage.getItem(key); } catch { return null; }
}

function remember(key: string, id: string | null) {
  pending.delete(key);
  try {
    if (id) localStorage.setItem(key, id);
    else localStorage.removeItem(key);
  } catch {
    if (id) pending.set(key, id);
  }
}

// Keep reports ordered even if a retry finishes before the error POST.
function enqueue(key: string, send: () => Promise<void>) {
  const task = (sending.get(key) ?? Promise.resolve()).then(send).catch(() => {}).finally(() => {
    if (sending.get(key) === task) sending.delete(key);
  });
  sending.set(key, task);
}

export function reportSyncError(kind: SyncErrorKind, uid: string, error: unknown, extra: Record<string, number | string | boolean> = {}): void {
  if (typeof window === 'undefined' || sent >= MAX_PER_PAGE || isTestBrowser()) return;
  sent++;
  const e = error as { code?: unknown; name?: unknown; message?: unknown };
  const key = keyFor(kind, uid);
  const incidentId = globalThis.crypto?.randomUUID?.();
  if (incidentId) remember(key, incidentId);
  const body = {
    kind,
    uid,
    incidentId,
    code: typeof e?.code === 'string' ? e.code : typeof e?.name === 'string' ? e.name : 'unknown',
    message: (typeof e?.message === 'string' ? e.message : String(error)).slice(0, 300),
    path: window.location.pathname.slice(0, 200),
    online: navigator.onLine,
    ...extra,
  };
  enqueue(key, async () => {
    await fetch('/api/sync-error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    });
  });
}

export function reportSyncRecovery(kind: SyncErrorKind, uid: string): void {
  if (typeof window === 'undefined') return;
  const key = keyFor(kind, uid);
  const incidentId = readId(key);
  if (!incidentId || recovering.has(incidentId) || isTestBrowser()) return;
  recovering.add(incidentId);
  enqueue(key, async () => {
    try {
      const user = auth?.currentUser;
      if (user?.uid !== uid) return;
      const token = await user.getIdToken();
      const response = await fetch('/api/sync-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ kind, uid, incidentId, recovered: true }),
        keepalive: true,
      });
      if (response.ok && readId(key) === incidentId) remember(key, null);
    } finally {
      recovering.delete(incidentId);
    }
  });
}
