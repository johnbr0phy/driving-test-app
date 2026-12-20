"use client";

import { useQuizPlay } from "@/components/quiz/useQuizPlay";

// /q with no code: type a quiz code from a friend or a projector, see the
// quizzes this browser played recently, or go make one.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RecentQuizzes } from "@/components/quiz/create/RecentQuizzes";
import { QUIZ_CODE_LENGTH, isQuizCode, normalizeQuizCode, quizPath } from "@/lib/quizzes";

export default function QuizIndexPage() {
  const { c, t } = useQuizPlay();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeQuizCode(code.replace(/^.*\/q\//i, ""));
    if (!isQuizCode(normalized)) {
      setInvalid(true);
      return;
    }
    router.push(quizPath(normalized));
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-10">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-1">{c.open}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{c.hint}</p>
          <form onSubmit={go} className="flex gap-2">
            <Input
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                setInvalid(false);
              }}
              placeholder="ABC234"
              aria-label={c.code}
              autoCapitalize="characters"
              autoComplete="off"
              className="font-mono tracking-widest"
            />
            <Button type="submit" className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
              {c.go} <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
            </Button>
          </form>
          {invalid && <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">{c.invalid(QUIZ_CODE_LENGTH)}</p>}
        </div>

        <RecentQuizzes />

        <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="font-semibold text-gray-900 dark:text-gray-50 mb-1">{t("footer.makeAQuiz")}</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            {c.createHelp}
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/create" className="underline text-gray-900 dark:text-gray-50">{t("footer.makeAQuiz")}</Link>
            <Link href="/quizzes" className="underline text-gray-700 dark:text-gray-200">{c.browse}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
