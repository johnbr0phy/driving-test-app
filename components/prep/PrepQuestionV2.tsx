"use client";

import { useState } from "react";
import { QuestionView } from "@/components/v2/QuestionView";
import { NextButton } from "@/components/question/NextButton";
import { ReportExamQuestion } from "@/components/ReportExamQuestion";
import { getStimulus } from "@/lib/v2/bank";
import { isComplete, isCorrect } from "@/lib/v2/grading";
import { optionOrderFor } from "@/lib/v2/session";
import type { AnswerValue, QuestionV2 } from "@/lib/v2/types";
import { useV2Ui } from "@/lib/v2/ui";

export default function PrepQuestionV2({ examId, question, onNext }: {
  examId: string;
  question: QuestionV2;
  onNext: (ok: boolean) => void;
}) {
  const t = useV2Ui().drill;
  const [order] = useState(() => optionOrderFor(question));
  const [answer, setAnswer] = useState<AnswerValue>();
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="rounded-xl border bg-white p-4 dark:bg-gray-900">
      <QuestionView
        question={question}
        stimulus={getStimulus(examId, question)}
        optionOrder={order}
        answer={answer}
        onAnswer={value => {
          if (revealed) return;
          setAnswer(value);
          if (question.format === "single") setRevealed(true);
        }}
        focusOnChange
        reveal={revealed}
        disabled={revealed}
        layout="stack"
        actions={<NextButton onClick={() => onNext(isCorrect(question, answer))}>{t.nextQuestion}</NextButton>}
        footer={<ReportExamQuestion examId={examId} questionId={question.id} />}
      />
      {!revealed && question.format !== "single" && (
        <button type="button" disabled={!isComplete(question, answer)} onClick={() => setRevealed(true)}
          className="mt-4 w-full rounded-xl bg-brand p-3 font-semibold text-brand-foreground disabled:opacity-40">
          {t.check}
        </button>
      )}
    </div>
  );
}
