"use client";

import { useCheckoutActions } from "@/hooks/useCheckoutActions";
import { noteStatsSource } from "@/lib/statsViews";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { FocusBar } from "@/components/FocusBar";
import { useDmvBank } from "@/hooks/useDmvBank";
import { DmvBankStatus } from "@/components/dmv/DmvBankStatus";
import { dmvStepQuestions, shuffleDmvTest } from "@/lib/dmvQuestions";
import { shuffleQuestionOptions } from "@/lib/shuffleOptions";
import { Question } from "@/types";
import { useStore } from "@/store/useStore";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useTranslation } from "@/contexts/LanguageContext";
import { useDmvTestLanguage } from "@/hooks/useTestLanguage";
import { en, es, vi, ko, zh } from "@/i18n";
import { PaywallModal } from "@/components/PaywallModal";
import { inClassFor, useClassMemberships } from "@/hooks/useClassMemberships";
import { trackPaywallDismissed, trackPaywallHit, trackStatsEntry, trackViewItem } from "@/lib/analytics";
import { DMV_EXAM_ID } from "@/lib/classes";
import { recordClassAnswer, recordClassTest } from "@/lib/classProgress";
import { DMV_ROUTES } from "@/lib/examRoutes";

export default function TestPage() {
  const params = useParams();
  const router = useRouter();
  const testId = parseInt(params.id as string);
  const { user, ready: accountReady, loadFailed } = useAccountNavigation();
  const initialized = useRef(false);
  const { t, language } = useTranslation();
  const { lang: questionLanguage } = useDmvTestLanguage();
  const [paywallOpen, setPaywallOpen] = useState(false);

  // Pick a rotating CTA once per page load. Both en/es lists have the same
  // length and align by index, so we pick from the active language's array.
  // Picked after mount so the server HTML and first client render match.
  const [ctaIndex, setCtaIndex] = useState(0);
  useEffect(() => setCtaIndex(Math.floor(Math.random() * en.testCtas.length)), []);
  const ctaText = (language === "es" ? es.testCtas : language === "vi" ? vi.testCtas : language === "ko" ? ko.testCtas : language === "zh" ? zh.testCtas : en.testCtas)[ctaIndex];

  const isGuest = useStore((state) => state.isGuest);
  const { isPremium } = useIsPremium();
  const inClass = inClassFor(useClassMemberships(), DMV_EXAM_ID);

  const { handleUpgrade, prepareApplePay } = useCheckoutActions({ location: "practice_test_4", itemId: "test_header_stats" });

  const selectedState = useStore((state) => state.selectedState);
  const getCurrentTest = useStore((state) => state.getCurrentTest);
  const startTest = useStore((state) => state.startTest);
  const setAnswer = useStore((state) => state.setAnswer);
  const completeTest = useStore((state) => state.completeTest);
  const isTestUnlocked = useStore((state) => state.isTestUnlocked);

  const saved = useStore(state => state.currentTests[testId]);
  const { bank, failed } = useDmvBank(saved?.questions?.length ? null : selectedState || "CA", questionLanguage, inClass);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [pageAnswers, setAnswers] = useState<{ [key: number]: string }>({});
  // Include answers merged by a successful sync, but never answers from a
  // different shuffled test loaded while this page was open.
  const answers = useStore(state => state.currentTests[testId]?.questions === questions
    ? state.currentTests[testId].answers : undefined) ?? pageAnswers;
  const [loading, setLoading] = useState(true);

  // Reset when test changes
  useEffect(() => {
    initialized.current = false;
    setLoading(true);
    setCurrentQuestionIndex(0);
  }, [testId]);

  // Load questions on mount (wait for hydration)
  useEffect(() => {
    if (!accountReady || initialized.current) {
      return; // Wait for the current account's entitlement and saved work.
    }

    // /test/7 or /test/abc is no test: back to the dashboard before anything
    // is started or saved under that id.
    if (!DMV_ROUTES.testIds.includes(testId)) {
      router.replace("/dmv/dashboard");
      return;
    }

    // Check if test is unlocked
    if (!isTestUnlocked(testId)) {
      router.push("/dmv/dashboard");
      return;
    }

    try {
      // Check if we have a saved test session for this test
      const savedTest = getCurrentTest(testId);
      if (savedTest?.questions?.length) {
        // Resume from saved state
        setQuestions(savedTest.questions);
        setAnswers(savedTest.answers ?? {});

        // Find the first unanswered question and resume from there
        const firstUnansweredIndex = savedTest.questions.findIndex(
          (_, index) => !savedTest.answers?.[index]
        );

        // If we found an unanswered question, start there; otherwise start at the beginning
        if (firstUnansweredIndex !== -1) {
          setCurrentQuestionIndex(firstUnansweredIndex);
        } else {
          // All questions answered, stay at last question
          setCurrentQuestionIndex(savedTest.questions.length - 1);
        }
      } else {
        if (!bank) return;
        const step = dmvStepQuestions(bank, testId, useStore.getState());
        if (!step.length) {
          router.replace(DMV_ROUTES.dashboard);
          return;
        }
        const testQuestions = shuffleDmvTest(step).map(shuffleQuestionOptions);
        setQuestions(testQuestions);
        startTest(testId, testQuestions);
      }

      initialized.current = true;
      setLoading(false);
    } catch (error) {
      console.error("Error loading questions:", error);
      setLoading(false);
    }
  }, [accountReady, testId, selectedState, bank, getCurrentTest, startTest, isTestUnlocked, router]);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleAnswerChange = (answer: string) => {
    // Don't allow changing previous answers
    if (answers[currentQuestionIndex]) {
      return;
    }

    const updatedAnswers = { ...answers, [currentQuestionIndex]: answer };
    setAnswers(updatedAnswers);
    // Save to store
    setAnswer(testId, currentQuestionIndex, answer, { questions, answers: updatedAnswers });
    recordClassAnswer(DMV_EXAM_ID, currentQuestion, answer === currentQuestion.correctAnswer, answer);

    // Auto-advance to next question after brief delay
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Last question answered — auto-submit
        let correctCount = 0;
        questions.forEach((question, index) => {
          if (updatedAnswers[index] === question.correctAnswer) {
            correctCount++;
          }
        });
        completeTest(testId, correctCount, questions, updatedAnswers);
        recordClassTest(DMV_EXAM_ID, testId, correctCount, questions.length);
        router.push(`/test/${testId}/results`);
      }
    }, 300);
  };

  const handleSubmit = () => {
    // Calculate score
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    // Save completed test to store
    completeTest(testId, correctCount, questions, answers);
    recordClassTest(DMV_EXAM_ID, testId, correctCount, questions.length);

    // Navigate to results page with score
    router.push(`/test/${testId}/results`);
  };

  if (loadFailed && user) return <AccountLoadRetry uid={user.uid} />;
  if (loading && failed) return <DmvBankStatus failed />;
  if (loading || !accountReady) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl font-semibold mb-2">{t("testPage.loadingTest")}</div>
          <div className="text-gray-600 dark:text-gray-300">{t("testPage.preparingQuestions")}</div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <div className="text-xl font-semibold mb-2">{t("testPage.noQuestionsAvailable")}</div>
            <div className="text-gray-600 dark:text-gray-300 mb-4">{t("testPage.unableToLoad")}</div>
            <Button className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200" onClick={() => router.push("/dmv/dashboard")}>
              {t("common.back")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <FocusBar
        exitHref="/dmv/dashboard"
        title={t(`practiceTests.${testId}`)}
        subtitle={`${t("questionCard.questionOf")} ${currentQuestionIndex + 1} ${t("questionCard.of")} ${questions.length}`}
        progress={Object.keys(answers).length / questions.length}
        confirmExit
        right={
          isPremium || inClass ? (
            <Link
              href="/stats"
              onClick={() => noteStatsSource("bar_link")}
              className="text-sm font-medium text-brand-dark hover:text-brand-darker transition-colors"
            >
              {t("dashboard.viewStats")}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!isGuest) trackStatsEntry("test_header");
                // Counted under the checkout location this page sells from, so
                // the Today tab's per-paywall rate lines up.
                trackPaywallHit("test_header_stats", "Test Header Stats", "practice_test_4");
                trackViewItem("practice_test_4");
                setPaywallOpen(true);
              }}
              className="max-w-[9.5rem] text-right text-sm font-medium leading-tight text-brand-dark transition-colors hover:text-brand-darker sm:max-w-none sm:leading-normal"
            >
              {ctaText}
            </button>
          )
        }
      />
      <div className="relative container mx-auto px-4 py-8 max-w-lg md:max-w-2xl lg:max-w-4xl">

        {/* Question Card */}
        <div className="mb-6">
          <QuestionCard
            key={currentQuestion.questionId}
            question={currentQuestion}
            selectedAnswer={answers[currentQuestionIndex]}
            onAnswerChange={handleAnswerChange}
          />
        </div>

        {/* Progress Overview - View Only */}
        <div className="mt-8">
          <div className="text-sm font-semibold mb-3">
            🎯 {t("progressOverviewWithTest").replace("{test}", t(`practiceTests.${testId}`))}
          </div>
          <div className="grid grid-cols-10 gap-1" aria-hidden="true">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`
                  h-7 rounded border text-xs font-semibold transition-colors flex items-center justify-center
                  ${currentQuestionIndex === index
                    ? "border-brand bg-brand text-white"
                    : answers[index]
                    ? "border-brand bg-brand-light text-brand-dark"
                    : "border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400"
                  }
                `}
              >
                {index + 1}
              </div>
            ))}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            {t("testPage.selectAnswerToAdvance")}
          </div>
        </div>
      </div>

      <PaywallModal
        examId="dmv"
        open={paywallOpen && !isPremium && !inClass}
        onOpenChange={(open) => {
          if (!open && paywallOpen) trackPaywallDismissed("practice_test_4", "test_header_stats");
          setPaywallOpen(open);
        }}
        feature="practice_test_4"
        onUpgrade={handleUpgrade}
        prepareApplePay={prepareApplePay}
        isGuest={isGuest}
        onSignUp={() => router.push("/signup")}
      />
    </div>
  );
}
