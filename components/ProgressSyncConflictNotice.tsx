"use client";

import { useState, useSyncExternalStore } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProgressSyncConflicts, getServerProgressSyncConflicts, subscribeProgressSyncConflicts } from '@/lib/mcpProgressGuard';

/** One persistent notice for all account progress stores. Never auto-reload unsynced work. */
export function ProgressSyncConflictNotice() {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const conflicts = useSyncExternalStore(subscribeProgressSyncConflicts, getProgressSyncConflicts, getServerProgressSyncConflicts);
  const own = conflicts.filter((item) => item.uid === user?.uid);
  if (!own.length) return null;

  return (
    <div role="alert" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-xl border border-amber-400 bg-amber-50 p-4 text-amber-950 shadow-lg">
      <p className="font-bold">Refresh to get your latest progress</p>
      <p className="mt-1 text-sm">Unsaved answers may be lost when you refresh.</p>
      <p className="mt-1 text-sm">Saving to your account is paused. Repeat any reset or delete after refreshing.</p>
      <button type="button" disabled={refreshing} onClick={() => {
        setRefreshing(true);
        window.location.reload();
      }} className="mt-3 rounded-md bg-amber-950 px-4 py-2 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-950">{refreshing ? 'Refreshing...' : 'Refresh page'}</button>
    </div>
  );
}
