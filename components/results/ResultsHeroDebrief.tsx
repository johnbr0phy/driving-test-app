"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AchievementCelebration } from "@/components/AchievementCelebration";
import { takeAchievementCelebration } from "@/lib/achievementCelebration";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Fireworks } from "@/components/Fireworks";
import { ShareButton } from "@/components/ShareButton";
import { DailyRankCard } from "@/components/DailyRank";
import { getTigerFace } from "@/lib/resultsCopy";
import type { ReadyTestResults } from "@/hooks/useTestResults";
import { useStore } from "@/store/useStore";
import { getExamById, isMockTest } from "@/lib/exams";

// Results hero — "The Debrief": no PASSED/FAILED stamp anywhere. The tiger
// speaks as a coach, the score is a needle on a readiness meter (Building →
// Close → Ready), and the fail headline is always distance-to-pass in
// answers, not a percentage. A first attempt that doesn't pass gets the
// "Baseline set" frame instead — a baseline can't be failed.
// A score well short of the pass line (the red "Building" band) drops the
// distance-to-pass headline, and while the person still has training left the
// copy says where the missed questions get explained: the training sets.
export function ResultsHeroDebrief({
  results,
  onDrill,
  onNextLocked,
  categoryLabels,
}: {
  results: ReadyTestResults;
  onDrill: () => void;
  onNextLocked: () => void;
  /** A registry exam's own (localized) category labels; the DMV's come from i18n. */
  categoryLabels?: Record<string, string>;
}) {
  const router = useRouter();
  const [showFireworks, setShowFireworks] = useState(false);
  const [earned, setEarned] = useState(false);
  const checkedResult = useRef<string | null>(null);

  const {
    testId,
    score,
    totalQuestions,
    percentage,
    passed,
    passPct,
    passScore,
    testSession,
    attemptNumber,
    improvement,
    isNewBest,
    bestPercentage,
    weakCategories,
    hasNextTest,
    nextTestId,
    nextTestIsLocked,
    routes,
    displayTestNumber,
    t,
    language,
  } = results;

  useEffect(() => {
    if (checkedResult.current === testSession.id) return;
    checkedResult.current = testSession.id;
    const newlyCompleted = takeAchievementCelebration(testSession.id);
    setEarned(passed === true && newlyCompleted);
    setShowFireworks(passed === true && newlyCompleted);
  }, [passed, testSession.id]);

  const progressLabel = { en: "See your progress", es: "Ver tu progreso", vi: "Xem tiến độ của bạn", ko: "내 진행 상황 보기", zh: "查看你的进步", de: "Fortschritt ansehen", fr: "Voir votre progression", it: "Vedi i tuoi progressi", pl: "Zobacz postępy", nl: "Bekijk je voortgang", pt: "Ver o progresso", sv: "Se dina framsteg", da: "Se dit fremskridt", nb: "Se framgangen din", fi: "Katso edistymisesi", hu: "Haladásod megtekintése", ro: "Vezi progresul tău", el: "Δες την πρόοδό σου" }[language];
  const completedLabel = { en: "Practice test complete", es: "Prueba de práctica completada", vi: "Hoàn thành bài thi thử", ko: "모의시험 완료", zh: "模拟考试完成", de: "Übungstest geschafft", fr: "Test d'entraînement terminé", it: "Test di esercitazione completato", pl: "Test próbny ukończony", nl: "Oefentoets klaar", pt: "Teste de treino concluído", sv: "Övningsprovet är klart", da: "Øvelsesprøve klaret", nb: "Øvingsprøve fullført", fi: "Harjoituskoe tehty", hu: "Gyakorló teszt kész", ro: "Test de exersare terminat", el: "Το τεστ εξάσκησης ολοκληρώθηκε" }[language];

  const rawScoreLabel = { en: "Raw practice score only. The exam owner does not publish a numeric passing threshold.", es: "Solo puntuación de práctica sin escala. El organizador del examen no publica una nota mínima numérica.", vi: "Chỉ là điểm luyện tập thô. Đơn vị tổ chức kỳ thi không công bố ngưỡng điểm đậu bằng số.", ko: "연습 원점수만 표시해요. 시험 주관 기관은 숫자로 된 합격 기준을 공개하지 않아요.", zh: "仅为练习原始分。考试主办方未公布数字及格线。", de: "Nur reine Übungspunktzahl. Der Prüfungsanbieter veröffentlicht keine zahlenmäßige Bestehensgrenze.", fr: "Score brut d'entraînement uniquement. L'organisme de l'examen ne publie pas de seuil de réussite chiffré.", it: "Solo punteggio grezzo di esercitazione. L'ente d'esame non pubblica una soglia numerica di superamento.", pl: "Tylko surowy wynik próbny. Organizator egzaminu nie publikuje liczbowego progu zdawalności.", nl: "Alleen een ruwe oefenscore. De examenaanbieder publiceert geen numerieke slaaggrens.", pt: "Apenas pontuação bruta de treino. A entidade do exame não publica uma nota mínima numérica.", sv: "Endast rå övningspoäng. Provets ägare publicerar ingen numerisk godkäntgräns.", da: "Kun rå øvelsesscore. Prøvens udbyder offentliggør ikke en numerisk beståelsesgrænse.", nb: "Bare rå øvingspoengsum. Eksamenseieren publiserer ingen tallfestet beståttgrense.", fi: "Vain harjoituksen raakapisteet. Kokeen järjestäjä ei julkaise numeerista läpäisyrajaa.", hu: "Csak nyers gyakorlópontszám. A vizsga gazdája nem tesz közzé számszerű sikerességi határt.", ro: "Doar scor brut de exersare. Organizatorul examenului nu publică un prag numeric de promovare.", el: "Μόνο ακατέργαστη βαθμολογία εξάσκησης. Ο φορέας της εξέτασης δεν δημοσιεύει αριθμητικό όριο επιτυχίας." }[language];
  const rawScoreOnly = passPct === null;
  const answersFromPass = passScore === null ? 0 : Math.max(passScore - score, 1);
  const missCount = totalQuestions - score;
  // The amber band: the last 15 points before the pass mark.
  const closeAt = passPct === null ? 0 : Math.max(passPct - 15, 0);
  const isBaseline = !rawScoreOnly && !passed && attemptNumber === 1;
  const isLow = !rawScoreOnly && !passed && percentage < closeAt;

  // True while any training set of this test is unfinished. Every test
  // question lives in a training set, so the misses get explained there.
  const trainingSets = useStore((s) => s.trainingSets);
  // The first unfinished set in dashboard order is where "Start training"
  // goes: for someone new that is a free set, never the Premium last one.
  const nextTrainingSet = useMemo(() => {
    const exam = routes.id === "dmv" ? undefined : getExamById(routes.id);
    if (routes.id !== "dmv" && !exam) return null;
    const sets = exam
      ? exam.trainingSets.map((s) => ({ id: s.id, setNumber: s.setNumber, size: s.size }))
      : [1, 2, 3, 4].map((id) => ({ id, setNumber: id, size: 50 }));
    return sets.find((s) => (trainingSets[s.id]?.masteredIds.length ?? 0) < s.size)?.setNumber ?? null;
  }, [routes.id, trainingSets]);
  // On a registry exam, only say the misses are "explained in the training
  // sets ahead" when one really is: a missed question that lives in a
  // training set the person hasn't finished. A full-length mock is the last
  // dashboard step (nothing is ahead of it), and some questions are never in
  // training (RBT's scenarios, `trainingExcludePrefix`).
  const trainingAhead = useMemo(() => {
    if (nextTrainingSet === null) return false;
    if (routes.id === "dmv") return true;
    const exam = getExamById(routes.id);
    if (!exam) return false;
    if (isMockTest(exam, displayTestNumber(testId)) || (exam.statePracticeCount && testId === exam.idBase + 1)) return false;
    return testSession.answers.some((a, i) => {
      if (a.isCorrect) return false;
      const q = testSession.questions[i];
      if (!q) return false;
      if (exam.trainingExcludePrefix && q.questionId.startsWith(exam.trainingExcludePrefix)) return false;
      const set = exam.trainingSets.find((s) => s.categories.includes(q.category));
      if (!set) return false;
      const mastered = trainingSets[set.id]?.masteredIds ?? [];
      return mastered.length < set.size && !mastered.includes(q.questionId);
    });
  }, [nextTrainingSet, routes.id, testId, displayTestNumber, testSession, trainingSets]);

  // Coach line + supporting sentence, picked from what the data supports.
  const byWrong = [...weakCategories].sort((a, b) => b.wrong - a.wrong);
  const topTwoWrong = byWrong.slice(0, 2).reduce((sum, c) => sum + c.wrong, 0);
  const concentrated =
    missCount >= 5 && weakCategories.length > 2 && topTwoWrong >= Math.ceil(missCount * 0.6);

  let coachLine: string;
  let coachSub: string;
  if (rawScoreOnly) {
    coachLine = completedLabel;
    coachSub = rawScoreLabel;
  } else if (passed) {
    coachLine = score === totalQuestions ? t("results.debriefPerfectCoach") : t("results.debriefPassCoach");
    coachSub =
      missCount > 0 && weakCategories[0]
        ? t("results.debriefPassSubWeak").replace("{{cat}}", categoryLabels?.[weakCategories[0].category] ?? t(`categories.${weakCategories[0].category}`))
        : t("results.debriefPassSubClean");
  } else {
    coachLine = isLow
      ? t("results.debriefLowCoach")
      : answersFromPass === 1
        ? t("results.debriefFailCoachOne")
        : t("results.debriefFailCoach").replace("{{n}}", String(answersFromPass));
    const improved = attemptNumber > 1 && improvement > 0;
    coachSub = trainingAhead && (isLow || (!concentrated && !improved))
      ? t("results.debriefFailSubTraining")
      : concentrated
      ? t("results.debriefFailSubConcentrated")
          .replace("{{m}}", String(topTwoWrong))
          .replace("{{k}}", String(missCount))
      : attemptNumber > 1 && improvement > 0
        ? t("results.debriefFailSubImproved").replace("{{imp}}", String(improvement))
        : t("results.debriefFailSubGeneric");
  }

  const drillLabel =
    missCount === 1 ? t("results.drillCtaOne") : t("results.drillCta").replace("{{n}}", String(missCount));
  const passGhostLabel =
    missCount === 1 ? t("results.passGhostOne") : t("results.passGhost").replace("{{n}}", String(missCount));

  const startNext = () => {
    if (!hasNextTest) router.push(routes.stats);
    else if (nextTestIsLocked) onNextLocked();
    else router.push(routes.test(nextTestId));
  };
  const passCtaLabel = !hasNextTest
    ? t("results.viewFullStats")
    : nextTestIsLocked
      ? t("results.nextTestUnlockButton")
      : routes.stateTestLabel ? `Next: ${routes.stateTestLabel(nextTestId)}`
      : t("results.passCta").replace("{{n}}", String(displayTestNumber(nextTestId)));

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      {showFireworks && (
        <Fireworks duration={3000} intensity="full" onComplete={() => setShowFireworks(false)} />
      )}

      <div className="relative container mx-auto px-4 pt-8 pb-4 max-w-lg md:max-w-2xl lg:max-w-4xl space-y-3">
        {passed || rawScoreOnly ? (
          <AchievementCelebration
            examId={routes.id}
            earned={earned}
            headingLevel={1}
            eyebrow={completedLabel}
            title={coachLine}
            description={coachSub}
            detail={<><span className="block text-3xl font-extrabold tabular-nums">{percentage}%</span><span>{t("results.chipCorrect").replace("{{score}}", String(score)).replace("{{total}}", String(totalQuestions))}</span></>}
          >
            <Button asChild className="h-12 w-full bg-brand text-base font-bold text-white hover:bg-brand-hover">
              <Link href={`${routes.dashboard}?completed=${encodeURIComponent(`test:${displayTestNumber(testId)}`)}`}>{progressLabel}</Link>
            </Button>
            <Button variant="outline" onClick={startNext} className="h-12 w-full bg-white font-semibold dark:bg-gray-900">{passCtaLabel}</Button>
            <div className="flex flex-wrap gap-2">
              {missCount > 0 && <Button variant="ghost" onClick={onDrill} className="h-11 flex-1 whitespace-normal">{passGhostLabel}</Button>}
              <ShareButton score={score} totalQuestions={totalQuestions} percentage={percentage} passed={passed === true} testId={testId} stateCode={testSession.state} className="h-11 flex-1 border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800" />
            </div>
          </AchievementCelebration>
        ) : (
        <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 pt-4 pb-5 shadow-sm">
          {isBaseline ? (
            <>
              <div className="text-[11px] font-bold uppercase tracking-widest text-brand-dark">
                {t("results.baselineEyebrow")}
              </div>
              <div className="flex items-start gap-3 mt-1">
                <div className="flex-1">
                  <div className="text-4xl font-black tracking-tight text-gray-900 dark:text-gray-50 leading-none">
                    {percentage}
                    <span className="text-2xl font-bold text-gray-500 dark:text-gray-400">%</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-snug">{t(trainingAhead ? "results.baselineSubTraining" : "results.baselineSub")}</p>
                </div>
                <Image
                  src={getTigerFace(percentage, routes.id)}
                  alt="Tiger coach"
                  width={56}
                  height={56}
                  className="w-14 h-14 shrink-0"
                  priority
                />
              </div>
            </>
          ) : (
            <div className="flex items-start gap-3">
              <Image
                src={getTigerFace(percentage, routes.id)}
                alt="Tiger coach"
                width={48}
                height={48}
                className="w-12 h-12 shrink-0"
                priority
              />
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-50 leading-snug">{coachLine}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-snug">{coachSub}</p>
              </div>
            </div>
          )}

          {/* Readiness meter — the score is a position, not a verdict */}
          <div className="mt-10">
            <div className="relative">
              <div className="flex h-2.5 rounded-full overflow-hidden">
                <div className="bg-red-100 dark:bg-red-900" style={{ width: `${closeAt}%` }} />
                <div className="bg-amber-100 dark:bg-amber-900" style={{ width: `${(passPct ?? 0) - closeAt}%` }} />
                <div className="bg-green-100 dark:bg-green-900" style={{ width: `${100 - (passPct ?? 0)}%` }} />
              </div>
              <div className="absolute top-2.5 w-px h-2.5 bg-gray-300 dark:bg-gray-600" style={{ left: `${passPct}%` }} />
              <div
                className="absolute -top-7 flex flex-col items-center -translate-x-1/2"
                style={{ left: `${Math.min(Math.max(percentage, 4), 96)}%` }}
              >
                <div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[11px] font-bold rounded-md px-1.5 py-0.5 tabular-nums whitespace-nowrap">
                  {percentage}%
                </div>
                <div className="w-0.5 h-[18px] bg-gray-900 dark:bg-gray-100 rounded-full" />
              </div>
            </div>
            <div className="flex justify-between text-[9px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1.5">
              <span>{t("results.meterBuilding")}</span>
              <span className="pl-8">{t("results.meterClose")}</span>
              <span>{t("results.meterReady").replace("{{pct}}", String(passPct))}</span>
            </div>
          </div>
        </div>
        )}

        {/* Today's rank, right under the result (lib/dailyRank.ts). */}
        <DailyRankCard />

        <div className="flex gap-1.5 flex-wrap">
          {!passed && !rawScoreOnly && <span className="rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:text-gray-300">
            {t("results.chipCorrect")
              .replace("{{score}}", String(score))
              .replace("{{total}}", String(totalQuestions))}
          </span>}
          {attemptNumber > 1 && improvement > 0 && (
            <span className="rounded-full bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-2.5 py-1 text-[11px] font-medium text-green-700 dark:text-green-300">
              {t("results.chipVsFirst").replace("{{n}}", String(improvement))}
            </span>
          )}
          {isNewBest ? (
            <span className="rounded-full bg-brand-light border border-brand-border-light px-2.5 py-1 text-[11px] font-medium text-brand-dark">
              {t("results.chipNewBest")}
            </span>
          ) : (
            attemptNumber > 1 && (
              <span className="rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:text-gray-300">
                {t("results.chipBest").replace("{{pct}}", String(bestPercentage))}
              </span>
            )
          )}
        </div>

        {passed || rawScoreOnly ? null : isLow && nextTrainingSet !== null ? (
          // Well short of the pass line with training left: lead with training.
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              onClick={() => router.push(routes.training(nextTrainingSet))}
              className="w-full sm:flex-1 h-12 bg-brand text-white hover:bg-brand-hover font-bold text-base"
            >
              {t("results.trainCta")}
            </Button>
            <Button
              variant="outline"
              onClick={onDrill}
              className="w-full sm:flex-1 h-12 bg-white dark:bg-gray-900 font-semibold text-gray-700 dark:text-gray-200"
            >
              {isBaseline ? t("results.baselineGhost") : drillLabel}
            </Button>
          </div>
        ) : isBaseline ? (
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              onClick={() => router.push(routes.test(testId))}
              className="w-full sm:flex-1 h-12 bg-brand text-white hover:bg-brand-hover font-bold text-base"
            >
              {t("results.baselineCta").replace("{{pct}}", String(percentage))}
            </Button>
            <Button
              variant="outline"
              onClick={onDrill}
              className="w-full sm:flex-1 h-12 bg-white dark:bg-gray-900 font-semibold text-gray-700 dark:text-gray-200"
            >
              {t("results.baselineGhost")}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              onClick={onDrill}
              className="w-full sm:flex-1 h-12 bg-brand text-white hover:bg-brand-hover font-bold text-base"
            >
              {drillLabel}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push(routes.test(testId))}
              className="w-full sm:flex-1 h-12 bg-white dark:bg-gray-900 font-semibold text-gray-700 dark:text-gray-200"
            >
              {t("results.retakeGhost")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
