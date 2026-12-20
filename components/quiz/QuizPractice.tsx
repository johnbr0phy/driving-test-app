"use client";

import { quizOwnerName } from "@/i18n/quizOwner";
import { useQuizPlay } from "./useQuizPlay";

// Practice a quiz the way a training set works: every question until it is
// mastered, misses queued to come back, options reshuffled on the way back.
// ?set=N narrows it to one dashboard practice set (quizPracticeSets) and
// ?ids=q1,q2 to those questions (the results page links here with the
// misses); progress still lives on the whole quiz.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TrainingCard } from "@/components/TrainingCard";
import { FocusBar } from "@/components/FocusBar";
import { Fireworks } from "@/components/Fireworks";
import { AccessibleOverlay } from "@/components/AccessibleOverlay";
import { useHydration } from "@/hooks/useHydration";
import { useSound } from "@/hooks/useSound";
import { shuffleQuestionOptions } from "@/lib/shuffleOptions";
import { recordClassAnswer } from "@/lib/classProgress";
import { recordQuizPlayOnce, reportQuizQuestion } from "@/lib/quizProgress";
import { quizEngineQuestions, quizExamId, quizDashboardPath, quizPath, quizPracticeSets, quizQuestionId, type QuizPublic } from "@/lib/quizzes";
import { codeProgress, useQuizStore } from "@/store/useQuizStore";
import { QuizStates, useQuiz } from "@/components/quiz/QuizLoader";
import type { Question } from "@/types";

/**
 * The next question to show: unmastered ones in quiz order, skipping the one
 * on screen, fresh (never missed) first, then the wrong queue in order. The
 * same rule as lib/examTestGenerator.ts getNextExamTrainingSetQuestion.
 */
export function nextPracticeQuestion(questions: Question[], masteredIds: string[], wrongQueue: string[], currentId: string | null): Question | null {
  let unmastered = questions.filter((q) => !masteredIds.includes(q.questionId));
  if (unmastered.length === 0) return null;
  if (currentId && unmastered.length > 1) unmastered = unmastered.filter((q) => q.questionId !== currentId);
  const fresh = unmastered.filter((q) => !wrongQueue.includes(q.questionId));
  if (fresh.length > 0) return fresh[0];
  for (const id of wrongQueue) {
    const q = unmastered.find((x) => x.questionId === id);
    if (q) return q;
  }
  return unmastered[0];
}

/** The questions ?ids= (or else ?set=) names, as engine questions, keeping only ones the quiz has. */
function scopedQuestions(quiz: QuizPublic, idsParam: string | null, setParam: string | null, answerLabel: string): Question[] {
  const all = quizEngineQuestions(quiz, answerLabel);
  const ids = idsParam
    ? idsParam.split(",").map((id) => id.trim())
    : setParam
      ? quizPracticeSets(quiz.questions).find((s) => String(s.n) === setParam)?.ids
      : undefined;
  if (!ids) return all;
  const wanted = new Set(ids.map((id) => quizQuestionId(quiz.code, id)));
  const scoped = all.filter((q) => wanted.has(q.questionId));
  return scoped.length ? scoped : all;
}

