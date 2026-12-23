"use client";

import type { TestLanguage } from "@/i18n";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { examBaseLanguage, getExamVariant } from "@/lib/exams";
import { stateLandingFamily, resolveLandingState } from "@/lib/landingState";
import { isCrawlerBrowser } from "@/lib/botUserAgent";
import { landingStateFromCookie } from "@/lib/landingStateGeo";
import { states } from "@/data/states";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";

const EMPTY_COMPLETED: ReturnType<typeof useStore.getState>["completedTests"] = [];
const EMPTY_CURRENT: ReturnType<typeof useStore.getState>["currentTests"] = {};
const EMPTY_TRAINING: ReturnType<typeof useStore.getState>["trainingSets"] = {};

/** No fetch on the landing critical path. The edge response supplies the
 * state hint and static HTML carries a compact free opener for each state. */
export function useLandingState(examId: string | undefined, lang?: TestLanguage, openers?: Record<string, LandingTryQuestion>) {
  const family = stateLandingFamily(examId);
  const language = lang ?? (family ? examBaseLanguage(family) : "en");
  const { user, loading } = useAuth();
  const hydrated = useHydration();
  const firestoreLoaded = useStore(s => s.firestoreLoaded);
  const saved = useStore(s => family ? s.examStates[family.id] : undefined);
  const completedTests = useStore(s => family ? s.completedTests : EMPTY_COMPLETED);
  const currentTests = useStore(s => family ? s.currentTests : EMPTY_CURRENT);
  const trainingSets = useStore(s => family ? s.trainingSets : EMPTY_TRAINING);
  const enabled = !!family && hydrated && !isCrawlerBrowser();
  const geo = enabled ? landingStateFromCookie(document.cookie) : null;
  const state = enabled ? saved ?? (states.some(s => s.code === geo) ? geo : null) : null;
  const target = family && state
    ? resolveLandingState(family.id, language, { state, question: openers?.[state] ?? null },
      { completedTests, currentTests, trainingSets })
    : undefined;
  const remember = () => {
    if (!family || !state) return;
    const store = useStore.getState();
    if (store.examStates[family.id]) return;
    store.setExamState(family.id, state);
    window.gtag?.("event", "state_selected", {
      state, via: "geo", exam: family.id, covered: !!getExamVariant(family.id, state),
    });
  };
  return { pending: !!family && (!hydrated || loading || (!!user && !firestoreLoaded)), target, remember };
}
