"use client";

// The DMV row wraps QuestionView so every v2 format can be re-answered.
// Single choice checks immediately. Other formats wait for Check.
// Practice here never changes progress.

import { useId, useState, type ReactNode } from "react";
import { QuizRowFrame } from "@/components/QuizRow";
import { RichText } from "./RichText";
import type { AnswerValue, QuestionV2 } from "@/lib/v2/types";
import { getStimulus } from "@/lib/v2/bank";
import { isComplete, isCorrect } from "@/lib/v2/grading";
import { QuestionView, questionTextLang } from "./QuestionView";
import { useV2Ui } from "@/lib/v2/ui";
import type { StatsChip } from "@/components/stats/StatsParts";

export function V2StatsRow({ examId, question, chip, community = false, subtitle, footer, onAnswer }: {
  examId: string;
  question: QuestionV2;
  chip: StatsChip;
  community?: boolean;
  subtitle?: ReactNode;
  footer?: ReactNode;
  onAnswer?: (correct: boolean) => void;
}) {
  const { results: t, runner } = useV2Ui();
  const stemId = useId();
  const [expanded, setExpanded] = useState(false);
  const [answer, setAnswer] = useState<AnswerValue | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const order = (question.options ?? []).map((_, k) => k);

  const check = (value: AnswerValue | undefined) => {
    if (revealed || !isComplete(question, value)) return;
    setRevealed(true);
    onAnswer?.(isCorrect(question, value));
  };

  // Blanks and tappable phrases must stay inside QuestionView, outside the toggle.
  const inlineInput = question.format === "cloze" || question.format === "highlight";
  let title: ReactNode = plainStem(question);
  if (community && expanded) {
    if (inlineInput) title = question.format === "cloze" ? runner.clozeHint : runner.highlightHint;
    else title = <div id={stemId} className="break-words overflow-x-auto"><RichText lang={questionTextLang(question)} text={question.stem} className="!leading-[inherit]" /></div>;
  }

  return (
    <QuizRowFrame
      chipValue={chip.value}
      chipLabel={chip.label}
      chipColorClass={chip.color}
      question={title}
      subtitle={subtitle}
      expanded={expanded}
      toggle={() => setExpanded(e => !e)}
      clamp={!community}
      belowPanel={!community && footer && <div className="pt-1 px-1">{footer}</div>}
    >
      {expanded && (
        <>
          <QuestionView
            question={question}
            stimulus={getStimulus(examId, question)}
            optionOrder={order}
            answer={answer}
            onAnswer={(value) => {
              if (revealed) return;
              setAnswer(value);
              if (question.format === "single") check(value);
            }}
            reveal={revealed}
            layout="stack"
            compact
            quizRow={community ? { stemId: inlineInput ? undefined : stemId, footer } : undefined}
          />
          {question.format !== "single" && !revealed && (
            <button
              type="button"
              onClick={() => check(answer)}
              disabled={!isComplete(question, answer)}
              className="v2-tap mt-3 w-full rounded-xl bg-brand text-sm font-bold text-white disabled:opacity-40"
            >
              {t.check}
            </button>
          )}
          {revealed && (
            <button
              type="button"
              onClick={() => {
                setAnswer(undefined);
                setRevealed(false);
              }}
              className="mt-2 text-xs font-semibold text-brand-dark hover:underline"
            >
              {t.tryAgain}
            </button>
          )}
        </>
      )}
    </QuizRowFrame>
  );
}

/** A one-line preview (its own passage when it has one, since stems like "Which choice completes the text" repeat), markup, KaTeX dollars and slots stripped. */
export function plainStem(q: QuestionV2): string {
  return (q.passage || q.stem || "")
    .replace(/\{\{([^}]*)\}\}/g, "$1")
    .replace(/\[\[\d+\]\]/g, "___")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*\*?([^*]+)\*\*?/g, "$1")
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
