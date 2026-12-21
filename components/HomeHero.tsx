"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { LandingTryQuestion } from "@/components/exam/LandingTryQuestion";
import type { LandingTryQuestion as TryQuestion } from "@/lib/landingTryQuestion";
import type { Language } from "@/i18n";
import { DMV_ROUTES } from "@/lib/examRoutes";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/contexts/LanguageContext";
import { hasStartedExam, useExamStarted } from "@/hooks/useExamStarted";
import { DMV_RESUME_SCRIPT } from "@/lib/landingResume";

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

function StartButton({ heldLabel, offerResume = false }: { heldLabel?: string | null; offerResume?: boolean }) {
  const { hasSession, onStart } = useHomeCta();
  const { t } = useTranslation();
  const label = heldLabel ?? (hasSession ? t("common.goToDashboard") : t("common.startPracticing"));
  return (
    <Button asChild className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 px-8 py-6 text-lg rounded-full">
      <Link href={DMV_ROUTES.dashboard} onClick={onStart} prefetch={true}>
        {offerResume ? <>
          <span className="landing-start-label">{label}</span>
          <span className="landing-resume-label">{t("common.goToDashboard")}</span>
        </> : label}
      </Link>
    </Button>
  );
}

export function HomeHero({ questions }: { questions: Partial<Record<Language, TryQuestion>> }) {
  const { t, language } = useTranslation();
  const { hasSession } = useHomeCta();
  const { user, loading } = useAuth();
  const selectedState = useStore((s) => s.selectedState);
  const markExamStarted = useStore((s) => s.markExamStarted);
  const [heldLabel, setHeldLabel] = useState<string | null>(null);
  const lang = questions[language] ? language : "en";
  const q = questions[lang];
  const hold = () => {
    setHeldLabel((label) => label ?? (hasSession ? t("common.goToDashboard") : t("common.startPracticing")));
    markExamStarted("dmv");
  };

  // A returning DMV visitor (guest or account that picked a state or answered
  // the card) gets only "Go to Dashboard". The server HTML always has the
  // card, so a pre-paint script (lib/landingResume.ts) marks returning
  // visitors and globals.css hides the card and swaps the label before
  // hydration, as on the registry landings (ExamLandingHeroClient.tsx).
  const returning = hasSession && heldLabel === null;
  const marker = useRef<HTMLScriptElement>(null);
  // Keep the mark right after hydration or a client-side move here, where
  // the inline script does not run.
  useLayoutEffect(() => {
    if (!q || returning || !marker.current) return;
    const saved = useStore.getState();
    const session = user || saved.isGuest || (loading && saved.userId);
    marker.current.toggleAttribute("data-resume", heldLabel === null && !!session && hasStartedExam(saved, "dmv"));
  });
  const subtitle = (
    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
      {t("landing.heroSubtitle")}
    </p>
  );

  if (!q || returning) {
    return (
      <>
        {subtitle}
        <div className="landing-try-start flex flex-col items-center gap-3"><StartButton heldLabel={heldLabel} /></div>
      </>
    );
  }

  return (
    <>
      <script
        ref={marker}
        suppressHydrationWarning
        data-try-first=""
        dangerouslySetInnerHTML={{ __html: DMV_RESUME_SCRIPT }}
      />
      {subtitle}
      <div className="landing-try-start flex flex-col items-center gap-3"><StartButton heldLabel={heldLabel} offerResume /></div>
      <LandingTryQuestion
        key={lang}
        q={{ ...q, practiceHref: selectedState ? DMV_ROUTES.training(1) : DMV_ROUTES.dashboard }}
        lang={lang}
        // The card's language is the page's (English when the visitor's own
        // is not a DMV language): answering it must not change theirs.
        switchLanguage={false}
        onAnswer={hold}
      />
    </>
  );
}

export function HomeCTA() {
  return <StartButton />;
}
