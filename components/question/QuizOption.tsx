"use client";

import { Check, X } from "lucide-react";

/** DMV choice styling with index-based selection for rich or multi-select items. */
export function QuizOption({
  index, expanded, answered, isCorrect, isPicked, pickLabel, disabled = false, onPick, srLabel, children,
}: {
  index: number;
  expanded: boolean;
  answered: boolean;
  isCorrect: boolean;
  isPicked: boolean;
  pickLabel?: string;
  disabled?: boolean;
  onPick: () => void;
  srLabel?: string;
  children: React.ReactNode;
}) {
  const letter = String.fromCharCode(65 + index);
  const locked = answered || disabled;
  const wrong = answered && !isCorrect && (isPicked || !!pickLabel);
  let optionStyle = "bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200";
  if (answered) {
    if (isCorrect) {
      optionStyle = "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800 text-green-900 dark:text-green-200";
    } else if (wrong) {
      optionStyle = "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300";
    } else {
      optionStyle = "bg-gray-50 dark:bg-gray-950 border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400";
    }
  } else if (isPicked) {
    optionStyle = "bg-brand-light border-brand ring-1 ring-brand text-brand-dark";
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (!locked) onPick();
      }}
      aria-disabled={locked}
      aria-pressed={isPicked}
      style={{ transitionDelay: expanded && !answered ? `${index * 50}ms` : "0ms" }}
      className={`w-full flex items-start gap-2 rounded-lg border px-3 py-2 text-sm text-left transition-all duration-300 motion-reduce:transition-none ${
        expanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
      } ${optionStyle} ${!locked && !isPicked ? "hover:border-brand-border hover:bg-white dark:hover:bg-gray-800 cursor-pointer" : locked ? "cursor-default" : ""}`}
    >
      <span className={`font-semibold shrink-0 ${
        answered && isCorrect ? "text-green-700 dark:text-green-300" : wrong ? "text-red-700 dark:text-red-300" : "text-gray-500 dark:text-gray-400"
      }`}>
        {letter}
      </span>
      <span className="flex-1 min-w-0">{children}</span>
      {pickLabel && (
        <span className="max-w-[40%] break-words text-xs font-semibold tabular-nums text-red-600 dark:text-red-400">
          {pickLabel}
        </span>
      )}
      {answered && srLabel && <span className="sr-only">{srLabel}</span>}
      {answered && isCorrect && (
        <Check className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" strokeWidth={3} aria-hidden="true" />
      )}
      {wrong && isPicked && (
        <X className="h-4 w-4 text-red-500 dark:text-red-400 shrink-0 mt-0.5" strokeWidth={3} aria-hidden="true" />
      )}
    </button>
  );
}
