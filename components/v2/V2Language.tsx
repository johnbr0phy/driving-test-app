"use client";

import { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { QuestionProgress } from "@/components/QuestionProgress";
import { useHydration } from "@/hooks/useHydration";
import { useGuidedSpanish } from "@/hooks/useStudyTranslation";
import { v2Language, v2Languages } from "@/lib/v2/languages";
import { sessionKey } from "@/lib/v2/session";
import { studyLanguages } from "@/lib/v2/studyTranslations";
import { V2UiProvider } from "@/lib/v2/ui";
import { useStore } from "@/store/useStore";
import { resultsForExam, useV2Store } from "@/store/useV2Store";

/** Multilingual exams only. The bank loader and all v2 components read the
 * same language from this provider, including a first visit via ?lang=es. */
export function V2Language({ examId, children }: { examId: string; children: React.ReactNode }) {
  const hydrated = useHydration();
  const pathname = usePathname();
  const saved = useStore(s => s.testLanguages?.[examId]);
  const setLanguage = useStore(s => s.setTestLanguage);
  const requested = hydrated ? new URLSearchParams(window.location.search).get("lang") : null;
  const choice = v2Languages({ id: examId }).find(lang => lang === requested);

  // Consume only the language. Keep drill level, checkout and other parameters.
  useEffect(() => {
    if (!choice) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
    if (choice !== saved) setLanguage(examId, choice);
  }, [choice, examId, saved, setLanguage]);

  // Read on entry. Deleting a completed session during the redirect must
  // never trigger a bank reload and create another attempt in its place.
  const attemptLanguage = useMemo(() => {
    const match = pathname.match(/\/test\/(\d+)(\/results)?\/?$/);
    if (!hydrated || !match) return;
    const test = Number(match[1]);
    const { sessions, results } = useV2Store.getState();
    const attempt = match[2]
      ? resultsForExam(results, examId).find(r => r.testNumber === test)
      : sessions[sessionKey(examId, test)];
    return attempt ? attempt.language ?? "en" : undefined;
  }, [hydrated, examId, pathname]);

  const lang = v2Language({ id: examId }, attemptLanguage ?? choice ?? saved);
  // Existing guided classes still open drills in English and can reveal
  // Spanish after choosing an answer. Keep the learner's own pick intact.
  const guided = useGuidedSpanish(examId,
    lang === "es" && pathname.includes("/practice/") && studyLanguages(examId).includes("es"));
  if (guided === null) return <QuestionProgress />;
  const active = guided ? "en" : lang;
  return (
    <V2UiProvider language={active}>
      <div lang={active} dir={active === "ar" ? "rtl" : undefined} className="flex flex-1 flex-col">{children}</div>
    </V2UiProvider>
  );
}
