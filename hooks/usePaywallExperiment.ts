"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { openPaywallExperiment, type PaywallVisit } from "@/lib/paywallExperiment";

/** Assign only when the real customer-facing purchase dialog has opened. */
export function usePaywallExperiment(active: boolean, examId?: string): PaywallVisit | null | undefined {
  const { language } = useTranslation();
  const { user, loading } = useAuth();
  const loadedUid = useStore((state) => state.loadedUid);
  const isPremium = useStore((state) => state.subscription?.isPremium === true && !state.isGuest);
  const ready = !loading && (!user || loadedUid === user.uid);
  const pathname = usePathname();
  const eligible = active && ready && !isPremium && language === "en" && !guestPaidEmail();
  const uid = user?.uid;
  const scope = useMemo(() => ({ eligible, language, pathname, examId, uid }), [eligible, language, pathname, examId, uid]);
  const [result, setResult] = useState<{ scope: typeof scope; visit: PaywallVisit | null }>();

  useEffect(() => {
    if (!scope.eligible) return;
    let current: AbortController;
    const update = () => {
      current?.abort();
      current = new AbortController();
      const signal = current.signal;
      void openPaywallExperiment(scope.language, scope.examId, Date.now(), signal).then(visit => {
        if (!signal.aborted) setResult({ scope, visit });
      });
    };
    update();
    window.addEventListener("tigertest-analytics-permission", update);
    return () => {
      current.abort();
      window.removeEventListener("tigertest-analytics-permission", update);
    };
  }, [scope]);

  if (active && loading) return undefined;
  // Auth can settle after a failed account read. Keep standard checkout available without enrolling.
  if (!eligible) return null;
  // Keep the previous account or route's wallet out of the new dialog while checking.
  return result?.scope === scope ? result.visit : undefined;
}
