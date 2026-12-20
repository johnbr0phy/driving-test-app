"use client";

// "Your quizzes" on /create: the signed-in account's quizzes from
// GET /api/quizzes, each with Play, Edit and Who played, plus the plan line.

import { useTranslation } from "@/contexts/LanguageContext";
import { quizEditorCopy } from "@/i18n/quizEditor";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { quizFetch } from "@/lib/quizClient";
import { QUIZ_LIMITS, quizAudienceLabel, quizPath, type QuizSummary } from "@/lib/quizzes";

interface MyQuizzesResponse {
  quizzes: QuizSummary[];
  limits: { quizzes: number; questions: number };
  isPremium: boolean;
}

export function MyQuizzes({ refreshKey = 0 }: { refreshKey?: number }) {
  const { language } = useTranslation();
  const c = quizEditorCopy[language];
  const teach = useTeachCopy();
  const { user } = useAuth();
  const [data, setData] = useState<MyQuizzesResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setError(false);
    quizFetch<MyQuizzesResponse>(user, "/api/quizzes")
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [user, refreshKey]);

  if (!user) return null;

  const quizzes = data?.quizzes ?? [];
  const limit = data?.limits.quizzes ?? QUIZ_LIMITS.free.quizzes;
  const isPremium = data?.isPremium ?? false;
  const atLimit = quizzes.length >= limit;

  return (
    <section aria-labelledby="my-quizzes-heading">
      <h2 id="my-quizzes-heading" className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3">
        {teach.yourQuizzes}
      </h2>
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 mb-3">
          {c.loadListError}
        </p>
      )}
      {data && quizzes.length === 0 && (
        <p className="text-sm text-gray-600 dark:text-gray-300 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
          {c.emptyList}
        </p>
      )}
      {quizzes.length > 0 && (
        <ul className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 divide-y divide-gray-200 dark:divide-gray-800">
          {quizzes.map((q) => (
            <li key={q.code} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={quizPath(q.code)} className="font-semibold text-gray-900 dark:text-gray-50 hover:underline break-words">
                    {q.title}
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {teach.quizQuestions(q.questionCount)} · {quizAudienceLabel(q, teach)} · {c.plays}: {q.plays} · {teach.players(q.memberCount)}
                    {q.reports > 0 && (
                      <>
                        {" "}
                        · <span className="text-amber-700 dark:text-amber-300">{c.reports}: {q.reports}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <Link href={quizPath(q.code)} className="underline text-gray-700 dark:text-gray-200">
                  {c.play}
                </Link>
                <Link href={`${quizPath(q.code)}/edit`} className="underline text-gray-700 dark:text-gray-200">
                  {c.edit}
                </Link>
                <Link href={`${quizPath(q.code)}/report`} className="underline text-gray-700 dark:text-gray-200">
                  {c.whoPlayed}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      {data && (
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
          {isPremium ? "Premium" : c.free} · {c.quizzesUsed}: {quizzes.length}/{limit}
          {!isPremium && atLimit && (
            <>
              {" "}
              <Link href="/upgrade" className="underline font-medium text-gray-900 dark:text-gray-50">
                {c.premiumOffer(QUIZ_LIMITS.premium.quizzes)}
              </Link>
            </>
          )}
        </p>
      )}
    </section>
  );
}
