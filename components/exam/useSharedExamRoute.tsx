"use client";

import { QuestionProgress } from "@/components/QuestionProgress";

import { use, useLayoutEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useClassMemberships } from "@/hooks/useClassMemberships";
import { examForAppSlug, type ExamAppRoute } from "@/lib/examAppRoute";
import type { BankReply } from "@/lib/bankWindow";
import { fetchQuestionBank, peekQuestionBank, pendingQuestionBank, v2BankRequest, type BankRequest } from "@/lib/fetchQuestionBank";
import { installExamBank, type ExamBankPayload } from "@/lib/examData";
import { installV2Bank } from "@/lib/v2/bank";
import type { ExamV2Config, QuestionBank } from "@/lib/v2/types";
import { localizeV2 } from "@/lib/v2/languages";
import { useV2Language } from "@/lib/v2/ui";

// Changing the account, subscription or class membership invalidates the
// previous page's result. Only a server response can grant access.
export function useQuestionBank(route?: ExamAppRoute, mode: "required" | "preload" | "optional" = "required") {
  const preload = mode === "preload";
  const { user, loading } = useAuth();
  const { isPremium } = useIsPremium();
  const memberships = useClassMemberships();
  const v1 = route?.kind === "v1" ? route.exam : undefined;
  const v2 = route?.kind === "v2" ? route.exam : undefined;
  const v2Language = useV2Language();
  const exam = v1 ?? v2;
  const family = v1?.variantOf;
  const request = useMemo<BankRequest | undefined>(() => {
    if (v1) return { kind: "v1", id: v1.id, family };
    if (v2) return v2BankRequest(v2.id, v2Language);
  }, [v1, v2, v2Language, family]);
  const proofs = memberships.filter(m => m.kind !== "quiz" && (m.examId === exam?.id || m.examId === family))
    .map(m => [m.code, m.memberId]);
  const key = JSON.stringify([request, user?.uid, isPremium, proofs]);
  const [result, setResult] = useState<{ key: string; failed: boolean; localized?: ExamV2Config }>();

  const current = !loading && result?.key === key;

  // If the tap beat the preload, let the current page stay visible during
  // the transition. Never start a request in render or suspend the preload.
  // Keep the same promise when React replays the suspended render, even
  // though the cache has the completed response by then.
  // Optional review translations can arrive after the saved text is visible.
  const waitingFor = !loading && mode === "required" && !current ? key : null;
  const pending = useMemo(() => waitingFor && request && pendingQuestionBank(request, isPremium),
    [waitingFor, request, isPremium]);
  if (pending) use(pending);

  useLayoutEffect(() => {
    if (!request || loading) return;
    let live = true;
    // An already authorized bank installs synchronously before paint. A
    // speculative read never changes the registry of the current page.
    async function load<T>(req: BankRequest, install: (reply: BankReply<T>) => void | Promise<unknown>) {
      const reply = peekQuestionBank<T>(req, isPremium) ?? await fetchQuestionBank<T>(req, isPremium);
      if (!live || preload) return;
      const language = install(reply);
      if (language) await language;
      if (live) setResult({ key, failed: false, localized });
    }
    let localized: ExamV2Config | undefined;
    const fail = () => { if (live && !preload) setResult({ key, failed: true }); };
    if (v1) {
      load<ExamBankPayload>(request, res => installExamBank(v1.id, res.bank, res.fullAccess)).catch(fail);
    } else if (v2) {
      load<QuestionBank>(request, res => {
        const target = res.bank.localizedCopy;
        localized = localizeV2(v2, target?.copy ?? res.bank.spanishCopy, target?.language);
        return installV2Bank(localized, res.bank, res.fullAccess);
      }).catch(fail);
    }
    return () => { live = false; };
  }, [request, key, v1, v2, loading, isPremium, preload]);

  return { ready: !exam || (current && !result.failed), failed: current && result.failed, localized: current ? result.localized : undefined };
}

export function useSharedExamRoute(needsBank: (route: ExamAppRoute) => boolean) {
  const route = examForAppSlug(String(useParams().slug ?? ""));
  const { localized, ...status } = useQuestionBank(route && needsBank(route) ? route : undefined);
  return { route: localized ? { kind: "v2" as const, exam: localized } : route, ...status };
}

export function SharedExamLoading({ v2, failed }: { v2: boolean; failed: boolean }) {
  const { t } = useTranslation();
  if (!failed) return <QuestionProgress />;
  return <div role="status" className={v2 ? "v2-focus items-center justify-center text-gray-600 dark:text-gray-300" : "p-8 text-center text-gray-600 dark:text-gray-300"}>
    <button className="underline" onClick={() => window.location.reload()}>{t("common.syncRetry")}</button>
  </div>;
}
