"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gift } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { useIsPremium } from "@/hooks/useIsPremium";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { giftCareerExam, type GiftPosition } from "@/lib/giftPlacement";
import { isNativeApp } from "@/lib/native-app";

export function GiftPlacement({ position, examId }: { position: GiftPosition; examId?: string }) {
  const { user } = useAuth();
  const { language } = useTranslation();
  const { isPremium } = useIsPremium();
  const [visibleFor, setVisibleFor] = useState<string | null>(null);
  useEffect(() => {
    setVisibleFor(null);
    if (process.env.NEXT_PUBLIC_GIFT_PLACEMENT_TEST !== "on" || !user || !isPremium || language !== "en" || isNativeApp()) return;
    if (position === "welcome" && !giftCareerExam(examId)) return;
    const allowed = () => checkoutMeasurementAllowed(window.location.pathname, user.email);
    if (!allowed()) return;
    const controller = new AbortController();
    void (async () => {
      const token = await user.getIdToken();
      if (controller.signal.aborted || !allowed()) return;
      const res = await fetch("/api/gift/placement", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ position, examId }),
        signal: controller.signal,
      });
      if (res.ok && (await res.json()).show === true && !controller.signal.aborted && allowed()) setVisibleFor(user.uid);
    })().catch(() => {});
    return () => controller.abort();
  }, [user, isPremium, position, examId, language]);
  if (!user || !isPremium || user.uid !== visibleFor) return null;
  return (
    <Link href={`/gift?from=${position}`} prefetch={false} className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-gray-50 underline underline-offset-4">
      <Gift className="h-4 w-4" aria-hidden="true" />
      Give Premium to a study partner
    </Link>
  );
}
