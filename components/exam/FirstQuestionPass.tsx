"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Stamp } from "@/components/dashboard/ProgressCard";
import { createT, type Language } from "@/i18n";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";
import { useStore } from "@/store/useStore";
import { useV2Store } from "@/store/useV2Store";

// The same stamp introduces green on the landing and on the first visit to
// this exam's dashboard. It never adds a step to the exam or changes a score.
export const practiceCopy: Record<Language, { first: string; rule: string; free: string }> = {
  en: { first: "First question", rule: "Get every question in a set right to turn it green.", free: "Your free practice" },
  es: { first: "Primera pregunta", rule: "Acierta todas las preguntas de un bloque para que se ponga verde.", free: "Práctica gratuita" },
  vi: { first: "Câu hỏi đầu tiên", rule: "Trả lời đúng mọi câu trong một bộ để chuyển bộ đó sang màu xanh lá.", free: "Luyện tập miễn phí" },
  ko: { first: "첫 문제", rule: "한 세트의 모든 문제를 맞히면 초록색으로 바뀝니다.", free: "무료 연습" },
  zh: { first: "第一题", rule: "答对一组中的所有题目，该组就会变成绿色。", free: "免费练习" },
  de: { first: "Erste Frage", rule: "Beantworte alle Fragen einer Einheit richtig, damit sie grün wird.", free: "Kostenlos üben" },
  fr: { first: "Première question", rule: "Répondez correctement à toutes les questions pour que la série passe au vert.", free: "Entraînement gratuit" },
  it: { first: "Prima domanda", rule: "Rispondi bene a tutte le domande di una serie per farla diventare verde.", free: "Esercizi gratuiti" },
  pl: { first: "Pierwsze pytanie", rule: "Odpowiedz poprawnie na wszystkie pytania w zestawie, aby zmienił kolor na zielony.", free: "Bezpłatne ćwiczenia" },
  nl: { first: "Eerste vraag", rule: "Beantwoord alle vragen in een reeks goed om die groen te maken.", free: "Gratis oefenen" },
  pt: { first: "Primeira pergunta", rule: "Acerte todas as perguntas de uma série para que fique verde.", free: "Prática gratuita" },
  sv: { first: "Första frågan", rule: "Svara rätt på alla frågor i en del så blir den grön.", free: "Gratis övning" },
  da: { first: "Første spørgsmål", rule: "Svar rigtigt på alle spørgsmål i et sæt, så bliver det grønt.", free: "Gratis øvelser" },
  ja: { first: "最初の問題", rule: "セット内の全問に正解すると、そのセットが緑色になります。", free: "無料の練習問題" },
  nb: { first: "Første spørsmål", rule: "Svar riktig på alle spørsmålene i et sett for å gjøre det grønt.", free: "Gratis øving" },
  fi: { first: "Ensimmäinen kysymys", rule: "Vastaa sarjan kaikkiin kysymyksiin oikein, niin sarja muuttuu vihreäksi.", free: "Ilmainen harjoittelu" },
  hu: { first: "Első kérdés", rule: "Ha egy sorozat minden kérdésére jól válaszolsz, a sorozat zöldre vált.", free: "Ingyenes gyakorlás" },
  ro: { first: "Prima întrebare", rule: "Răspunde corect la toate întrebările dintr-un set pentru ca acesta să devină verde.", free: "Exerciții gratuite" },
  el: { first: "Πρώτη ερώτηση", rule: "Απάντησε σωστά σε όλες τις ερωτήσεις ενός σετ για να γίνει πράσινο.", free: "Δωρεάν εξάσκηση" },
};

export function FirstQuestionPass({ lang }: { lang: Language }) {
  const copy = practiceCopy[lang];
  return (
    <div className="rounded-xl border border-green-200 dark:border-green-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 px-3.5 py-3">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
          <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
        </span>
        <span className="flex-1 text-sm font-semibold text-green-900 dark:text-green-200">{copy.first}</span>
        <Stamp label={createT(lang)("dashboard.stampPassed")} color="green" />
      </div>
      <p className="mt-1.5 text-sm text-green-800 dark:text-green-200">{copy.rule}</p>
    </div>
  );
}

const HINT = "tigertest-first-question-pass";

// A same-tab handoff only. A dashboard opened directly, another exam, or
// progress cleared before the visit cannot earn a pass from the hint alone.
export function rememberFirstPass(q: LandingTryQuestion) {
  try {
    sessionStorage.setItem(HINT, JSON.stringify({
      exam: q.examId, step: q.v2?.drillKey ?? q.setId, question: q.questionId,
    }));
  } catch { /* Keep practice available when storage is blocked. */ }
}

export function DashboardFirstPass({ examId, lang }: { examId: string; lang: Language }) {
  const [shown, setShown] = useState<string>();
  useEffect(() => {
    try {
      const hint = JSON.parse(sessionStorage.getItem(HINT) || "null");
      if (hint?.exam !== examId) return;
      sessionStorage.removeItem(HINT);
      const step = typeof hint.step === "number" ? useStore.getState().trainingSets[hint.step]
        : useV2Store.getState().drills[hint.step];
      if (step?.masteredIds.includes(hint.question)) setShown(examId);
    } catch { /* The saved progress is still visible in the regular rows. */ }
  }, [examId]);
  return shown === examId ? <div className="mb-4" role="status"><FirstQuestionPass lang={lang} /></div> : null;
}
