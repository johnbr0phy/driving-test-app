"use client";

import { useEffect, useState } from "react";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import type { TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";

export const practiceCopy: Record<TestLanguage, { first: string; cost: string; rule: string }> = {
  en: { first: "Answer your first question", cost: "Free", rule: "Get every question in a set right to turn it green." },
  es: { first: "Responde tu primera pregunta", cost: "Gratis", rule: "Acierta todas las preguntas de un bloque para que se ponga verde." },
  vi: { first: "Trả lời câu hỏi đầu tiên", cost: "Miễn phí", rule: "Trả lời đúng mọi câu trong một bộ để chuyển bộ đó sang màu xanh lá." },
  ko: { first: "첫 문제에 답하기", cost: "무료", rule: "한 세트의 모든 문제를 맞히면 초록색으로 바뀝니다." },
  ru: { first: "Ответьте на первый вопрос", cost: "Бесплатно", rule: "Когда вы правильно ответите на все вопросы раздела, он станет зелёным." },
  bn: { first: "প্রথম প্রশ্নের উত্তর দিন", cost: "বিনামূল্যে", rule: "সেটের সব প্রশ্নের সঠিক উত্তর দিলে সেটটি সবুজ হবে।" },
  zh: { first: "回答第一道题", cost: "免费", rule: "答对一组中的所有题目，该组就会变成绿色。" },
  de: { first: "Beantworte deine erste Frage", cost: "Kostenlos", rule: "Beantworte alle Fragen einer Einheit richtig, damit sie grün wird." },
  fr: { first: "Réponds à ta première question", cost: "Gratuit", rule: "Répondez correctement à toutes les questions pour que la série passe au vert." },
  it: { first: "Rispondi alla prima domanda", cost: "Gratis", rule: "Rispondi bene a tutte le domande di una serie per farla diventare verde." },
  pl: { first: "Odpowiedz na pierwsze pytanie", cost: "Bezpłatnie", rule: "Odpowiedz poprawnie na wszystkie pytania w zestawie, aby zmienił kolor na zielony." },
  nl: { first: "Beantwoord je eerste vraag", cost: "Gratis", rule: "Beantwoord alle vragen in een reeks goed om die groen te maken." },
  pt: { first: "Responda à primeira pergunta", cost: "Grátis", rule: "Acerte todas as perguntas de uma série para que fique verde." },
  sv: { first: "Svara på din första fråga", cost: "Gratis", rule: "Svara rätt på alla frågor i en del så blir den grön." },
  da: { first: "Besvar dit første spørgsmål", cost: "Gratis", rule: "Svar rigtigt på alle spørgsmål i et sæt, så bliver det grønt." },
  ja: { first: "最初の問題に答える", cost: "無料", rule: "セット内の全問に正解すると、そのセットが緑色になります。" },
  nb: { first: "Svar på ditt første spørsmål", cost: "Gratis", rule: "Svar riktig på alle spørsmålene i et sett for å gjøre det grønt." },
  fi: { first: "Vastaa ensimmäiseen kysymykseen", cost: "Maksuton", rule: "Vastaa sarjan kaikkiin kysymyksiin oikein, niin sarja muuttuu vihreäksi." },
  hu: { first: "Válaszolj az első kérdésre", cost: "Ingyenes", rule: "Ha egy sorozat minden kérdésére jól válaszolsz, a sorozat zöldre vált." },
  ro: { first: "Răspunde la prima întrebare", cost: "Gratuit", rule: "Răspunde corect la toate întrebările dintr-un set pentru ca acesta să devină verde." },
  el: { first: "Απάντησε στην πρώτη ερώτηση", cost: "Δωρεάν", rule: "Απάντησε σωστά σε όλες τις ερωτήσεις ενός σετ για να γίνει πράσινο." },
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
