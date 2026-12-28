"use client";
import type { Language } from "@/i18n";
import { useTranslation } from "@/contexts/LanguageContext";

import { isValidElement, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { QuizOption } from "@/components/question/QuizOption";
import { isEcgStripQuestion } from "@/lib/signImages";

// Counts are attached to individual options in the teacher's answer breakdown.
const pickedCount: Record<Language, (n: number) => string> = {
  en: (n) => `${n} picked`,
  es: (n) => `Selecciones: ${n}`,
  vi: (n) => `${n} lượt chọn`,
  ko: (n) => `${n}명 선택`,
  zh: (n) => `${n} 人选择`,
  de: (n) => `${n} Mal gewählt`,
  fr: (n) => `Choisie ${n} fois`,
  it: (n) => `Scelte: ${n}`,
  pl: (n) => `Wybrano: ${n}`,
  nl: (n) => `${n}× gekozen`,
  pt: (n) => `Escolhas: ${n}`,
  sv: (n) => `${n} valde`,
  da: (n) => `${n} valgte`,
  ja: (n) => `${n}人が選択`,
  nb: (n) => `${n} valgte`,
  fi: (n) => `Valintoja: ${n}`,
  hu: (n) => `Választások: ${n}`,
  ro: (n) => `Alegeri: ${n}`,
  el: (n) => `Επιλογές: ${n}`,
};

export interface QuizRowFooterState {
  // true once the user has picked an option (or immediately when the
  // question has no option data and the answer is shown directly)
  answered: boolean;
  correct: boolean;
}

// The expandable quiz strip introduced by the dashboard daily quiz: a
// collapsed row with a stat chip + question + chevron that unfolds into the
// four answer options; picking one resolves green/red. Shared by the daily
// quiz, Your Stats, and Community Wrong Questions so they all feel the same.
export function QuizRow({
  chipValue,
  chipLabel,
  chipColorClass = "text-red-500 dark:text-red-400",
  question,
  options,
  correctAnswer,
  subtitle,
  onAnswer,
  renderFooter,
  className,
  initialAnswer,
  revealAnswer,
  optionPicks,
  media,
  expanded: controlledExpanded,
  onToggleExpanded,
}: {
  chipValue: string;
  chipLabel: string;
  chipColorClass?: string;
  question: string;
  options: string[];
  correctAnswer: string;
  subtitle?: React.ReactNode;
  onAnswer?: (correct: boolean) => void;
  renderFooter?: (state: QuizRowFooterState) => React.ReactNode;
  className?: string;
  // Pre-seeds the picked option so a review row shows its resolved state
  // immediately on expand, without requiring the user to answer again.
  initialAnswer?: string;
  // Shows the right answer marked and nothing picked, for review rows where
  // the viewer did not answer (the teacher's class page).
  revealAnswer?: boolean;
  // With revealAnswer: how many times each wrong option was picked, in
  // option order. Picked wrong options show red with their count.
  optionPicks?: number[];
  // Optional slot (e.g. a road-sign image) rendered next to the question text.
  media?: React.ReactNode;
  // Omit to let the row manage its own open/closed state (daily quiz, stats,
  // community). Pass both to drive it externally (results Expand All/Collapse All).
  expanded?: boolean;
  onToggleExpanded?: () => void;
}) {
  const { t, language } = useTranslation();
  const [internalExpanded, setInternalExpanded] = useState(false);
  const expanded = controlledExpanded ?? internalExpanded;
  const initialPickedIndex = initialAnswer ? options.indexOf(initialAnswer) : -1;
  const [picked, setPicked] = useState<number | null>(
    initialPickedIndex >= 0 ? initialPickedIndex : null
  );

  const hasOptions = options.length > 0;
  const answered = picked !== null || !!revealAnswer;
  const pickedCorrect = picked !== null && options[picked] === correctAnswer;

  const toggle = () => (onToggleExpanded ? onToggleExpanded() : setInternalExpanded((e) => !e));

  const pickOption = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    onAnswer?.(options[idx] === correctAnswer);
  };

  // A rhythm strip is too wide for the header row, and its Enlarge button cannot sit inside a
  // button, so it goes at the top of the open panel.
  const wideMedia = isValidElement<{ questionId?: string }>(media) && isEcgStripQuestion(media.props.questionId);

  return (
    <QuizRowFrame
      chipValue={chipValue}
      chipLabel={chipLabel}
      chipColorClass={chipColorClass}
      question={question}
      subtitle={subtitle}
      media={wideMedia ? undefined : media}
      className={className}
      expanded={expanded}
      toggle={toggle}
      belowPanel={
        <div role="status" aria-atomic="true" className="sr-only">
          {picked !== null ? `${pickedCorrect ? t("trainingCard.correct") : t("trainingCard.incorrect")} ${correctAnswer}` : ""}
        </div>
      }
    >
      {wideMedia && <div className="pb-2">{media}</div>}
      {hasOptions ? (
        options.map((opt, idx) => {
          const isCorrect = opt === correctAnswer;
          const pickCount = isCorrect ? 0 : optionPicks?.[idx] ?? 0;
          return (
            <QuizOption
              key={idx}
              index={idx}
              expanded={expanded}
              answered={answered}
              isCorrect={isCorrect}
              isPicked={picked === idx}
              pickLabel={pickCount > 0 ? pickedCount[language](pickCount) : undefined}
              onPick={() => pickOption(idx)}
              srLabel={isCorrect ? (picked !== null ? t("trainingCard.correct") : t("stats.correctAnswer")) : picked === idx ? t("trainingCard.incorrect") : ""}
            >
              {opt}
            </QuizOption>
          );
        })
      ) : (
        // No option data, so show the answer.
        <p className="text-sm font-medium text-green-700 dark:text-green-300 leading-snug flex items-start gap-1.5">
          <Check className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={3} aria-hidden="true" />
          <span>{correctAnswer}</span>
        </p>
      )}

      {renderFooter?.({ answered: answered || !hasOptions, correct: pickedCorrect })}
    </QuizRowFrame>
  );
}

/** Shared expandable card. Keep interactive controls outside the header button. */
export function QuizRowFrame({
  chipValue, chipLabel, chipColorClass, question, subtitle, media, className,
  expanded, toggle, clamp, children, belowPanel,
}: {
  chipValue: string;
  chipLabel: string;
  chipColorClass: string;
  question: React.ReactNode;
  subtitle?: React.ReactNode;
  media?: React.ReactNode;
  className?: string;
  expanded: boolean;
  toggle: () => void;
  clamp?: boolean;
  children: React.ReactNode;
  belowPanel?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 hover:shadow-md transition-shadow ${className ?? ""}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="flex items-center gap-4 cursor-pointer"
        aria-expanded={expanded}
      >
        <div className="shrink-0 text-center min-w-[3rem]">
          <div className={`text-base font-bold tabular-nums leading-none ${chipColorClass}`}>
            {chipValue}
          </div>
          <div className="text-[9px] uppercase tracking-wide text-gray-500 dark:text-gray-400 mt-0.5 whitespace-nowrap">
            {chipLabel}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div
            className={`text-sm leading-snug font-medium text-gray-900 dark:text-gray-50 ${expanded && !clamp ? "" : "line-clamp-2"}`}
          >
            {question}
          </div>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        {media && <div className="shrink-0">{media}</div>}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-gray-500 dark:text-gray-400 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Expanding quiz panel */}
      <div
        inert={!expanded}
        aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          expanded ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-3 space-y-1.5">
            {children}
          </div>
        </div>
      </div>
      {belowPanel}
    </div>
  );
}
