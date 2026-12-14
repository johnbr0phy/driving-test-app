"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gift } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { useIsPremium } from "@/hooks/useIsPremium";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { giftCareerExam } from "@/lib/giftPlacement";
import { isNativeApp } from "@/lib/native-app";

export function GiftPlacement({ examId }: { examId: string }) {
  const { user } = useAuth();
  const { language } = useTranslation();
  const { isPremium } = useIsPremium();
  const [visibleFor, setVisibleFor] = useState<string | null>(null);
  useEffect(() => {
    setVisibleFor(null);
    if (!user || !isPremium || language !== "en" || isNativeApp() || !giftCareerExam(examId)) return;
    const allowed = () => checkoutMeasurementAllowed(window.location.pathname, user.email);
    if (!allowed()) return;
    const controller = new AbortController();
    let timer: number | undefined;
    void (async () => {
      const token = await user.getIdToken();
      for (const delay of [0, 1000, 3000, 6000]) {
        if (delay) await new Promise<void>(resolve => { timer = window.setTimeout(resolve, delay); });
        if (controller.signal.aborted || !allowed()) return;
        const res = await fetch("/api/gift/placement", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ position: "welcome", examId }),
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        if (controller.signal.aborted || !allowed()) return;
        if (data.show === true) setVisibleFor(user.uid);
        if (!data.pending) return;
      }
    })().catch(() => {});
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [user, isPremium, examId, language]);
  if (!user || !isPremium || user.uid !== visibleFor) return null;
  return (
    <Link href="/gift?from=welcome" prefetch={false} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-green-900 underline underline-offset-4 dark:text-green-100">
      <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
      Give Premium to a study partner
    </Link>
  );
}