export function QuizPractice({ code }: { code: string }) {
  const { c, t, language } = useQuizPlay();
  const state = useQuiz(code);
  const quiz = state.quiz;
  const searchParams = useSearchParams();
  const router = useRouter();
  const idsParam = searchParams.get("ids");
  const setParam = idsParam ? null : searchParams.get("set");
  const scope = idsParam ?? setParam;
  const hydrated = useHydration();
  const { playCorrectSound, playIncorrectSound } = useSound();

  const progress = useQuizStore((s) => codeProgress(s, code));
  const answerPractice = useQuizStore((s) => s.answerPractice);
  const resetPractice = useQuizStore((s) => s.resetPractice);

  const [current, setCurrent] = useState<Question | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);
  const currentIdRef = useRef<string | null>(null);

  const questions = quiz ? scopedQuestions(quiz, idsParam, setParam, t("stats.correctAnswer")) : [];
  const scopedIds = questions.map((q) => q.questionId);
  const mastered = progress.masteredIds.filter((id) => scopedIds.includes(id)).length;

  const loadNext = () => {
    if (!quiz) return;
    const fresh = codeProgress(useQuizStore.getState(), code);
    let next = nextPracticeQuestion(questions, fresh.masteredIds, fresh.wrongQueue, currentIdRef.current);
    if (!next) {
      setComplete(true);
      setFireworks(true);
      return;
    }
    // Shuffle every time, so the answer can never be guessed from its slot
    // or from the question before. optionOrder records the bank letters, so a
    // wrong pick is still reported by option.
    next = shuffleQuestionOptions(next);
    setCurrent(next);
    currentIdRef.current = next.questionId;
    setSelected(null);
  };

  useEffect(() => {
    if (hydrated && quiz && !current && !complete) loadNext();
  }, [hydrated, quiz, current, complete]); // eslint-disable-line react-hooks/exhaustive-deps

  // A different ?ids= while mounted starts that scope fresh.
  const firstScope = useRef(true);
  useEffect(() => {
    if (firstScope.current) {
      firstScope.current = false;
      return;
    }
    currentIdRef.current = null;
    setCurrent(null);
    setComplete(false);
    setFireworks(false);
  }, [scope]);

  if (!quiz) return <QuizStates code={code} state={state} />;

  const answer = (letter: string) => {
    if (!current || selected) return;
    setSelected(letter);
    const correct = letter === current.correctAnswer;
    if (correct) playCorrectSound();
    else playIncorrectSound();
    answerPractice(code, current.questionId, correct);
    recordQuizPlayOnce(code);
    recordClassAnswer(quizExamId(code), current, correct, letter);
  };

  const practiceAgain = () => {
    resetPractice(code, scope ? scopedIds : undefined);
    setComplete(false);
    setResetConfirm(false);
    currentIdRef.current = null;
    setCurrent(null);
  };

  const home = quizDashboardPath(code);
  const total = questions.length;
  const title = idsParam ? c.cleared : setParam ? t("trainingPage.setComplete") : c.masteredAll;

  return (
    <div className="flex-1 bg-gradient-to-br from-brand-light to-brand-gradient-to">
      {fireworks && <Fireworks duration={3000} onComplete={() => setFireworks(false)} />}

      {complete && (
        <AccessibleOverlay
          aria-label={title}
          onClose={() => router.push(home)}
          className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-300"
        >
          <div className="min-h-screen bg-gradient-to-b from-gray-950 to-green-950">
            <div className="relative max-w-6xl mx-auto px-4 pt-4">
              <Button asChild variant="ghost" className="text-gray-400 hover:text-white hover:bg-white/10 -ml-2">
                <Link href={home}>
                  <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
                  {t("common.back")}
                </Link>
              </Button>
            </div>
            <div className="relative text-center px-6 pt-4 pb-10 max-w-lg mx-auto">
              <div className="mb-6">
                <div className="text-gray-300 text-lg font-bold tracking-widest">tigertest.io</div>
                <div className="text-gray-400 text-xs uppercase tracking-widest mt-1">{t("stats.practice")}</div>
              </div>
              <div className="flex justify-center mb-5">
                <Image src="/tiger_face_01.png" alt="" width={160} height={160} className="w-[120px] h-[120px] md:w-[160px] md:h-[160px]" />
              </div>
              <div className="text-base md:text-lg font-extrabold uppercase tracking-widest mb-4 text-green-300">
                {title}
              </div>
              <div className="text-7xl md:text-8xl font-black mb-3 leading-none text-green-500 dark:text-green-400">100%</div>
              <div className="text-xl md:text-2xl text-gray-400 mb-5">
                {total}/{total} {t("mastery.masteredSuffix")}
              </div>
              <Badge className="text-lg px-6 py-2 mb-5 bg-green-600 hover:bg-green-700">{t("testCard.mastered")}</Badge>
              <div className="text-gray-400 text-base mb-2">{quiz.title}</div>
              <div className="text-gray-400 text-sm tracking-wider mb-8">{c.author(quizOwnerName(quiz.ownerName, language))}</div>
              <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
                <Button asChild className="flex-1 bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 font-bold uppercase tracking-wide min-h-12 h-auto whitespace-normal text-sm">
                  <Link href={home}>{c.back}</Link>
                </Button>
                <Button
                  type="button"
                  onClick={() => setResetConfirm(true)}
                  className="flex-1 bg-transparent text-white hover:bg-white/10 border border-white/30 font-bold uppercase tracking-wide min-h-12 h-auto whitespace-normal text-sm"
                >
                  {t("trainingPage.practiceAgain")}
                </Button>
              </div>
              {resetConfirm && (
                <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-xs mx-auto animate-in fade-in duration-200">
                  <p className="text-gray-200 text-sm mb-3">{c.count(total)} · {c.resetPrompt}</p>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 font-semibold min-h-10 h-auto whitespace-normal text-sm" onClick={practiceAgain}>
                      {c.reset}
                    </Button>
                    <Button className="flex-1 bg-transparent text-white hover:bg-white/10 border border-white/30 font-semibold min-h-10 h-auto whitespace-normal text-sm" onClick={() => setResetConfirm(false)}>
                      {t("common.cancel")}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </AccessibleOverlay>
      )}

      <FocusBar rank="beside" exitHref={home} title={quiz.title} />
      <div className="relative container mx-auto px-4 py-4 max-w-lg md:max-w-2xl lg:max-w-4xl">
        {current ? (
          <TrainingCard key={current.questionId} question={current} selectedAnswer={selected} onAnswerSelect={answer} onNext={loadNext} />
        ) : (
          <Card className="w-full">
            <CardContent className="p-8 text-center text-sm text-gray-500 dark:text-gray-400">{t("common.loading")}</CardContent>
          </Card>
        )}

        <div className="mt-4 md:mt-6 text-center">
          <div className="flex items-center justify-center gap-1 text-sm md:text-lg text-gray-700 dark:text-gray-200">
            <span className="font-bold text-xl md:text-2xl text-brand-dark">{hydrated ? mastered : 0}</span>
            <span className="text-gray-500 dark:text-gray-400">/{total}</span>
            <span className="text-gray-500 dark:text-gray-400 text-xs md:text-base ml-1">{t("mastery.masteredSuffix")}</span>
          </div>
          <div className="w-full bg-brand-border-light rounded-full h-2 mt-2 max-w-md mx-auto">
            <div className="bg-brand h-2 rounded-full transition-all" style={{ width: `${total ? (mastered / total) * 100 : 0}%` }} />
          </div>
          {scope && total < quiz.questions.length && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {t("stats.practice")} {total}/{quiz.questions.length} · <Link href={`${quizPath(code)}/practice`} className="underline">{c.whole}</Link>
            </p>
          )}
        </div>

        {/* Its own key: the card above is keyed by the question id in this same
            list, and a duplicate key leaves the old card on screen in production. */}
        {current && <ReportQuestion key={`report-${current.questionId}`} code={code} questionId={current.questionId.slice(code.length + 1)} />}
      </div>
    </div>
  );
}

