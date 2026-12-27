"use client";

import { UkFirstAidNotice } from "@/components/exam/UkFirstAidNotice";
import type { TestLanguage } from "@/i18n";
import { useId, useEffect, useRef } from "react";
import { Question } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { useTranslation } from "@/contexts/LanguageContext";
import { QuestionImage } from "@/components/QuestionImage";
import { ExplanationDiagram } from "@/components/ExplanationDiagram";

interface QuestionCardProps {
  testLanguage?: TestLanguage;
  question: Question;
  selectedAnswer?: string;
  onAnswerChange: (answer: string) => void;
  showResult?: boolean;
}

export function QuestionCard({
  question,
  testLanguage,
  selectedAnswer,
  onAnswerChange,
  showResult = false,
}: QuestionCardProps) {
  const { t } = useTranslation();
  const headingId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [question.questionId]);
  const options = [
    { value: "A", label: question.optionA },
    { value: "B", label: question.optionB },
    { value: "C", label: question.optionC },
    { value: "D", label: question.optionD },
  ];

  const isCorrect = selectedAnswer === question.correctAnswer;

  const getOptionClasses = (optionValue: string) => {
    const isThisCorrect = optionValue === question.correctAnswer;
    const isSelected = selectedAnswer === optionValue;

    if (showResult) {
      if (isThisCorrect) {
        return "border-green-500 bg-green-50 dark:bg-green-950";
      } else if (isSelected && !isCorrect) {
        return "border-red-500 bg-red-50 dark:bg-red-950";
      }
      return "border-gray-300 dark:border-gray-700 opacity-50";
    }

    if (isSelected) return "border-brand bg-brand-light ring-1 ring-brand";
    return "border-gray-300 dark:border-gray-700 [@media(hover:hover)]:hover:border-brand [@media(hover:hover)]:hover:bg-brand-light active:border-brand active:bg-brand-light cursor-pointer";
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-wrap md:flex-nowrap items-start gap-4">
          <CardTitle role="heading" aria-level={2} id={headingId} ref={heading} tabIndex={-1} className="text-xl flex-1">{question.question}</CardTitle>
          <QuestionImage testLanguage={testLanguage} questionId={question.questionId} />
        </div>
      </CardHeader>
      <CardContent>
        <div role="group" aria-labelledby={headingId} className="space-y-3">
          {options.map((option) => {
            const isThisCorrect = option.value === question.correctAnswer;
            const isSelected = selectedAnswer === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selectedAnswer === option.value}
                aria-disabled={showResult || selectedAnswer !== undefined}
                onClick={() => !showResult && selectedAnswer === undefined && onAnswerChange(option.value)}
                className={`w-full text-left border-2 rounded-lg p-4 transition-all ${getOptionClasses(option.value)}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-lg w-6 shrink-0">{option.value})</span>
                  <span className="flex-1">{option.label}</span>
                  {showResult && option.value === question.correctAnswer && <span className="sr-only">{t("trainingCard.correct")}</span>}
                  {showResult && option.value === selectedAnswer && !isCorrect && <span className="sr-only">{t("trainingCard.incorrect")}</span>}
                  {showResult && isThisCorrect && (
                    <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-6 p-4 border rounded-lg bg-brand-light border-brand-border-light">
            <div className="font-semibold mb-2 text-brand-darker">{t("questionCard.explanation")}</div>
            <div className="text-brand-dark">
              {question.explanation}
              <UkFirstAidNotice question={question} />
              <ExplanationDiagram questionId={question.questionId} />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
