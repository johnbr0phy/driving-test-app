"use client";

import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { useStore } from "@/store/useStore";
import type { Question } from "@/types";

export interface QuestionWithPerformance {
  question: Question;
  timesAnswered: number;
  correct: number;
  wrong: number;
  accuracy: number;
}

/** Wait for Firebase and the owner of the local data to agree. In particular,
 * a signed-out browser can still be clearing a previous account's progress. */
export function usePersonalStats(
  questions: Question[],
  stateCode: string | undefined,
  inClass: boolean,
  community: boolean,
  signupDestination: string,
) {
  const router = useRouter();
  const params = useSearchParams();
  const { user, ready, loadFailed } = useAccountNavigation();
  const guestSession = useStore(s => s.isGuest);
  const owner = useStore(s => s.userId);
  const loadedUid = useStore(s => s.loadedUid);
  const paid = useStore(s => s.subscription?.isPremium === true);
  const getPerformance = useStore(s => s.getQuestionPerformance);

  const guest = !user;
  const accountReady = ready && (user
    ? owner === user.uid && !guestSession
    : !owner && !loadedUid);
  // Preserve sign-in links from receipts on fresh devices. A returning Stripe
  // guest needs to stay here while GuestPurchaseReturn verifies the payment.
  const needsAccount = guest && !guestSession && !inClass && !community;
  const purchaseReturn = params.get("success") === "true" && !!params.get("session_id");
  useEffect(() => {
    if (accountReady && needsAccount && !purchaseReturn) router.replace(signupDestination);
  }, [accountReady, needsAccount, purchaseReturn, signupDestination, router]);

  const showPersonal = accountReady && !needsAccount;
  const isPremium = inClass || (accountReady && !guest && paid);
  const preview = guest && !inClass;
  // Include the viewer in the memo key even if two accounts switch in one render.
  const viewer = showPersonal && !community ? user ?? "guest" : null;
  const rows = useMemo((): QuestionWithPerformance[] => {
    if (!viewer || !questions.length) return [];
    const progress = new Map(getPerformance(stateCode).map(p => [p.questionId, p]));
    return questions.flatMap(question => {
      const perf = progress.get(question.questionId);
      // Only show a guest questions they have already seen. An empty history
      // should send them back to practice, never offer to sell empty rows.
      if (preview && !perf?.timesAnswered) return [];
      return [{
        question,
        timesAnswered: perf?.timesAnswered ?? 0,
        correct: perf?.timesCorrect ?? 0,
        wrong: perf?.timesWrong ?? 0,
        accuracy: perf?.accuracy ?? 0,
      }];
    });
  }, [viewer, preview, getPerformance, stateCode, questions]);
  return { user, guest, loadFailed, showPersonal, isPremium, preview, rows };
}
