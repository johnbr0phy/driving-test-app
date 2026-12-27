"use client";

import { UkFirstAidNotice } from "@/components/exam/UkFirstAidNotice";
import type { TestLanguage } from "@/i18n";
import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PaywallModal } from "@/components/PaywallModal";
import { GuestSaveCard } from "@/components/GuestSaveCard";
import { QuizRow } from "@/components/QuizRow";
import { QuestionImage } from "@/components/QuestionImage";
import { ExplanationDiagram } from "@/components/ExplanationDiagram";
import { getSignIdForQuestion } from "@/lib/signImages";
import { trackDailyQuizAnswer } from "@/lib/analytics";
import { Question } from "@/types";
import type { ReadyTestResults } from "@/hooks/useTestResults";
import type { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import { useWalletPreload } from "@/hooks/useWalletPreload";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { inClassFor, useClassMemberships } from "@/hooks/useClassMemberships";

function optionText(q: Question, letter: string): string {
  const map: Record<string, string> = { A: q.optionA, B: q.optionB, C: q.optionC, D: q.optionD };
  return map[letter] ?? "";
}

interface Props {
  testLanguage?: TestLanguage;
  results: ReadyTestResults;
  upgrade: ReturnType<typeof useUpgradeFlow>;
}

// The Debrief's below-the-fold structure:
//   1. "Your plan" — three steps generated from this attempt; for free users
//      the next locked test is offered inside the plan.
//   2. The miss drill — missed questions as re-answerable QuizRows (no
//      initialAnswer) with a running fixed-counter. Competence repair.
//   3. A momentum/upgrade card that only appears AFTER the user has actually
//      fixed some misses — a fail state never shows an ask before engagement.
//   4. Correct answers collapsed behind one expander.
//   5. Guest save banner, after they've seen what there is to lose.
export function ResultsDebriefBody({ results, upgrade, testLanguage }: Props) {
  const price = usePremiumPrice();
  const unlockRef = useWalletPreload(results.routes.id);
  const isNative = useIsNativeApp();
  const router = useRouter();
  const {
    t,
    testId,
    questions,
    answers,
    score,
    totalQuestions,
    isGuest,
    isPremium,
    hasNextTest,
    nextTestId,
    nextTestOffer,
    communityMap,
    routes,
    displayTestNumber,
    planTrainingSet,
  } = results;

  const nextStateLabel = hasNextTest ? routes.stateTestLabel?.(nextTestId) : undefined;
  const startNextLabel = nextStateLabel ? `Next: ${nextStateLabel}` : undefined;
  const [fixedCount, setFixedCount] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);

  const missIndices = questions
    .map((_, i) => i)
    .filter((i) => answers[i] !== questions[i].correctAnswer);
  const correctIndices = questions
    .map((_, i) => i)
    .filter((i) => answers[i] === questions[i].correctAnswer);
  const missCount = missIndices.length;

  const allFixed = missCount > 0 && fixedCount >= missCount;
  // The post-drill ask is earned: it renders only once real misses have been
  // re-answered correctly (all of them when there are fewer than 3).
  const drillEngaged = missCount > 0 && fixedCount >= Math.min(3, missCount);

  // Community miss-rate chips on drill rows: on the premium-only tests the
  // first few are free and the rest blur behind an upsell. Drilling tests 1
  // and 2 is free end to end, so nothing locks there.
  const FREE_RATE_LIMIT = 3;
  const classStats = inClassFor(useClassMemberships(), routes.id);
  const ratesLockable = !isPremium && !classStats && !routes.isDrillFree(testId);
  const hasCommunityRates = missIndices.some((i) => communityMap.has(questions[i].questionId));

  const scrollToDrill = () =>
    document.getElementById("miss-drill")?.scrollIntoView({ behavior: "smooth" });

  const planSteps: {
    key: string;
    label: string;
    done?: boolean;
    locked?: boolean;
    onClick: () => void;
  }[] = [];
  if (missCount > 0) {
    planSteps.push({
      key: "drill",
      label: allFixed
        ? t("results.planStep1Done")
        : missCount === 1
          ? t("results.planStep1One")
          : t("results.planStep1").replace("{{n}}", String(missCount)),
      done: allFixed,
      onClick: scrollToDrill,
    });
  }
  planSteps.push({
    key: "train",
    label:
      planTrainingSet.label ??
      t("results.planStep2").replace("{{n}}", String(planTrainingSet.setNumber)),
    onClick: () => router.push(routes.training(planTrainingSet.setNumber)),
  });
  planSteps.push(
    hasNextTest
      ? nextTestOffer
        ? { key: "next", label: nextTestOffer.label, locked: true, onClick: nextTestOffer.open }
        : {
            key: "next",
            label: startNextLabel ?? t("results.planStep3").replace("{{n}}", String(displayTestNumber(nextTestId))),
            onClick: () => router.push(routes.test(nextTestId)),
          }
      : { key: "next", label: t("results.planStep3AllDone"), onClick: () => router.push(routes.stats) }
  );

  return (
    <div className="relative container mx-auto px-4 pb-10 max-w-lg md:max-w-2xl lg:max-w-4xl space-y-6">
      <PaywallModal
        examId={routes.id}
        benefits={nextTestOffer?.benefits}
        hideSocialProof={routes.id !== "dmv"}
        open={upgrade.paywallOpen && (upgrade.paywallFeature === "full_stats" ? ratesLockable : !!nextTestOffer)}
        onOpenChange={upgrade.onOpenChange}
        feature={upgrade.paywallFeature}
        onUpgrade={upgrade.handleUpgrade}
        prepareApplePay={upgrade.prepareApplePay}
        isGuest={isGuest}
        onSignUp={() => router.push(routes.signup)}
      />

      {/* ── Your plan ─────────────────────────────────────────────── */}
      <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 shadow-sm">
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 py-1">
          {t("results.planHeading")}
        </h2>
        <div className="divide-y divide-gray-50 dark:divide-gray-800">
          {planSteps.map((step, i) => (
            <button
              key={step.key}
              ref={step.locked ? unlockRef : undefined}
              onClick={step.onClick}
              className="w-full flex items-center gap-3 py-3 text-left group"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  step.done ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300" : "bg-brand-light text-brand-dark"
                }`}
              >
                {step.done ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
              </span>
              <span
                className={`flex-1 text-sm font-medium ${step.done ? "text-gray-500 dark:text-gray-400 line-through" : "text-gray-800 dark:text-gray-100"}`}
              >
                {step.label}
              </span>
              {step.locked ? (
                <span className="flex items-center gap-1.5 shrink-0">
                  {!isNative && price && <span className="text-[11px] font-bold text-brand-dark bg-brand-light border border-brand-border-light rounded-full px-2 py-0.5">
                    {price}
                  </span>}
                  <Lock className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                </span>
              ) : (
                <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-400 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── The miss drill ────────────────────────────────────────── */}
      {missCount > 0 && (
        <div id="miss-drill" className="scroll-mt-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50">{t("results.drillHeading")}</h2>
            <span
              className={`text-xs font-semibold tabular-nums rounded-full px-2.5 py-1 ${
                allFixed
                  ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
                  : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400"
              }`}
            >
              {t("results.drillProgress")
                .replace("{{fixed}}", String(fixedCount))
                .replace("{{total}}", String(missCount))}
            </span>
          </div>

          <div className="space-y-2">
            {missIndices.map((index, drillIdx) => {
              const question = questions[index];
              const userAnswerLetter = answers[index];
              const communityQ = communityMap.get(question.questionId);
              const signId = getSignIdForQuestion(question.questionId);
              const rateLocked = ratesLockable && drillIdx >= FREE_RATE_LIMIT;
              const rateText = communityQ
                ? t("results.communityAlsoMissed").replace("{{pct}}", String(communityQ.errorRate))
                : undefined;
              const chip = userAnswerLetter
                ? { value: "✗", label: t("results.wrong"), color: "text-red-500 dark:text-red-400" }
                : { value: "–", label: t("results.notAnswered"), color: "text-gray-500 dark:text-gray-400" };
              return (
                <Fragment key={index}>
                {drillIdx === FREE_RATE_LIMIT && ratesLockable && hasCommunityRates && (
                  <button
                    ref={unlockRef}
                    onClick={() =>
                      upgrade.openPaywall("full_stats", "results_drill_rates", "Results Miss Rates")
                    }
                    className="w-full flex items-center gap-3 rounded-xl border border-brand-border-light bg-brand-light px-4 py-2.5 text-left hover:shadow-md transition-shadow"
                  >
                    <Lock className="h-4 w-4 text-brand-dark shrink-0" />
                    <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-100">
                      {t("results.drillRatesUpsell")}
                    </span>
                    <span className="text-sm font-semibold text-brand-dark whitespace-nowrap">
                      {t("common.unlockWithPremium")}
                    </span>
                  </button>
                )}
                <QuizRow
                  chipValue={chip.value}
                  chipLabel={chip.label}
                  chipColorClass={chip.color}
                  subtitle={
                    rateText ? (
                      rateLocked ? (
                        <span className="blur-[3px] select-none" aria-hidden="true">
                          {rateText}
                        </span>
                      ) : (
                        rateText
                      )
                    ) : undefined
                  }
                  question={question.question}
                  options={[question.optionA, question.optionB, question.optionC, question.optionD].filter(Boolean)}
                  correctAnswer={optionText(question, question.correctAnswer)}
                  media={signId ? <QuestionImage testLanguage={testLanguage} questionId={question.questionId} /> : undefined}
                  onAnswer={(correct) => {
                    if (correct) setFixedCount((n) => n + 1);
                    trackDailyQuizAnswer(correct, "results_review");
                  }}
                  renderFooter={({ answered }) => (
                    <div className="pt-1 px-1 space-y-1.5">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {userAnswerLetter
                          ? t("results.drillPickedBefore").replace("{{letter}}", userAnswerLetter)
                          : t("results.drillSkippedBefore")}
                      </p>
                      {answered && question.explanation && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed animate-in fade-in duration-300">
                          {question.explanation}
                          <UkFirstAidNotice question={question} />
                          <ExplanationDiagram questionId={question.questionId} />
                        </p>
                      )}
                    </div>
                  )}
                />
                </Fragment>
              );
            })}
          </div>

          {allFixed && (
            <div className="mt-3 rounded-xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-4 py-3 text-sm font-semibold text-green-800 dark:text-green-300 text-center">
              {t("results.drillAllFixed").replace("{{n}}", String(missCount))}
            </div>
          )}
        </div>
      )}

      {/* ── Earned momentum / upgrade card (never before engagement) ── */}
      {!isGuest && hasNextTest && drillEngaged && (
        <Card className="border-2 bg-gradient-to-r from-brand-light to-brand-gradient-to border-brand-border-light">
          <CardContent className="py-5 text-center">
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 mb-1">
              {t("results.postDrillHeading")
                .replace("{{fixed}}", String(fixedCount))
                .replace("{{total}}", String(missCount))}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {nextTestOffer
                ? nextTestOffer.benefits?.[0] ?? t("paywall.oneTimePayment")
                : nextStateLabel ? "Keep practicing the topics on your state's exam."
                : t("results.postDrillNextSub").replace("{{n}}", String(displayTestNumber(nextTestId)))}
            </p>
            <Button
              ref={nextTestOffer ? unlockRef : undefined}
              className="h-auto min-h-10 whitespace-normal font-bold bg-brand text-white hover:bg-brand-hover px-6"
              onClick={() =>
                nextTestOffer ? nextTestOffer.open() : router.push(routes.test(nextTestId))
              }
            >
              {nextTestOffer
                ? nextTestOffer.label
                : startNextLabel ?? t("results.nextTestButton").replace("{{n}}", String(displayTestNumber(nextTestId)))}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ── What you got right, out of the way but present ─────────── */}
      {correctIndices.length > 0 && (
        <div>
          <button
            onClick={() => setShowCorrect((s) => !s)}
            className="w-full flex items-center justify-between rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 hover:shadow-md transition-shadow"
          >
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              {t("results.correctHeading").replace("{{n}}", String(score))}
            </span>
            <span className="text-xs font-medium text-brand-dark">
              {showCorrect ? t("results.correctHide") : t("results.correctShow")}
            </span>
          </button>
          {showCorrect && (
            <div className="space-y-2 mt-2">
              {correctIndices.map((index) => {
                const question = questions[index];
                const signId = getSignIdForQuestion(question.questionId);
                return (
                  <QuizRow
                    key={index}
                    chipValue={String(index + 1)}
                    chipLabel={t("results.correctAnswer")}
                    chipColorClass="text-green-600 dark:text-green-400"
                    question={question.question}
                    options={[question.optionA, question.optionB, question.optionC, question.optionD].filter(Boolean)}
                    correctAnswer={optionText(question, question.correctAnswer)}
                    initialAnswer={optionText(question, answers[index])}
                    media={signId ? <QuestionImage testLanguage={testLanguage} questionId={question.questionId} /> : undefined}
                    renderFooter={({ answered }) =>
                      answered && question.explanation ? (
                        <p className="pt-1 px-1 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                          {question.explanation}
                          <UkFirstAidNotice question={question} />
                          <ExplanationDiagram questionId={question.questionId} />
                        </p>
                      ) : null
                    }
                  />
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Guest save banner — after they've seen what they'd lose ── */}
      {isGuest && (
        <GuestSaveCard signupHref={routes.signup} score={{ score, total: totalQuestions }} />
      )}

      {/* Full total for orientation, without verdict framing */}
      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        {score}/{totalQuestions} {t("results.correctLabel")} ·{" "}
        {results.stateName}
      </p>
    </div>
  );
}
