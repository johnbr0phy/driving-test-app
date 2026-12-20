'use client';
import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { useTranslation } from '@/contexts/LanguageContext';
import { accountLoadCopy } from '@/i18n/accountLoad';

export function AccountLoadRetry({ uid }: { uid: string }) {
  const { language, t } = useTranslation();
  const [retrying, setRetrying] = useState(false);
  return <div className="p-6 text-center" role="status">
    <p>{accountLoadCopy[language].error}</p>
    <button className="mt-3 underline" disabled={retrying} onClick={async () => {
      setRetrying(true);
      try { await useStore.getState().loadUserData(uid); } finally { setRetrying(false); }
    }}>{retrying ? t('common.loading') : t('results.tryAgain')}</button>
  </div>;
}
