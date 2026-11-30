"use client";

import { LandingTryQuestion } from "@/components/exam/LandingTryQuestion";
import type { LandingTryQuestion as TryQuestion } from "@/lib/landingTryQuestion";
import { DMV_ROUTES } from "@/lib/examRoutes";
import { useStore } from "@/store/useStore";

/**
 * The try card on a DMV state landing: one of this state's own questions
 * (lib/dmvLandingTryQuestion.ts). The answer counts in Set 1 only for a
 * visitor practising this state, or one with no state yet, whose state
 * becomes this one (picking a first state keeps their progress). Someone
 * practising another state sees the result, but their own set is untouched.
 */
export function DmvStateTry({ q, stateCode }: { q: TryQuestion; stateCode: string }) {
  const selectedState = useStore((s) => s.selectedState);
  const setSelectedState = useStore((s) => s.setSelectedState);
  const markExamStarted = useStore((s) => s.markExamStarted);
  const ours = !selectedState || selectedState === stateCode;
  const onAnswer = () => {
    if (!ours) return false;
    if (!useStore.getState().selectedState) setSelectedState(stateCode);
    markExamStarted("dmv");
  };
  return (
    <LandingTryQuestion
      q={{ ...q, practiceHref: ours ? DMV_ROUTES.training(1) : `${DMV_ROUTES.dashboard}?state=${stateCode}` }}
      lang="en"
      switchLanguage={false}
      onAnswer={onAnswer}
    />
  );
}
