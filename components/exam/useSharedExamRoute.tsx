"use client";

import { QuestionSkeleton } from "@/components/QuestionSkeleton";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useClassMemberships } from "@/hooks/useClassMemberships";
import { examForAppSlug, type ExamAppRoute } from "@/lib/examAppRoute";
import { fetchQuestionBank } from "@/lib/fetchQuestionBank";
import { installExamBank, type ExamBankPayload } from "@/lib/examData";
import { installV2Bank } from "@/lib/v2/bank";
import type { QuestionBank } from "@/lib/v2/types";

// Re-fetch on sign-in/out, purchase, joining or leaving a class, or navigation.
// The key controls UI freshness only. The server verifies every permission.
export function useQuestionBank(route?: ExamAppRoute, preload = false) {
  const { user, loading } = useAuth();
  const { isPremium } = useIsPremium();
  const memberships = useClassMemberships();
  const v1 = route?.kind === "v1" ? route.exam : undefined;
  const v2 = route?.kind === "v2" ? route.exam : undefined;
  const exam = v1 ?? v2;
  const family = v1?.variantOf;
  const proofs = memberships.filter(m => m.kind !== "quiz" && (m.examId === exam?.id || m.examId === family))
    .map(m => [m.code, m.memberId]);
  const key = JSON.stringify([exam?.id, user?.uid, isPremium, proofs]);
  const [result, setResult] = useState<{ key: string; failed: boolean }>();

  useEffect(() => {
    if (!exam || loading) return;
    let live = true;
    const load = async () => {
      if (v1) {
        const res = await fetchQuestionBank<ExamBankPayload>({ kind: "v1", id: v1.id, family }, isPremium);
        if (live && !preload) installExamBank(v1.id, res.bank, res.fullAccess);
      } else if (v2) {
        const res = await fetchQuestionBank<QuestionBank>({ kind: "v2", id: v2.id }, isPremium);
        if (live && !preload) await installV2Bank(v2, res.bank, res.fullAccess);
      }
    };
    load().then(
      () => { if (live && !preload) setResult({ key, failed: false }); },
      () => { if (live && !preload) setResult({ key, failed: true }); },
    );
    return () => { live = false; };
  }, [exam, family, key, v1, v2, loading, isPremium, preload]);

  const current = !loading && result?.key === key;
  return { ready: !exam || (current && !result.failed), failed: current && result.failed };
}

export function useSharedExamRoute(needsBank: (route: ExamAppRoute) => boolean) {
  const route = examForAppSlug(String(useParams().slug ?? ""));
  const status = useQuestionBank(route && needsBank(route) ? route : undefined);
  return { route, ...status };
}

export function SharedExamLoading({ v2, failed }: { v2: boolean; failed: boolean }) {
  const { t } = useTranslation();
  if (!failed) return <QuestionSkeleton />;
  return <div role="status" className={v2 ? "v2-focus items-center justify-center text-gray-600 dark:text-gray-300" : "p-8 text-center text-gray-600 dark:text-gray-300"}>
    <button className="underline" onClick={() => window.location.reload()}>{t("common.syncRetry")}</button>
  </div>;
}
