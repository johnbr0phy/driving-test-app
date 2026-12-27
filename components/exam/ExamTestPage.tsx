"use client";

import { QuestionProgress } from "@/components/QuestionProgress";

// Shared practice-test page for registry exams, driven by an ExamConfig.
// The final test is Premium (lib/examLocks.ts) and shows ExamLockScreen.
// A full-length mock (ExamConfig.mockExams) opens on a start screen and runs
// on a clock from the session's saved start time, so a reload keeps it; at
// zero the test is scored with unanswered questions wrong.

import { translateAttempt } from "@/lib/examData";
import { TEST_LANGUAGES } from "@/i18n";
import { useState, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { noteStatsSource } from "@/lib/statsViews";
import { useRouter } from "next/navigation";
import { useExamTestParam } from "@/hooks/useExamTestParam";
import Link from "next/link";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FocusBar } from "@/components/FocusBar";
import { generateExamTest, shuffleQuestionOptions } from "@/lib/examTestGenerator";
import { ExamConfig, examTestLength, isMockTest, savedTextMayDiffer, statePaperAt } from "@/lib/exams";
import { Question } from "@/types";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { useTranslation } from "@/contexts/LanguageContext";
import { useLocalizedExam } from "@/hooks/useLocalizedExam";
import { recordClassAnswer, recordClassTest } from "@/lib/classProgress";
import { useExamLocks } from "@/hooks/useExamLocks";
import { ExamLockScreen } from "@/components/exam/ExamLockScreen";

