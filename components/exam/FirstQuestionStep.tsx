"use client";

import { useEffect, useState } from "react";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import type { TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";
import { dashboardProgress, hasOpenerAttempt, type FirstQuestionCredit as Opener, type FirstQuestionProgress as Progress } from "@/lib/firstQuestionCredit";

const practiceCopy: Record<TestLanguage, { first: string; cost: string }> = {
  en: { first: "Answer your first question", cost: "Free" },
  es: { first: "Responde tu primera pregunta", cost: "Gratis" },
  vi: { first: "Trả lời câu hỏi đầu tiên", cost: "Miễn phí" },
  ko: { first: "첫 문제에 답하기", cost: "무료" },
  ru: { first: "Ответьте на первый вопрос", cost: "Бесплатно" },
  ar: { first: "أجب عن السؤال الأول", cost: "مجانا" },
  bn: { first: "প্রথম প্রশ্নের উত্তর দিন", cost: "বিনামূল্যে" },
  zh: { first: "回答第一道题", cost: "免费" },
  de: { first: "Beantworte deine erste Frage", cost: "Kostenlos" },
  fr: { first: "Réponds à ta première question", cost: "Gratuit" },
  it: { first: "Rispondi alla prima domanda", cost: "Gratis" },
  pl: { first: "Odpowiedz na pierwsze pytanie", cost: "Bezpłatnie" },
  nl: { first: "Beantwoord je eerste vraag", cost: "Gratis" },
  pt: { first: "Responda à primeira pergunta", cost: "Grátis" },
  sv: { first: "Svara på din första fråga", cost: "Gratis" },
  da: { first: "Besvar dit første spørgsmål", cost: "Gratis" },
  ja: { first: "最初の問題に答える", cost: "無料" },
  nb: { first: "Svar på ditt første spørsmål", cost: "Gratis" },
  fi: { first: "Vastaa ensimmäiseen kysymykseen", cost: "Maksuton" },
  hu: { first: "Válaszolj az első kérdésre", cost: "Ingyenes" },
  ro: { first: "Răspunde la prima întrebare", cost: "Gratuit" },
  el: { first: "Απάντησε στην πρώτη ερώτηση", cost: "Δωρεάν" },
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
  const copy = practiceCopy[lang];
  return (
    <ProgressCard
      stepNumber={1}
      title={copy.first}
      subtitle={`1/1 ${t("testCard.answered")} · ${copy.cost}`}
      completed
      stamp={{ label: t("testCard.done"), color: "green" }}
    />
  );
}
