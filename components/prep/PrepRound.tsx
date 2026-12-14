"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { TrainingCard } from "@/components/TrainingCard";
import { shuffleQuestionOptions } from "@/lib/shuffleOptions";
import { createT, type Language } from "@/i18n";
import type { Question } from "@/types";
import type { PrepItem } from "@/lib/prepPool";
import { prepCopy } from "@/lib/prepCopy";

const PrepQuestionV2 = dynamic(() => import("./PrepQuestionV2"));

function StandardQuestion({ examId, question, onNext }: {
  examId: string;
  question: Question;
  onNext: (ok: boolean) => void;
}) {
  const [shown] = useState(() => shuffleQuestionOptions(question));
  const [answer, setAnswer] = useState<string | null>(null);
  return <TrainingCard question={shown} reportExamId={examId} selectedAnswer={answer}
    onAnswerSelect={setAnswer} onNext={() => onNext(answer === shown.correctAnswer)} />;
}

export default function PrepRound({ examId, lang, round, unlock, exit }: {
  examId: string;
  lang: Language;
  round: { questions: PrepItem[]; total: number; rates: ReadonlyMap<string, number> };
  unlock?: () => void;
  exit: () => void;
}) {
  const t = createT(lang);
  const copy = prepCopy[lang];
  const [questions, setQuestions] = useState(round.questions);
  const [results, setResults] = useState<boolean[]>([]);
  const headline = useRef<HTMLParagraphElement>(null);
  const current = questions[results.length];
  const errorRate = current && round.rates.get(current.id);
  const missed = questions.filter((_, i) => results[i] === false);
  const next = (correct: boolean) => setResults([...results, correct]);
  useEffect(() => {
    headline.current?.scrollIntoView({ block: "nearest" });
    if (!current) headline.current?.focus({ preventScroll: true });
  }, [current]);

  return (
    <div>
      <p ref={headline} tabIndex={-1} aria-live="polite" className="mb-3 scroll-mt-24 text-sm font-bold text-brand-dark">
        {current
          ? (results.length + 1) + " / " + questions.length
          : (questions.length - missed.length) + " / " + questions.length + " " + t("results.correctLabel")}
      </p>
      {errorRate !== undefined && (
        <p className="mb-3 text-xs font-semibold text-red-600 dark:text-red-400">
          {errorRate}% {t("dashboard.dailyMissedGetWrong")}
        </p>
      )}
      {current ? (
        current.kind === "standard"
          ? <StandardQuestion key={current.id} examId={examId} question={current.question} onNext={next} />
          : <PrepQuestionV2 key={current.id} examId={examId} question={current.question} onNext={next} />
      ) : (
        <div className="space-y-2">
          {unlock && round.total > round.questions.length && (
            <button type="button" onClick={unlock} className="w-full rounded-xl bg-brand p-3 text-sm font-bold text-brand-foreground hover:bg-brand-hover">
              {t("common.unlockWithPremium")} · {round.total} {copy.questions}
            </button>
          )}
          {missed.length > 0 && (
            <button type="button" className="w-full rounded-xl border p-3 text-sm font-bold"
              onClick={() => { setQuestions(missed); setResults([]); }}>
              {copy.retry} ({missed.length})
            </button>
          )}
          <button type="button" onClick={exit} className="w-full rounded-xl p-3 text-sm font-semibold hover:underline">
            {t("common.back")} · {t("stats.commonMistakes")}
          </button>
        </div>
      )}
    </div>
  );
}
