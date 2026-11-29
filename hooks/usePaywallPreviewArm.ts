"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { exposePaywallPreview, type PaywallPreviewArm } from "@/lib/paywallPreviewTest";

/** Pass true only when the learner actually encounters a locked item or offer. */
export function usePaywallPreviewArm(active: boolean, examId?: string): PaywallPreviewArm | null {
  const { language } = useTranslation();
  const { user, loading } = useAuth();
  const loadedUid = useStore((state) => state.loadedUid);
  const isPremium = useStore((state) => state.subscription?.isPremium === true && !state.isGuest);
  const ready = !loading && (!user || loadedUid === user.uid);
  const pathname = usePathname();
  const eligible = active && ready && !isPremium && language === "en" && !guestPaidEmail();
  const [arm, setArm] = useState<PaywallPreviewArm | null>(null);

  useEffect(() => {
    if (!eligible) {
      setArm(null);
      return;
    }
    const update = () => setArm(exposePaywallPreview(language, examId));
    update();
    window.addEventListener("tigertest-analytics-permission", update);
    return () => window.removeEventListener("tigertest-analytics-permission", update);
  }, [eligible, language, pathname, examId]);

  return eligible ? arm : null;
}
