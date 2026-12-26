"use client";

import { takeAchievementCelebration } from "@/lib/achievementCelebration";
import { Fireworks } from "@/components/Fireworks";
import { AchievementCelebration } from "@/components/AchievementCelebration";
import { testProgress } from "@/lib/v2/testProgress";
import { examUi } from "@/lib/examUi";
import { createT, interfaceForTest } from "@/i18n";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ExamV2Config, TestResultV2 } from "@/lib/v2/types";
import { getQuestionIndex, getStimulus } from "@/lib/v2/bank";
import { getSectionV2, v2Routes } from "@/lib/v2/registry";
import { scaleFor } from "@/lib/v2/scales";
import { drillForResultDomain } from "@/lib/v2/training";
import { useV2Store, resultsForExam } from "@/store/useV2Store";
import { useHydration } from "@/hooks/useHydration";
import { getTigerAsset } from "@/lib/tigerAssets";
import { QuestionView } from "./QuestionView";
import { DailyRankCard } from "@/components/DailyRank";
import { useV2Ui } from "@/lib/v2/ui";

export function ResultsV2({ exam, testNumber }: { exam: ExamV2Config; testNumber: number }) {
  const ui = useV2Ui();
  const t = ui.results;
  const routes = v2Routes(exam);
  const hydrated = useHydration();
  const results = useV2Store((s) => s.results);
  const byId = useMemo(() => getQuestionIndex(exam.id), [exam.id]);
  const history = useMemo(() => resultsForExam(results, exam.id).filter((r) => r.testNumber === testNumber), [results, exam.id, testNumber]);
  const [filter, setFilter] = useState<"wrong" | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const [sectionFilter, setSectionFilter] = useState<string>("all");

  const result: TestResultV2 | undefined = history[0];
  const progress = result && testProgress(exam, result);
  const [earnedResult, setEarnedResult] = useState<string | null>(null);
  useEffect(() => {
    if (!hydrated || !result) return;
    const eventId = `v2:${result.key}:${result.completedAt}`;
    if (takeAchievementCelebration(eventId) && progress?.complete) {
      setEarnedResult(eventId);
    }
  }, [hydrated, result, progress?.complete]);
  const earned = !!result && earnedResult === `v2:${result.key}:${result.completedAt}`;

  if (!hydrated) return <div className="p-8 text-center text-gray-600 dark:text-gray-300">{ui.common.loading}</div>;
  if (!result || !progress) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12 text-center">
        <h1 className="text-xl font-bold">{t.noResultYet(testNumber)}</h1>
        <Link href={routes.test(testNumber)} className="mt-4 inline-block rounded-xl bg-brand px-5 py-3 font-bold text-white">{t.takeTheTest}</Link>
      </div>
    );
  }

  const previous = history[1];
  const delta = previous ? Number((progress.score - testProgress(exam, previous).score).toFixed(2)) : null;
  const fullMarks = exam.id === "timestables" && progress.score === 100;
  const scoreLabel = exam.copy.scoreLabel ?? t.compositeEstimate(exam.composite.name);
  const eyebrow = t.eyebrow(exam.shortName, testNumber);
  const lang = exam.language ?? "en";
  const weakest = [...result.sections]
    .flatMap((s) => Object.entries(s.byDomain).map(([domain, v]) => ({ domain, section: s.section, pct: v.total ? v.correct / v.total : 1, ...v })))
    .filter((d) => d.total > 0)
    .sort((a, b) => a.pct - b.pct)[0];
  const weakDrill = weakest ? drillForResultDomain(exam, weakest.section, weakest.domain, result.items, byId) : undefined;

  // Number each item within its section, in the order it was presented.
  const numbers = new Map<string, number>();
  const counters: Record<string, number> = {};
  for (const it of result.items) numbers.set(it.id, (counters[it.section] = (counters[it.section] ?? 0) + 1));
  const items = result.items.filter((it) => byId.has(it.id) && (filter === "all" || !it.correct) && (sectionFilter === "all" || it.section === sectionFilter));

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
      {earned && (exam.passPct !== undefined || fullMarks) && <Fireworks duration={5000} />}
      {progress.complete ? (
        <AchievementCelebration
          examId={exam.id}
          earned={earned}
          headingLevel={1}
          className="mt-4"
          eyebrow={eyebrow}
          title={fullMarks ? t.fullMarks : exam.passPct !== undefined ? createT(interfaceForTest(lang))("dashboard.stampPassed") : t.testComplete}
          description={t.correctOfTotal(progress.raw, progress.total)}
          detail={
            <>
              <span className="block text-4xl font-black tabular-nums">{progress.score}{exam.composite.unit}</span>
              <span className="block mt-1">{scoreLabel}</span>
              {delta !== null && <span className="block mt-1">{t.vsLastAttempt(delta)}</span>}
            </>
          }
        >
          <Link href={`${routes.dashboard}?completed=test:${testNumber}`} className="v2-tap flex items-center justify-center rounded-xl bg-brand px-4 py-3 font-bold text-white">{t.seeYourProgress}</Link>
          <a href="#result-breakdown" className="v2-tap flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200">{t.reviewYourAnswers}</a>
        </AchievementCelebration>
      ) : (
        <>
          <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-dark">{eyebrow}</h1>
          <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-2">
            <Image src={getTigerAsset(exam.id, 4)} alt="" width={80} height={80} className="h-20 w-20 shrink-0 object-contain" />
            <div>
              <div className="text-5xl font-black tabular-nums md:text-6xl">{progress.score}{exam.composite.unit}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{scoreLabel}</div>
            </div>
            {delta !== null && (
              <div className={`rounded-full px-3 py-1 text-sm font-bold ${delta >= 0 ? "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300" : "bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300"}`}>
                {t.vsLastAttempt(delta)}
              </div>
            )}
            {exam.passPct !== undefined && (
              <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {examUi(lang).needToPass(exam.passPct)}
              </div>
            )}
          </div>
        </>
      )}
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{exam.copy.scoreNote}</p>
      {result.timing === "untimed" && <p className="mt-1 text-sm font-semibold">{t.untimedNote}</p>}
      {result.length === "half" && <p className="mt-1 text-sm font-semibold">{t.halfLengthNote}</p>}
      <DailyRankCard className="mt-4" />

      <div id="result-breakdown" className="mt-6 grid gap-4 md:grid-cols-2">
        {result.sections.map((s) => {
          const def = getSectionV2(exam, s.section);
          const scale = scaleFor(def, s.byModule);
          const capped = scale !== def.scale;
          return (
            <div key={s.section} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-baseline justify-between">
                <div className="font-bold">{def.name}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{t.correctOfTotal(s.raw, s.total)}</div>
              </div>
              <div className="mt-1 text-3xl font-black tabular-nums">
                {s.scaled}{scale.max === 100 && scale.min === 0 ? "%" : ""}{" "}
                {scale.band > 0 && <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{t.scoreBand(Math.max(scale.min, s.scaled - scale.band), Math.min(scale.max, s.scaled + scale.band))}</span>}
              </div>
              {result.length === "blocks" ? (
                <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  {s.byModule.map((block, i) => <li key={i}>{ui.dashboard.rowLabel(ui.runner.blockOf(i + 1), t.correctOfTotal(block.raw, block.total))}</li>)}
                </ul>
              ) : <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {s.byModule.map((m) => t.moduleLine(m.module, m.variant, m.raw, m.total)).join(" · ")}
              </div>}
              {capped && (
                <p className="mt-2 text-xs font-medium text-amber-800 dark:text-amber-300">
                  {t.cappedNote(scale.max, Math.round((def.modules.find((m) => m.adaptive)?.adaptive?.threshold ?? 0.6) * 100), def.scale.max)}
                </p>
              )}
              <div className="mt-4 space-y-2">
                {def.domains.map((d) => {
                  const v = s.byDomain[d] ?? { correct: 0, total: 0 };
                  const pct = v.total ? Math.round((v.correct / v.total) * 100) : 0;
                  return (
                    <div key={d}>
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-gray-700 dark:text-gray-200">{exam.domainLabels[d] ?? d}</span>
                        <span className="tabular-nums text-gray-500 dark:text-gray-400">{v.correct}/{v.total}</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                        <div className={`h-full rounded-full ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-400" : "bg-red-400"}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {weakDrill && weakest && (
        <div className="mt-6 rounded-2xl border border-brand bg-brand-light p-5">
          <div className="text-sm font-semibold uppercase tracking-wide text-brand-dark">{t.yourNextStep}</div>
          <div className="mt-1 font-bold">{t.drillTonight(weakDrill.name)}</div>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-200">
            {t.nextStepBody(weakest.correct, weakest.total, exam.domainLabels[weakest.domain])}
          </p>
          <Link href={routes.drill(weakDrill.key)} className="v2-tap mt-3 inline-flex items-center justify-center rounded-xl bg-brand px-5 text-sm font-bold text-white">{t.startTheDrill}</Link>
        </div>
      )}

      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">{t.review}</h2>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <select aria-label={t.filterBySection} value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)} className="v2-tap rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <option value="all">{t.allSections}</option>
              {exam.sections.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}
            </select>
            <div className="flex gap-1">
              <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={`v2-tap rounded-lg px-3 font-semibold ${filter === "all" ? "bg-brand text-white" : "bg-gray-100 dark:bg-gray-800"}`}>{t.filterAll}</button>
              <button type="button" aria-pressed={filter === "wrong"} onClick={() => setFilter("wrong")} className={`v2-tap rounded-lg px-3 font-semibold ${filter === "wrong" ? "bg-brand text-white" : "bg-gray-100 dark:bg-gray-800"}`}>{t.filterMissed}</button>
            </div>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {items.length === 0 && <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center text-sm text-gray-500 dark:text-gray-400">{t.nothingToShow}</div>}
          {items.map((it) => {
            const q = byId.get(it.id);
            if (!q) return null;
            const isOpen = open === it.id;
            return (
              <div key={it.id} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : it.id)} className="v2-tap flex w-full items-center gap-3 px-4 text-left">
                  <span className="sr-only">{it.correct ? t.srCorrect : t.srIncorrect}</span>
                  <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${it.correct ? "bg-green-500" : "bg-red-400"}`} />
                  <span className="min-w-0 flex-1 truncate text-sm">
                    <span className="font-semibold">{getSectionV2(exam, it.section).shortName} {numbers.get(it.id)}</span>
                    <span className="text-gray-500 dark:text-gray-400"> · {exam.domainLabels[it.domain] ?? it.domain}{q.skill ? ` · ${q.skillLabel ?? q.skill}` : ""}</span>
                  </span>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-gray-500 dark:text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />}
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-4">
                    <QuestionView question={q} stimulus={getStimulus(exam.id, q)} optionOrder={(q.options ?? []).map((_, k) => k)} answer={it.answer} onAnswer={() => {}} reveal disabled layout="stack" compact />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-2 sm:flex-row">
        <Link href={routes.test(testNumber)} className="v2-tap flex flex-1 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">{t.retakeTest(testNumber)}</Link>
        <Link href={routes.dashboard} className="v2-tap flex flex-1 items-center justify-center rounded-xl border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-semibold">{t.backToDashboard}</Link>
      </div>
    </div>
  );
}
