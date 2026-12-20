"use client";

// The creator's view of a quiz: the link to share, who played, the topics
// and questions people miss most, and one row per named player. The class
// report (lib/server/classReport.ts) pointed at the quiz's members, shown
// with the teacher page's own pieces.

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { Check, ChevronRight, Copy, QrCode, RefreshCw } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { quizReportCopy } from "@/i18n/quizReport";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import type { TeachCopy } from "@/components/teach/teachCopy";
import { quizFetch, type QuizFetchError } from "@/lib/quizClient";
import { quizLink, quizDashboardPath, quizPath, quizUrl } from "@/lib/quizzes";
import type { ClassReport, ClassStudentRow } from "@/lib/classes";
import { ClassQuestions } from "@/components/teach/ClassQuestions";
import { StudentDetail } from "@/components/teach/StudentDetail";
import { scoreBar, scoreChip, scoreLevel, scoreTrack } from "@/components/teach/scoreColors";

type ReportError = "signIn" | "noAccess" | "notFound" | "loadFailed";
type QuizReportData = Omit<ClassReport, "passPct"> & { plays: number; passPct: number };

function pct(correct: number, answered: number): number {
  return answered ? Math.round((correct / answered) * 100) : 0;
}

function ago(iso: string | null, c: TeachCopy): string {
  if (!iso) return c.notStarted;
  const days = Math.floor((Date.now() - Date.parse(iso)) / 86_400_000);
  if (days <= 0) return c.today;
  if (days === 1) return c.yesterday;
  return c.daysAgo(days);
}

const playerKey = (s: ClassStudentRow) => `${s.name}|${s.joinedAt}`;

