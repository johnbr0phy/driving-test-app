"use client";

import { useEffect, useState } from "react";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import type { TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";

const practiceCopy: Record<TestLanguage, { first: string; cost: string }> = {
  en: { first: "Answer your first question", cost: "Free" },
  es: { first: "Responde tu primera pregunta", cost: "Gratis" },
  vi: { first: "Trả lời câu hỏi đầu tiên", cost: "Miễn phí" },
  ko: { first: "첫 문제에 답하기", cost: "무료" },
  ru: { first: "Ответьте на первый вопрос", cost: "Бесплатно" },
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
type Opener = { step: string | number; question: string };
type Progress = Record<string, { masteredIds: string[]; wrongQueue: string[] }>;
const openerKey = (examId: string) => "tigertest-first-question-1:" + examId;

export function rememberFirstQuestion(q: LandingTryQuestion) {
  try {
    const opener: Opener = { step: q.v2?.drillKey ?? q.setId, question: q.questionId };
    localStorage.setItem(openerKey(q.examId), JSON.stringify(opener));
  } catch { /* Practice still works when storage is blocked. */ }
}

function readOpener(examId: string): Opener | undefined {
  try {
    const ref = JSON.parse(localStorage.getItem(openerKey(examId)) || "null");
    if (typeof ref?.question === "string" && (typeof ref.step === "string" || typeof ref.step === "number")) return ref;
  } catch { /* No saved opener. */ }
}

// An attempt earns step 1 even when it goes into the retry queue. Always
// verify the current exam's progress so clearing it removes the row as well.
export function dashboardSteps(done: number, total: number, progress: Progress, opener?: Opener) {
  const step = opener && progress[opener.step];
  const first = opener && (step?.masteredIds?.includes(opener.question) || step?.wrongQueue?.includes(opener.question)) ? 1 : 0;
  return { first, done: done + first, total: total + first };
}

export function useDashboardSteps(examId: string, done: number, total: number, progress: Progress) {
  const [saved, setSaved] = useState<{ examId: string; opener?: Opener }>();
  useEffect(() => { setSaved({ examId, opener: readOpener(examId) }); }, [examId]);
  return dashboardSteps(done, total, progress, saved?.examId === examId ? saved.opener : undefined);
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
