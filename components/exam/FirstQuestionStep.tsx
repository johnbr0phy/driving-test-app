"use client";

import { useEffect, useState } from "react";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import type { TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";
import { dashboardProgress, hasOpenerAttempt, type FirstQuestionCredit as Opener, type FirstQuestionProgress as Progress } from "@/lib/firstQuestionCredit";

const practiceCopy: Record<TestLanguage, string> = {
  en: "Answer your first question",
  es: "Responde tu primera pregunta",
  vi: "Trả lời câu hỏi đầu tiên",
  ko: "첫 문제에 답하기",
  ru: "Ответьте на первый вопрос",
  ar: "أجب عن السؤال الأول",
  bn: "প্রথম প্রশ্নের উত্তর দিন",
  zh: "回答第一道题",
  de: "Beantworte deine erste Frage",
  fr: "Réponds à ta première question",
  it: "Rispondi alla prima domanda",
  pl: "Odpowiedz na pierwsze pytanie",
  nl: "Beantwoord je eerste vraag",
  pt: "Responda à primeira pergunta",
  sv: "Svara på din första fråga",
  da: "Besvar dit første spørgsmål",
  ja: "最初の問題に答える",
  nb: "Svar på ditt første spørsmål",
  fi: "Vastaa ensimmäiseen kysymykseen",
  hu: "Válaszolj az első kérdésre",
  ro: "Răspunde la prima întrebare",
  el: "Απάντησε στην πρώτη ερώτηση",
};

// Only the question-first arms (C, then D) record an opener. The reference identifies an answer in the existing
// progress store, never an extra question, a grade or a mastered practice set.
const openerKey = (examId: string) => "tigertest-first-question-1:" + examId;

function readOpener(examId: string): Opener | undefined {
  try {
    const ref = JSON.parse(localStorage.getItem(openerKey(examId)) || "null");
    if (typeof ref?.question === "string" && (typeof ref.step === "string" || typeof ref.step === "number")) return ref;
  } catch { /* No saved opener. */ }
}

// An attempt earns step 1 even when it goes into the retry queue. Always
// verify the current exam's progress so clearing it removes the row as well.
export function dashboardSteps(done: number, total: number, progress: Progress, opener?: Opener) {
  return dashboardProgress(done, total, hasOpenerAttempt(progress, opener));
}

// Promote a legacy browser reference only when the real exam has an attempt
// and the current account is loaded. The synced credit is then independent
// of retry queues, drill restarts and this browser's localStorage.
export function useDashboardSteps(examId: string, done: number, total: number, progress: Progress, credit: Opener | undefined,
  ready: boolean, restore: (examId: string, opener: Opener) => void, hasAttempt?: (opener: Opener) => boolean) {
  const [saved, setSaved] = useState<{ examId: string; opener?: Opener }>();
  useEffect(() => { setSaved({ examId, opener: readOpener(examId) }); }, [examId]);
  const legacy = saved?.examId === examId ? saved.opener : undefined;
  const earned = !!legacy && (hasOpenerAttempt(progress, legacy) || !!hasAttempt?.(legacy));
  useEffect(() => {
    if (!ready || !legacy || (!credit && !earned)) return;
    if (!credit) restore(examId, legacy);
    try { localStorage.removeItem(openerKey(examId)); } catch { /* Optional migration. */ }
    setSaved({ examId });
  }, [credit, earned, examId, legacy, ready, restore]);
  return dashboardProgress(done, total, !!credit || earned);
}

export function FirstQuestionStep({ lang }: { lang: TestLanguage }) {
  const t = createTestT(lang);
  return (
    <ProgressCard
      stepNumber={1}
      title={practiceCopy[lang]}
      subtitle={`1/1 ${t("testCard.answered")}`}
      completed
      stamp={{ label: t("testCard.done"), color: "green" }}
    />
  );
}
