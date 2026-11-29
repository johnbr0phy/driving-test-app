"use client";

import Link from "next/link";
import { useState } from "react";
import { LandingTryQuestion } from "@/components/exam/LandingTryQuestion";
import type { LandingTryQuestion as TryQuestion } from "@/lib/landingTryQuestion";
import type { Language } from "@/i18n";
import { DMV_ROUTES } from "@/lib/examRoutes";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/contexts/LanguageContext";
import { useExamStarted } from "@/hooks/useExamStarted";

// The DMV dashboard is open to everyone and asks for the state at the top, so
// the CTA always goes straight there, like the exam landings
// (components/exam/ExamLandingHero.tsx). Fresh visitors become guests on the
// way in. "Go to Dashboard" once DMV was started (a state picked or the
// landing question answered):
// being a guest is site-wide, so a guest who only started CDL still gets
// "Start practicing" here.
function useHomeCta() {
  const { user, loading } = useAuth();
  const isGuest = useStore((state) => state.isGuest);
  const startGuestSession = useStore((state) => state.startGuestSession);
  const dmvStarted = useExamStarted("dmv");
  const hasSession = (!!user || isGuest) && dmvStarted;
  const onStart = () => {
    if (!loading && !user && !isGuest) startGuestSession();
  };
  return { hasSession, onStart };
}

function StartButton({ heldLabel }: { heldLabel?: string | null }) {
  const { hasSession, onStart } = useHomeCta();
  const { t } = useTranslation();
  return (
    <Button asChild className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 px-8 py-6 text-lg rounded-full">
      <Link href={DMV_ROUTES.dashboard} onClick={onStart}>
        {heldLabel ?? (hasSession ? t("common.goToDashboard") : t("common.startPracticing"))}
      </Link>
    </Button>
  );
}

export function HomeHero({ questions }: { questions: Partial<Record<Language, TryQuestion>> }) {
  const { t, language } = useTranslation();
  const { hasSession } = useHomeCta();
  const selectedState = useStore((s) => s.selectedState);
  const markExamStarted = useStore((s) => s.markExamStarted);
  const [heldLabel, setHeldLabel] = useState<string | null>(null);
  const lang = questions[language] ? language : "en";
  const q = questions[lang];
  const hold = () => {
    setHeldLabel((label) => label ?? (hasSession ? t("common.goToDashboard") : t("common.startPracticing")));
    markExamStarted("dmv");
  };

  return (
    <>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
        {t("landing.heroSubtitle")}
      </p>

      <StartButton heldLabel={heldLabel} />
      {q && (!hasSession || heldLabel !== null) && (
        <LandingTryQuestion
          key={lang}
          q={{ ...q, practiceHref: selectedState ? DMV_ROUTES.training(1) : DMV_ROUTES.dashboard }}
          lang={lang}
          onAnswer={hold}
        />
      )}
    </>
  );
}

export function HomeCTA() {
  return <StartButton />;
}
