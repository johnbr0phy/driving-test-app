'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from '@/contexts/LanguageContext';
import { accountLoadCopy } from '@/i18n/accountLoad';
import { useStore } from '@/store/useStore';

/**
 * A failed initial account read (offline, the deadline in lib/accountLoad.ts,
 * a migration error) never hides the page. The site stays usable and a compact
 * notice at the top says saving to the account is paused until a retry loads
 * it. Saves are already gated on loadedUid in the store, so nothing reaches the
 * account meanwhile. Pages with their own inline retry (stats, signup, login,
 * upgrade) keep it.
 */
export function AccountLoadBoundary({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const loadedUid = useStore((state) => state.loadedUid);
  const firestoreLoaded = useStore((state) => state.firestoreLoaded);
  // The store retries a failed first read once by itself; say nothing until
  // that has failed too.
  const loadRetrying = useStore((state) => state.loadRetrying);
  const failed = !!user && !loading && firestoreLoaded && !loadRetrying && loadedUid !== user.uid;

  return (
    <>
      {children}
      {failed && user ? <AccountLoadNotice key={user.uid} uid={user.uid} /> : null}
    </>
  );
}

// A failed read is often momentary (a dropped connection, a slow phone). Try
// again by itself when the browser comes back online and after 15 seconds, up
// to three times; the button stays for anyone who wants to retry sooner. It
// unmounts with the notice as soon as a read succeeds.
function AutoRetry({ uid }: { uid: string }) {
  useEffect(() => {
    // A slow retry can take 45 seconds. Wait for it to settle before
    // starting the next countdown, including after a reconnect.
    let stopped = false;
    let running = false;
    let remaining = 3;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      if (!stopped && remaining > 0) timer = setTimeout(() => {
        remaining--;
        retry();
      }, 15_000);
    };
    const retry = () => {
      if (stopped || running || useStore.getState().loadedUid === uid) return;
      clearTimeout(timer);
      running = true;
      void useStore.getState().loadUserData(uid).finally(() => {
        running = false;
        schedule();
      });
    };
    schedule();
    window.addEventListener('online', retry);
    return () => {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener('online', retry);
    };
  }, [uid]);
  return null;
}

export function AccountLoadNotice({ uid }: { uid: string }) {
  const { logout } = useAuth();
  const { language, t } = useTranslation();
  const c = accountLoadCopy[language];
  const [busy, setBusy] = useState(false);

  return (
    <div
      role="status"
      className="fixed top-4 left-4 right-4 z-50 mx-auto flex max-w-md flex-wrap items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 shadow-lg dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100"
    >
      <AutoRetry uid={uid} />
      <p className="min-w-0 flex-[1_1_12rem]">{c.error} {c.paused}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try { await useStore.getState().loadUserData(uid); } finally { setBusy(false); }
          }}
          className="rounded-lg bg-black px-3 py-1.5 font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-gray-900"
        >
          {busy ? t('common.loading') : t('results.tryAgain')}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try { await logout(); } finally { setBusy(false); }
          }}
          className="rounded-lg border border-amber-400 px-3 py-1.5 font-semibold disabled:opacity-60 dark:border-amber-600"
        >
          {t('common.logOut')}
        </button>
      </div>
    </div>
  );
}