export function ExamTestPage({ exam: source }: { exam: ExamConfig }) {
  const { exam, routes, ui, lang, testLanguages, setTestLanguage } = useLocalizedExam(source);
  const router = useRouter();
  const testId = useExamTestParam(routes, "test");
  const testNumber = routes.displayTestNumber(testId);
  const title = routes.stateTestLabel?.(testId) ?? (isMockTest(exam, testNumber)
    ? ui.mockN(testNumber - exam.testCount)
    : ui.examTestN(exam.shortName, testNumber));
  const hydrated = useHydration();
  const initialized = useRef(false);
  const { t } = useTranslation();

  const isGuest = useStore((state) => state.isGuest);
  const getCurrentTest = useStore((state) => state.getCurrentTest);
  const startTest = useStore((state) => state.startTest);
  const setAnswer = useStore((state) => state.setAnswer);
  const completeTest = useStore((state) => state.completeTest);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [pageAnswers, setAnswers] = useState<{ [key: number]: string }>({});
  // Include answers merged by a successful sync, but never answers from a
  // different shuffled test loaded while this page was open.
  const answers = useStore(state => state.currentTests[testId]?.questions === questions
    ? state.currentTests[testId].answers : undefined) ?? pageAnswers;
  const [loading, setLoading] = useState(true);
  const paper = statePaperAt(exam, testNumber);
  const mock = paper ? paper.minutes !== null : isMockTest(exam, testNumber);
  const mockMinutes = paper?.minutes ?? exam.mockExams?.minutes ?? 0;
  const [started, setStarted] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const finished = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  // Premium gate: decided once the account has loaded, and before a session
  // is started (a started or finished test is never locked).
  const locks = useExamLocks(source, true);
  const locked = locks.testLocked(testId);

  // Reset when test changes
  useLayoutEffect(() => {
    initialized.current = false;
    setLoading(true);
    setCurrentQuestionIndex(0);
  }, [testId]);

  // Load questions on mount (wait for hydration)
  useLayoutEffect(() => {
    if (!hydrated || !locks.settled || locked || initialized.current) return;

    if (!routes.testIds.includes(testId)) {
      router.push(routes.dashboard);
      return;
    }

    try {
      const savedTest = getCurrentTest(testId);
      if (savedTest?.startedAt) setStartedAt(new Date(savedTest.startedAt).getTime());
      if (mock && !(savedTest?.questions?.length) && !started) {
        // A mock waits on its start screen until the person starts the clock.
        setLoading(false);
        return;
      }
      if (savedTest?.questions?.length) {
        // Resume from saved state at the first unanswered question
        setQuestions(savedTest.questions);
        setAnswers(savedTest.answers ?? {});
        const firstUnansweredIndex = savedTest.questions.findIndex(
          (_, index) => !savedTest.answers?.[index]
        );
        setCurrentQuestionIndex(
          firstUnansweredIndex !== -1 ? firstUnansweredIndex : savedTest.questions.length - 1
        );
      } else {
        // Previously completed tests can be retaken from their saved copy.
        // A progress marker never grants access to new paid questions.
        const generated = generateExamTest(exam, testNumber, lang);
        const testQuestions = generated.some(q => !q.question)
          ? useStore.getState().getTestSession(testId)?.questions
          : generated.map(shuffleQuestionOptions);
        if (!testQuestions?.length) throw new Error("Missing saved questions");
        setQuestions(testQuestions);
        startTest(testId, testQuestions);
        setStartedAt(Date.now());
      }

      initialized.current = true;
      setLoading(false);
    } catch (error) {
      console.error(`Error loading ${exam.shortName} questions:`, error);
      setLoading(false);
    }
  }, [hydrated, locks.settled, locked, testId, testNumber, exam, lang, routes, getCurrentTest, startTest, router, mock, started]);

  // Keep the store's original question array for answer sync. Changing
  // language must not recreate the attempt or reshuffle its options.
  const displayed = useMemo(() => savedTextMayDiffer(source) && questions.length
    ? translateAttempt(source.id, questions, lang)
    : questions, [source, questions, lang]);

  const finish = (finalAnswers: { [key: number]: string }) => {
    if (finished.current) return;
    finished.current = true;
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (finalAnswers[index] === question.correctAnswer) correctCount++;
    });
    completeTest(testId, correctCount, displayed, finalAnswers);
    recordClassTest(exam.id, testNumber, correctCount, questions.length);
    router.push(routes.results(testId));
  };

  // The mock's clock.
  const remaining = mock && startedAt !== null ? Math.max(0, mockMinutes * 60 - Math.floor((now - startedAt) / 1000)) : null;
  useEffect(() => {
    if (!mock || startedAt === null || questions.length === 0) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [mock, startedAt, questions.length]);
  useEffect(() => {
    if (remaining === 0 && questions.length > 0) finish(answersRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, questions.length]);

  const currentQuestion = displayed[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleAnswerChange = (answer: string) => {
    // Don't allow changing previous answers
    if (answers[currentQuestionIndex]) return;

    const updatedAnswers = { ...answers, [currentQuestionIndex]: answer };
    setAnswers(updatedAnswers);
    setAnswer(testId, currentQuestionIndex, answer, {
      questions,
      answers: updatedAnswers,
      startedAt: startedAt !== null ? new Date(startedAt) : null,
    });
    recordClassAnswer(exam.id, currentQuestion, answer === currentQuestion.correctAnswer, answer);

    // Auto-advance; the last answer auto-submits
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        finish(updatedAnswers);
      }
    }, 300);
  };

  if (locked) {
    return (
      <ExamLockScreen
        exam={source}
        routes={routes}
        ui={ui}
        title={title}
        where="test"
        itemKey={`test_${testNumber}`}
      />
    );
  }

  if (loading) {
    return <QuestionProgress />;
  }

  if (mock && questions.length === 0 && !started) {
    const len = examTestLength(exam, testNumber);
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950">
        <FocusBar exitHref={routes.dashboard} title={paper?.label ?? ui.mockN(testNumber - exam.testCount)} />
        <div className="container mx-auto px-4 py-10 max-w-lg">
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-4xl mb-3" aria-hidden="true">⏱️</div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3">{paper?.label ?? ui.mockStartTitle(exam.shortName, testNumber - exam.testCount)}</h1>
              {exam.mockExams?.instructions && (
                <p className="text-gray-600 dark:text-gray-300 mb-3">{exam.mockExams.instructions}</p>
              )}
              <p className="text-gray-600 dark:text-gray-300 mb-6">{ui.mockStartBody(len, mockMinutes)}</p>
              <Button
                className="w-full h-12 bg-brand hover:bg-brand-dark text-white font-semibold"
                onClick={() => { initialized.current = false; setLoading(true); setStarted(true); }}
              >
                {ui.mockStart}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (remaining === 0) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-xl font-semibold">{ui.timeUp}</div>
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
            <Button className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200" onClick={() => router.push(routes.dashboard)}>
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
        exitHref={routes.dashboard}
        title={title}
        subtitle={`${t("questionCard.questionOf")} ${currentQuestionIndex + 1} ${t("questionCard.of")} ${questions.length}`}
        progress={Object.keys(answers).length / questions.length}
        confirmExit
        right={
          remaining !== null ? (
            <span className={`text-sm font-semibold tabular-nums ${remaining < 300 ? "text-red-600 dark:text-red-400" : "text-gray-700 dark:text-gray-200"}`} aria-live="off">
              {ui.timeLeft(`${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`)}
            </span>
          ) : !isGuest ? (
            <Link
              href={routes.stats}
              onClick={() => noteStatsSource("bar_link")}
              className="text-sm font-medium text-brand-dark hover:text-brand-darker transition-colors"
            >
              {t("dashboard.viewStats")}
            </Link>
          ) : undefined
        }
      />
      <div className="relative container mx-auto px-4 py-8 max-w-lg md:max-w-2xl lg:max-w-4xl">
        {testLanguages.length > 1 && (
          <label className="mb-4 flex items-center justify-end gap-2 text-sm">
            {t("languageChoice.questionsIn")}
            <select className="rounded-lg border bg-white px-2 py-2 dark:bg-gray-900" value={lang}
              onChange={event => {
                const next = testLanguages.find(code => code === event.target.value);
                if (next) setTestLanguage(next);
              }}>
              {TEST_LANGUAGES.filter(l => testLanguages.includes(l.code)).map(l =>
                <option key={l.code} lang={l.code} value={l.code}>{l.label}</option>
              )}
            </select>
          </label>
        )}
        <div className="mb-6">
          <QuestionCard
            testLanguage={lang}
            key={currentQuestion.questionId}
            question={currentQuestion}
            selectedAnswer={answers[currentQuestionIndex]}
            onAnswerChange={handleAnswerChange}
          />
        </div>

        {/* Progress Overview - View Only */}
        <div className="mt-8">
          <div className="text-sm font-semibold mb-3">
            🎯 {t("progressOverviewWithTest").replace("{test}", title)}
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
    </div>
  );
}