export function QuizReport({ code }: { code: string }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [report, setReport] = useState<QuizReportData | null>(null);
  const [error, setError] = useState<ReportError | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    setRefreshing(true);
    try {
      setReport(await quizFetch<QuizReportData>(user, `/api/quizzes/${code}/report`));
      setError(null);
    } catch (e) {
      const status = (e as QuizFetchError | null)?.status;
      setError(status === 401 ? "signIn" : status === 403 ? "noAccess" : status === 404 ? "notFound" : "loadFailed");
    } finally {
      setRefreshing(false);
    }
  }, [user, code]);

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(`${quizPath(code)}/report`)}`);
    else void load();
  }, [loading, user, router, code, load]);

  return <QuizReportView code={code} report={report} error={error} refreshing={refreshing} load={load} />;
}

export function QuizReportView({ code, report, error, refreshing, load }: {
  code: string;
  report: QuizReportData | null;
  error: ReportError | null;
  refreshing: boolean;
  load: () => Promise<void>;
}) {
  const { language } = useTranslation();
  const q = quizReportCopy[language];
  const c = useTeachCopy();
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const home = quizDashboardPath(code);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(quizUrl(code));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link is on screen to copy by hand.
    }
  };

  if (error && (!report || error !== "loadFailed")) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-12 text-center">
        <p role="alert" className="text-gray-900 dark:text-gray-50 font-semibold mb-2">{q[error]}</p>
        <Link href={home} className="text-sm underline text-gray-700 dark:text-gray-200">
          {q.back}
        </Link>
      </div>
    );
  }
  if (!report) {
    return <div className="flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-12 text-center text-sm text-gray-500 dark:text-gray-400">{q.loading}</div>;
  }

  const accuracy = pct(report.correct, report.answered);
  const card = "rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5";
  const stat = "min-w-0 [overflow-wrap:anywhere] rounded-lg bg-gray-100 dark:bg-gray-800 px-4 py-3";
  const players = report.memberCount;
  const playsText = report.plays.toLocaleString(c.locale);
  const playersText = players.toLocaleString(c.locale);
  // The report flattens the fallback category to "General" on question rows.
  // Preserve a custom topic called "General" if the author supplied one too.
  const localizeGeneral = report.topics.some((t) => t.key === "general") && !report.topics.some((t) => t.key === "General");
  const questions = localizeGeneral
    ? report.questions.map((item) => item.topic === "General" ? { ...item, topic: q.general } : item)
    : report.questions;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 py-8 max-w-4xl space-y-5">
        {error && <p role="alert" className="text-red-600 dark:text-red-400">{q[error]}</p>}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <Link href={home} className="text-sm text-gray-600 dark:text-gray-300 underline">
              {q.back}
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mt-2 break-words">{report.name}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {q.plays} <strong>{playsText}</strong> · {q.namedPlayers} <strong>{playersText}</strong>
            </p>
          </div>
          <div className={`${card} w-full sm:w-auto`}>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{q.share}</p>
            <p className="font-mono text-sm text-gray-900 dark:text-gray-50 mb-3 break-all">{quizLink(code)}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-100"
              >
                {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}{" "}
                <span aria-live="polite">{copied ? c.copied : c.copyLink}</span>
              </button>
              <button
                type="button"
                aria-expanded={showQr}
                onClick={() => setShowQr((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-100"
              >
                <QrCode className="w-4 h-4" aria-hidden="true" /> {q.qr}
              </button>
            </div>
            {showQr && (
              <div className="mt-3 inline-block rounded-lg bg-white dark:bg-gray-900 p-3">
                <QRCodeSVG value={quizUrl(code)} size={160} title={c.qrTitle(quizLink(code))} />
              </div>
            )}
          </div>
        </div>

        {players === 0 ? (
          <div className={card}>
            <p className="font-semibold text-gray-900 dark:text-gray-50 mb-1">{q.empty}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{q.emptyHint}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className={stat}>
                <p className="text-xs text-gray-600 dark:text-gray-300">{q.players}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-50">{playersText}</p>
              </div>
              <div className={stat}>
                <p className="text-xs text-gray-600 dark:text-gray-300">{q.plays}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-50">{playsText}</p>
              </div>
              <div className={stat}>
                <p className="text-xs text-gray-600 dark:text-gray-300">{c.questionsAnswered}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-50">{report.answered.toLocaleString(c.locale)}</p>
              </div>
              <div className={stat}>
                <p className="text-xs text-gray-600 dark:text-gray-300">{c.colAccuracy}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-50">{report.answered ? `${accuracy}%` : "-"}</p>
              </div>
              <div className={stat}>
                <p className="text-xs text-gray-600 dark:text-gray-300">{c.passedATest(report.passPct)}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-50">
                  {c.xOfY(report.passedATest, players)}
                </p>
              </div>
            </div>

            {report.topics.length > 0 && (
              <div className={card}>
                <h2 className="font-semibold text-gray-900 dark:text-gray-50 mb-1">{q.struggles}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{c.struggleBody(report.passPct)}</p>
                <div className="space-y-2.5">
                  {report.topics.map((t) => {
                    const p = pct(t.correct, t.answered);
                    const label = t.key === "general" ? q.general : t.label;
                    return (
                      <div key={t.key} className="grid grid-cols-[minmax(0,10rem)_1fr_3rem] sm:grid-cols-[minmax(0,14rem)_1fr_3rem] items-center gap-3 text-sm">
                        <span className="truncate text-gray-800 dark:text-gray-100" title={label}>
                          {label}
                        </span>
                        <div className={`h-2.5 rounded-sm ${scoreTrack}`} title={c.rightOfAnswered(t.correct, t.answered)}>
                          <div className={`h-2.5 rounded-sm ${scoreBar(scoreLevel(p, report.passPct))}`} style={{ width: `${p}%` }} />
                        </div>
                        <span className="text-right tabular-nums text-gray-800 dark:text-gray-100">{p}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {report.questions.length > 0 && <ClassQuestions questions={questions} quiz={q} />}

            <div className={`${card} relative overflow-x-auto`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-semibold text-gray-900 dark:text-gray-50">{q.players}</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{q.playerHint}</p>
                </div>
                <button type="button" onClick={() => void load()} className="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-300" disabled={refreshing}>
                  <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" /> {c.refresh}
                </button>
              </div>
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="text-left text-gray-500 dark:text-gray-400">
                    <th scope="col" className="font-normal py-2">{c.colName}</th>
                    <th scope="col" className="font-normal">{c.colLastActive}</th>
                    <th scope="col" className="font-normal">{c.colAnswered}</th>
                    <th scope="col" className="font-normal">{c.colAccuracy}</th>
                    <th scope="col" className="font-normal">{c.colBestTest}</th>
                    <th scope="col" className="w-6">
                      <span className="sr-only">{c.open}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.students.map((s, i) => (
                    <tr
                      key={`${s.name}-${i}`}
                      onClick={() => setSelectedKey(playerKey(s))}
                      className="border-t border-gray-100 dark:border-gray-800 text-gray-900 dark:text-gray-50 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/60"
                    >
                      <td className="py-2.5 pr-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedKey(playerKey(s));
                          }}
                          className="text-left font-medium underline-offset-2 hover:underline"
                        >
                          {s.name}
                        </button>
                      </td>
                      <td className="pr-3">{ago(s.lastActive, c)}</td>
                      <td className="pr-3 tabular-nums">{s.answered.toLocaleString(c.locale)}</td>
                      <td className="pr-3 tabular-nums">{s.answered ? `${pct(s.correct, s.answered)}%` : "-"}</td>
                      <td>
                        {s.bestTest ? (
                          <span className={`rounded-sm px-2 py-0.5 text-xs font-medium ${scoreChip(s.bestTest.pct >= report.passPct ? "good" : "near")}`}>
                            {s.bestTest.pct}%
                          </span>
                        ) : (
                          <span className="text-gray-500 dark:text-gray-400">{c.noTestYet}</span>
                        )}
                      </td>
                      <td className="text-gray-400">
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <StudentDetail student={report.students.find((s) => playerKey(s) === selectedKey) ?? null} report={{ ...report, questions }} onClose={() => setSelectedKey(null)} quiz={q} />
          </>
        )}
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {q.footer(code)}
        </p>
      </div>
    </div>
  );
}