const REASONS = [
  { value: "wrong_answer", label: "wrong" },
  { value: "unclear", label: "unclear" },
  { value: "typo", label: "typo" },
  { value: "other", label: "other" },
] as const;

/** "Report this question": a tiny inline form that tells the creator a question looks wrong. */
export function ReportQuestion({ code, questionId }: { code: string; questionId: string }) {
  const { c, t } = useQuizPlay();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("wrong_answer");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await reportQuizQuestion(code, questionId, reason, note);
      setSent(true);
    } catch {
      setError(c.sendFailed);
    } finally {
      setBusy(false);
    }
  };

  if (sent) return <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">{c.thanks}</p>;

  return (
    <div className="mt-6 text-center">
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 underline">
          <Flag className="w-3 h-3" aria-hidden="true" /> {c.flag}
        </button>
      ) : (
        <form onSubmit={send} className="mx-auto max-w-sm rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-left space-y-3">
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            {c.problem}
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 px-2 py-1.5 text-sm"
            >
              {REASONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {c[r.label]}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            {c.note}
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={300}
              className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 px-2 py-1.5 text-sm"
            />
          </label>
          {error && <p role="alert" className="text-xs text-red-600 dark:text-red-400">{error}</p>}
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={busy} className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
              {busy ? t("login.sending") : c.send}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
