'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useStore } from '@/store/useStore';
import { AccountLoadRetry } from '@/components/AccountLoadRetry';

/** Failed initial account reads need a retry on practice pages too. */
export function AccountLoadBoundary({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const loadedUid = useStore((state) => state.loadedUid);
  const firestoreLoaded = useStore((state) => state.firestoreLoaded);

  if (user && !loading && firestoreLoaded && loadedUid !== user.uid) {
    return <AccountLoadRetry key={user.uid} uid={user.uid} />;
  }
  return children;
}
