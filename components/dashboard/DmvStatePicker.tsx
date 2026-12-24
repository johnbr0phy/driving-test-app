"use client";

// The DMV state choice, on the dashboard itself (it used to be its own
// onboarding page and the first step of signup). Same shape as the exam
// families' picker (components/exam/ExamStatePicker.tsx), down to the card's
// classes: a prompt card at the top until a state is chosen, then one line in
// the hero with a Change control.
// Unlike an exam family, switching DMV states deletes the current state's
// progress (setSelectedState), so Change asks first when there is any.

import { useEffect, useRef, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/contexts/LanguageContext";
import { states } from "@/data/states";
import { trackStateSelected } from "@/lib/analytics";
import { trackFunnelStep } from "@/lib/funnel";
import type { Language } from "@/i18n";
import { TestLanguageSettings } from "@/components/TestLanguageChoice";

// The visitor's state from IP geolocation (/api/geo). The DMV dashboard sets
// it for anyone with no state yet, as if they had chosen it; Change switches
// it (free until they have progress). `done` once the lookup has answered,
// so the picker only shows when there is no guess.
export function useSuggestedState(active: boolean): { state: string | null; done: boolean } {
  const [result, setResult] = useState<{ state: string | null; done: boolean }>({ state: null, done: false });
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { state?: string } | null) => {
        const code = d?.state && states.some((s) => s.code === d.state) ? d.state : null;
        if (!cancelled) setResult({ state: code, done: true });
      })
      .catch(() => {
        if (!cancelled) setResult({ state: null, done: true });
      });
    return () => {
      cancelled = true;
    };
  }, [active]);
  return result;
}

/** The hero's Change control: plain text and a chevron, like the one in TestSettingsLine, with no box behind it. */
export const CHANGE_TRIGGER =
  "w-auto h-auto px-0 py-1 -my-1 border-none bg-transparent shadow-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-brand text-brand-dark font-medium text-xs gap-1 flex-shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:opacity-100";

function useDmvStateChoice() {
  const { t } = useTranslation();
  const selectedState = useStore((state) => state.selectedState);
  const setSelectedState = useStore((state) => state.setSelectedState);
  const hasProgress = useStore(
    (state) => state.training.totalCorrectAllTime > 0 || state.completedTests.some((c) => c.state === state.selectedState)
  );
  const choose = (code: string) => {
    if (code === selectedState) return;
    if (selectedState && hasProgress && !window.confirm(t("settings.switchStateWarning"))) return;
    setSelectedState(code);
    if (!selectedState) trackStateSelected(code, "picker");
  };
  return { selectedState, choose };
}

/**
 * Top-of-dashboard card while no state is chosen; renders nothing after.
 * `nudge` goes up each time someone taps a step that is still locked: the card
 * scrolls into view, flashes and opens its dropdown, so the tap is never dead.
 */
export function DmvStatePrompt({ nudge = 0 }: { nudge?: number }) {
  const { t } = useTranslation();
  const { selectedState, choose } = useDmvStateChoice();
  const cardRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  // Counted once per signed-out browser; dmv_state is the matching choice.
  useEffect(() => {
    if (!selectedState) trackFunnelStep("dmv_picker");
  }, [selectedState]);
  useEffect(() => {
    if (!nudge) return;
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setFlash(true);
    // Open once the scroll has settled, so the list lines up with the trigger.
    const openTimer = setTimeout(() => setOpen(true), 350);
    const flashTimer = setTimeout(() => setFlash(false), 1200);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(flashTimer);
    };
  }, [nudge]);
  if (selectedState) return null;

  return (
    <div
      ref={cardRef}
      className={`rounded-xl bg-white dark:bg-gray-900 border-2 border-brand p-4 mb-4 transition-shadow duration-300 ${
        flash ? "ring-4 ring-brand-border" : ""
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-1.5 text-lg font-medium text-gray-800 dark:text-gray-100">
        {t("onboarding.takingTestIn") && <span>{t("onboarding.takingTestIn")}</span>}
        <Select onValueChange={choose} open={open} onOpenChange={setOpen}>
          <SelectTrigger
            aria-label={t("signup.selectLocation")}
            className="w-auto inline-flex text-lg font-semibold text-brand-dark border-none bg-transparent shadow-none focus:ring-0 focus:ring-offset-0 px-1 underline decoration-brand-border decoration-2 underline-offset-4 hover:decoration-brand h-auto"
          >
            <SelectValue placeholder={t("onboarding.chooseState")} />
          </SelectTrigger>
          <SelectContent>
            {states.map((s) => (
              <SelectItem key={s.code} value={s.code}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {t("onboarding.takingTestInSuffix") && <span>{t("onboarding.takingTestInSuffix")}</span>}
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{t("onboarding.stateNote")}</p>
    </div>
  );
}

/** One line in the dashboard hero: the chosen state and a Change control. */
/** The question-language part of a dashboard's settings (hooks/useTestLanguage.ts). */
export type TestLanguageSetting = {
  offered: Language[];
  value: Language;
  onChange: (lang: Language) => void;
};

export function DmvStateLine({ language }: { language?: TestLanguageSetting }) {
  const { t } = useTranslation();
  const { selectedState, choose } = useDmvStateChoice();
  const name = states.find((s) => s.code === selectedState)?.name;
  if (!selectedState || !name) return language ? <TestLanguageSettings {...language} /> : null;

  const stateSelect = (trigger: React.ReactNode, triggerClass: string) => (
    <Select onValueChange={choose} value={selectedState}>
      <SelectTrigger aria-label={`${t("common.change")} (${name})`} className={triggerClass}>
        {trigger}
      </SelectTrigger>
      <SelectContent>
        {states.map((s) => (
          <SelectItem key={s.code} value={s.code}>
            {s.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
  const choosesLanguage = !!language && language.offered.length > 1;

  if (choosesLanguage) {
    return (
      <TestLanguageSettings {...language} state={name}>
        {stateSelect(<SelectValue />, "h-9 w-full text-sm")}
      </TestLanguageSettings>
    );
  }

  return (
    <>
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 text-xs">
        <span className="font-semibold text-gray-800 dark:text-gray-100 min-w-0">{name}</span>
        {stateSelect(
          t("common.change"),
          CHANGE_TRIGGER
        )}
      </div>
    </>
  );
}
