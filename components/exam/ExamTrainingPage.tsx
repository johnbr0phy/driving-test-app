"use client";

import { trackLayoutCompletion } from "@/lib/funnel";

import { useState, useEffect, useLayoutEffect, Suspense, useRef, useCallback } from "react";
import { noteStatsSource } from "@/lib/statsViews";
import { usePathname, useRouter, useSearchParams, useParams } from "next/navigation";
import { TrainingCard } from "@/components/TrainingCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShareButton } from "@/components/ShareButton";
import { useStore } from "@/store/useStore";
import { shuffleQuestionOptions } from "@/lib/shuffleOptions";
import { recordClassAnswer } from "@/lib/classProgress";
import { DailyRankCard } from "@/components/DailyRank";
import { useClassMissRecovery } from "@/components/exam/ClassMissRecovery";
import { getExamTrainingSetQuestions, getNextExamTrainingSetQuestion } from "@/lib/examTestGenerator";
import { ExamConfig, examSetId, trainingPartName, trainingParts } from "@/lib/exams";
import { Question } from "@/types";
import { useHydration } from "@/hooks/useHydration";
import { useSound } from "@/hooks/useSound";
import { Fireworks } from "@/components/Fireworks";
import { AchievementCelebration } from "@/components/AchievementCelebration";
import { AccessibleOverlay } from "@/components/AccessibleOverlay";
import { FocusBar } from "@/components/FocusBar";
import Link from "next/link";
import { useTranslation } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useGuestPrompt } from "@/hooks/useGuestPrompt";
import { GuestPromptStep } from "@/components/GuestPromptStep";
import { useSharePrompt } from "@/hooks/useSharePrompt";
import { SharePromptStep } from "@/components/SharePromptStep";
import { useIsPremium } from "@/hooks/useIsPremium";
import { v1GuestCounts } from "@/components/GuestSaveCard";
import { useLocalizedExam } from "@/hooks/useLocalizedExam";
import { useTestSetMigration } from "@/hooks/useTestSetMigration";
import { useExamLocks } from "@/hooks/useExamLocks";
import { ExamLockScreen } from "@/components/exam/ExamLockScreen";

// Shared training page for registry exams: the DMV training page (set mode
// with mastery + wrong-answer queue, set-complete share card) on the exam's
// content-area sets. Set mode only, no state selection. The final training
// step is Premium (lib/examLocks.ts) and shows ExamLockScreen.
function ExamTrainingContent({ exam: source }: { exam: ExamConfig }) {
  const { exam, routes, ui, lang, interfaceLang } = useLocalizedExam(source);
  const router = useRouter();
  const searchParams = useSearchParams();
  const hydrated = useHydration();
  const { playCorrectSound, playIncorrectSound } = useSound();
  const { t, language } = useTranslation();

  const isGuest = useStore((state) => state.isGuest);
  const completedTests = useStore((state) => state.completedTests);
  const trainingAnswerHistory = useStore((state) => state.trainingAnswerHistory);
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  // Signed-out visitors get the sign-up prompt in place of a question now and then.
  const guestPrompt = useGuestPrompt(!authLoading && !user, "training");
  // Non-paying people on a roll get John's "tell a friend" ask the same way.
  const { isPremium, ready: premiumReady } = useIsPremium();
  const examAnswered = v1GuestCounts(exam.stateCode, completedTests, trainingAnswerHistory).answered;
  const sharePrompt = useSharePrompt(premiumReady && !isPremium && language === "en", examAnswered, "training");
  useClassMissRecovery(exam.id);
  useTestSetMigration(exam);

  const training = useStore((state) => state.training);
  const trainingSets = useStore((state) => state.trainingSets);
  const answerTrainingQuestion = useStore((state) => state.answerTrainingQuestion);
  const answerTrainingSetQuestion = useStore((state) => state.answerTrainingSetQuestion);
  const getTrainingSetProgress = useStore((state) => state.getTrainingSetProgress);
  const resetTrainingSet = useStore((state) => state.resetTrainingSet);
  const isOnboardingComplete = useStore((state) => state.isOnboardingComplete);

  // Set number from /<exam>/practice/[n] (1.., one per content area)
  const params = useParams();
  const setParam = (params.n as string | undefined) ?? searchParams.get('set');
  // An old /training?set=n link redirects here with ?set= still on; drop it.
  useEffect(() => {
    if (!params.n || !searchParams.has('set')) return;
    const rest = new URLSearchParams(searchParams.toString());
    rest.delete('set');
    router.replace(`${window.location.pathname}${rest.size ? `?${rest}` : ''}`);
  }, [params.n, searchParams, router]);
  const setNumber = setParam ? parseInt(setParam) : null;
  const isSetMode = setNumber !== null && setNumber >= 1 && setNumber <= exam.trainingSets.length;
  const setDef = isSetMode && setNumber ? exam.trainingSets.find((s) => s.setNumber === setNumber) : undefined;
  // Store IDs are namespaced per exam (see examSetId)
  const setId = isSetMode && setNumber ? examSetId(exam, setNumber) : null;
  // Sets over about 60 questions run in parts (?part=N); progress stays on the set.
  const setParts = setDef ? trainingParts(setDef) : [];
  const isSplit = setParts.length > 1;
  const partParam = parseInt(searchParams.get('part') ?? '');
  const partInfo = isSplit ? setParts.find((p) => p.part === partParam) : undefined;
  const part = partInfo?.part;
  const partQuestionIds = isSplit && setNumber && part
    ? getExamTrainingSetQuestions(exam, setNumber, part, lang).map((q) => q.questionId)
    : null;

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  // Track current question ID in a ref for reliable access in loadNextQuestion
  // This avoids stale closure issues with the currentQuestion state
  const currentQuestionIdRef = useRef<string | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showSetComplete, setShowSetComplete] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const retryButtonRef = useRef<HTMLButtonElement>(null);
  const resetConfirmRef = useRef<HTMLDivElement>(null);

  // The confirm sits low in a tall card: bring it on screen so Try Again visibly does something.
  useEffect(() => {
    if (!showResetConfirm) return;
    const box = resetConfirmRef.current;
    box?.scrollIntoView({ block: "center", behavior: "smooth" });
    box?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
  }, [showResetConfirm]);
  const [earnedCompletion, setEarnedCompletion] = useState(false);
  const pendingCompletion = useRef(false);

  // Get current set progress
  const setProgress = isSetMode && setId ? getTrainingSetProgress(setId) : null;
  const setData = isSetMode && setId ? (trainingSets[setId] || { masteredIds: [], wrongQueue: [] }) : null;
  // In a part, show that part's progress rather than the whole set's.
  const partProgress = partQuestionIds && setData
    ? (() => {
        const correct = setData.masteredIds.filter((id) => partQuestionIds.includes(id)).length;
        return { correct, total: partQuestionIds.length, complete: correct >= partQuestionIds.length };
      })()
    : null;
  const progress = partProgress ?? setProgress;
  // First unfinished part of the set, preferring the ones after this part.
  const unfinishedPart = (after: number) => {
    if (!setNumber) return undefined;
    const mastered = setData?.masteredIds ?? [];
    const open = setParts.filter((p) =>
      getExamTrainingSetQuestions(exam, setNumber, p.part, lang).some((q) => !mastered.includes(q.questionId))
    );
    return open.find((p) => p.part > after) ?? open.find((p) => p.part !== after);
  };

  // Premium: the exam's last training steps (lib/examLocks.ts), unless this person already has
  // work in it. Decided once the account has loaded (locks.settled).
  const locks = useExamLocks(source, true);
  const accessLocked = !!setDef && (!isSplit || !!part) && locks.partLocked({ set: setDef, part: part ?? 1 });

  // Registry exams only have set mode. The DMV free-practice mode (no set) writes to the
  // shared onboarding counters that DMV Set 1 falls back on, so a visit
  // without a valid set goes back to the dashboard instead of answering there.
  useEffect(() => {
    if (hydrated && !isSetMode) router.replace(routes.dashboard);
  }, [hydrated, isSetMode, router, routes.dashboard]);

  // A split set opened without a valid part (the results plan links to the
  // set) goes to its first unfinished part.
  const needsPart = hydrated && isSplit && !part;
  useEffect(() => {
    if (needsPart && setNumber) router.replace(routes.training(setNumber, unfinishedPart(0)?.part ?? 1));
  }, [needsPart]); // eslint-disable-line react-hooks/exhaustive-deps

  // Moving on to the next part keeps this page mounted: start it fresh.
  const firstPartRender = useRef(true);
  useLayoutEffect(() => {
    if (firstPartRender.current) {
      firstPartRender.current = false;
      return;
    }
    setShowSetComplete(false);
    setEarnedCompletion(false);
    pendingCompletion.current = false;
    setShowFireworks(false);
    setShowResetConfirm(false);
    currentQuestionIdRef.current = null;
    setCurrentQuestion(null);
  }, [part, setNumber]);

  const handleFireworksComplete = useCallback(() => setShowFireworks(false), []);

  // Load first question on mount
  useLayoutEffect(() => {
    if (hydrated && locks.settled && isSetMode && !needsPart && !currentQuestion && !accessLocked) {
      loadNextQuestion();
    }
  }, [hydrated, locks.settled, isSetMode, needsPart, currentQuestion, accessLocked]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadNextQuestion = () => {
    let question: Question | null = null;

    if (isSetMode && setNumber && setId) {
      // Set-based training: get next unmastered question from the set
      // Wrong questions are pushed to the back via wrongQueue
      // IMPORTANT: Get fresh state from store to ensure we have the latest wrongQueue
      // (the captured trainingSets variable may be stale after answering a question)
      const freshTrainingSets = useStore.getState().trainingSets;
      const currentSetData = freshTrainingSets[setId] || { masteredIds: [], wrongQueue: [] };
      question = getNextExamTrainingSetQuestion(
        exam,
        setNumber,
        currentSetData.masteredIds,
        currentSetData.wrongQueue,
        currentQuestionIdRef.current,  // Use ref for reliable current question ID
        part,
        lang
      );

      // Restored mastery can show the result, but only an answer in this visit
      // earns the animation. Opening a completed part must not replay fireworks.
      if (!question) {
        const earned = pendingCompletion.current;
        pendingCompletion.current = false;
        setEarnedCompletion(earned);
        setShowSetComplete(true);
        setShowFireworks(earned);
        return;
      }

      // Shuffle the options every time, first showing included: the banks
      // are written with keys rotating A, B, C, D, so bank order would let
      // someone guess the answer from the previous question.
      question = shuffleQuestionOptions(question);
    } else {
      // Free-practice mode is disabled for registry exams (see the redirect
      // above); nothing to load.
      question = null;
    }

    if (question) {
      setCurrentQuestion(question);
      currentQuestionIdRef.current = question.questionId;  // Update ref for next loadNextQuestion call
      setSelectedAnswer(null);
    } else {
      setCurrentQuestion(null);
      currentQuestionIdRef.current = null;
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (!currentQuestion || selectedAnswer) return;

    setSelectedAnswer(answer);
    const isCorrect = answer === currentQuestion.correctAnswer;

    // Play sound effect
    if (isCorrect) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    guestPrompt.record(isCorrect);
    sharePrompt.record(isCorrect);
    recordClassAnswer(exam.id, currentQuestion, isCorrect, answer);

    // Track progress
    if (isSetMode && setId) {
      const questionIds = getExamTrainingSetQuestions(exam, setNumber!, part, lang).map((q) => q.questionId);
      const before = useStore.getState().trainingSets[setId]?.masteredIds ?? [];
      const wasComplete = questionIds.length > 0 && questionIds.every((id) => before.includes(id));
      answerTrainingSetQuestion(setId, currentQuestion.questionId, isCorrect);
      const after = useStore.getState().trainingSets[setId]?.masteredIds ?? [];
      pendingCompletion.current = isCorrect && !wasComplete && questionIds.length > 0 && questionIds.every((id) => after.includes(id));
      if (pendingCompletion.current) void trackLayoutCompletion();
    } else {
      answerTrainingQuestion(currentQuestion.questionId, isCorrect);
    }
  };

  const handleNext = () => {
    // Let the earned result come before an optional sign-up step.
    if (!pendingCompletion.current && (guestPrompt.takeStep() || sharePrompt.takeStep())) return;
    loadNextQuestion();
  };

  const handleSkipPrompt = () => {
    guestPrompt.skip();
    loadNextQuestion();
  };

  const handleSkipShare = () => {
    sharePrompt.skip();
    loadNextQuestion();
  };

  const handlePracticeAgain = () => {
    if (setId) {
      // In a part, only that part's questions start over.
      resetTrainingSet(setId, partQuestionIds ?? undefined);
      setShowSetComplete(false);
      setShowResetConfirm(false);
      setShowFireworks(false);
      setEarnedCompletion(false);
      pendingCompletion.current = false;
      // Load the first question after reset
      setTimeout(() => loadNextQuestion(), 0);
    }
  };

  if (!hydrated || !isSetMode || needsPart || !locks.settled) {
    return null;
  }

  const setLabel = partInfo ? trainingPartName(partInfo, interfaceLang) : setDef?.name ?? ui.setN(setNumber ?? 0);

  if (accessLocked) {
    return <ExamLockScreen exam={source} routes={routes} ui={ui} title={setLabel} where="set" itemKey={`set_${setNumber}`} />;
  }
  const followingPart = part ? unfinishedPart(part) : undefined;
  const dashboardHref = `${routes.dashboard}?completed=training:${setNumber}${part ? `&part=${part}` : ""}`;
  const celebrationCopy = {
    ru: { title: "Этап пройден!", part: "Часть пройдена", set: "Тренировка завершена", progress: "Мои результаты", description: "На странице курса этот этап теперь отмечен зелёным.", remaining: "Часть пройдена. Продолжайте тренировку.", resetPart: "Сбросить прогресс только в этой части?" },
    ar: { title: "أكملت الخطوة!", part: "اكتمل الجزء", set: "اكتمل التدريب", progress: "تقدمي", description: "تظهر هذه الخطوة الآن باللون الأخضر في لوحة التحكم.", remaining: "أكملت هذا الجزء. تابع التدريب.", resetPart: "هل تريد تصفير التقدم في هذا الجزء فقط؟" },
    bn: { title: "এই ধাপ শেষ!", part: "অংশ শেষ", set: "অনুশীলন শেষ", progress: "অগ্রগতি দেখুন", description: "ড্যাশবোর্ডে এই ধাপটি এখন সবুজ।", remaining: "এই অংশ শেষ। বাকি অংশগুলো অনুশীলন করুন।", resetPart: "শুধু এই অংশের অগ্রগতি মুছে ফেলবেন?" },
    en: { title: "You turned this step green!", part: "Part complete", set: "Training complete", progress: "See your progress", description: "Your practice paid off. This step is now green on your dashboard.", remaining: "You finished this part. Keep going to complete the rest of the set.", resetPart: "This will reset your progress in this part only. Are you sure?" },
    es: { title: "¡Este paso ya está en verde!", part: "Parte completada", set: "Entrenamiento completado", progress: "Ver tu progreso", description: "Tu práctica dio resultado. Este paso ya está en verde en tu panel.", remaining: "Terminaste esta parte. Sigue para completar el resto del grupo.", resetPart: "Esto reiniciará tu progreso solo en esta parte. ¿Estás seguro/a?" },
    vi: { title: "Bước này đã chuyển sang màu xanh!", part: "Hoàn thành phần", set: "Hoàn thành luyện tập", progress: "Xem tiến độ của bạn", description: "Việc luyện tập đã mang lại kết quả. Bước này giờ đã có màu xanh trên bảng tiến độ.", remaining: "Bạn đã hoàn thành phần này. Hãy tiếp tục để hoàn thành các phần còn lại.", resetPart: "Thao tác này chỉ đặt lại tiến độ của phần này. Bạn có chắc không?" },
    ko: { title: "이 단계가 초록색이 되었어요!", part: "파트 완료", set: "학습 완료", progress: "내 진행 상황 보기", description: "연습의 결실이에요. 대시보드에서 이 단계가 초록색으로 바뀌었어요.", remaining: "이 파트를 완료했어요. 세트의 나머지 파트도 계속해 보세요.", resetPart: "이 파트의 진행 상황만 초기화됩니다. 계속하시겠습니까?" },
    zh: { title: "这一步变绿了！", part: "部分已完成", set: "练习已完成", progress: "查看你的进度", description: "你的练习有了成果。面板上的这一步现在变绿了。", remaining: "你已完成这一部分。继续完成这组练习的其他部分吧。", resetPart: "这将仅重置这一部分的进度。确定吗？" },
    ja: { title: "全問正解です！", part: "パート完了", set: "練習セット完了", progress: "学習記録を見る", description: "ダッシュボードでこのステップが緑色に変わりました。", remaining: "このパートは完了です。残りのパートにも挑戦しましょう。", resetPart: "このパートの学習記録だけをリセットしますか？" },
    de: { title: "Dieser Schritt ist jetzt grün!", part: "Teil geschafft", set: "Training geschafft", progress: "Fortschritt ansehen", description: "Dein Üben hat sich gelohnt. Dieser Schritt ist jetzt grün in deiner Übersicht.", remaining: "Du hast diesen Teil geschafft. Mach weiter, um den Rest des Sets abzuschließen.", resetPart: "Damit setzt du nur deinen Fortschritt in diesem Teil zurück. Bist du sicher?" },
    fr: { title: "Cette étape est passée au vert\u00a0!", part: "Partie terminée", set: "Entraînement terminé", progress: "Voir votre progression", description: "Votre entraînement a payé. Cette étape est maintenant verte sur votre tableau de bord.", remaining: "Vous avez terminé cette partie. Continuez pour finir le reste de la série.", resetPart: "Seule votre progression dans cette partie sera réinitialisée. Êtes-vous sûr\u00a0?" },
    it: { title: "Questo passaggio è diventato verde!", part: "Parte completata", set: "Allenamento completato", progress: "Vedi i tuoi progressi", description: "L'esercizio ha dato i suoi frutti. Questo passaggio ora è verde nella tua dashboard.", remaining: "Hai finito questa parte. Continua per completare il resto del set.", resetPart: "Questo azzera i progressi solo in questa parte. Sei sicuro?" },
    pl: { title: "Ten krok jest już zielony!", part: "Część ukończona", set: "Trening ukończony", progress: "Zobacz postępy", description: "Ćwiczenia się opłaciły. Ten krok jest teraz zielony w twoim panelu.", remaining: "Ukończyłeś tę część. Ćwicz dalej, aby ukończyć resztę zestawu.", resetPart: "To wyzeruje postępy tylko w tej części. Na pewno?" },
    nl: { title: "Deze stap is nu groen!", part: "Deel klaar", set: "Training klaar", progress: "Bekijk je voortgang", description: "Je oefenen heeft geloond. Deze stap is nu groen in je overzicht.", remaining: "Je hebt dit deel af. Ga door om de rest van de set af te ronden.", resetPart: "Hiermee zet je alleen je voortgang in dit deel terug. Weet je het zeker?" },
    pt: { title: "Este passo ficou verde!", part: "Parte concluída", set: "Treino concluído", progress: "Ver o progresso", description: "O treino valeu a pena. Este passo está agora verde no painel.", remaining: "Concluiu esta parte. Continue para terminar o resto do conjunto.", resetPart: "Isto repõe o progresso apenas desta parte. Tem a certeza?" },
    sv: { title: "Det här steget är nu grönt!", part: "Delen är klar", set: "Träningen är klar", progress: "Se dina framsteg", description: "Övningen lönade sig. Det här steget är nu grönt i din översikt.", remaining: "Du är klar med den här delen. Fortsätt för att klara resten av setet.", resetPart: "Då nollställs bara dina framsteg i den här delen. Är du säker?" },
    nb: { title: "Øvingen er fullført", part: "Del fullført", set: "Sett fullført", progress: "Se framgangen din", description: "Trinnet er fullført i oversikten.", remaining: "Fortsett med neste del.", resetPart: "Vil du starte denne delen på nytt?" },
    da: { title: "Dette trin er nu grønt!", part: "Del færdig", set: "Træning færdig", progress: "Se dit fremskridt", description: "Din øvelse har betalt sig. Dette trin er nu grønt i din oversigt.", remaining: "Du har gjort denne del færdig. Fortsæt for at gøre resten af sættet færdigt.", resetPart: "Det nulstiller kun dit fremskridt i denne del. Er du sikker?" },
    fi: { title: "Tämä vaihe on nyt vihreä!", part: "Osa valmis", set: "Harjoittelu valmis", progress: "Katso edistymisesi", description: "Harjoittelu kannatti. Tämä vaihe on nyt vihreä yleisnäkymässäsi.", remaining: "Tämä osa on valmis. Jatka, niin saat sarjan loppuun.", resetPart: "Tämä nollaa edistymisesi vain tässä osassa. Oletko varma?" },
    hu: { title: "Ez a lépés most zöld!", part: "A rész kész", set: "A gyakorlás kész", progress: "Haladásod megtekintése", description: "Megérte gyakorolni. Ez a lépés most zöld az áttekintésedben.", remaining: "Ezzel a résszel végeztél. Folytasd, hogy a sorozat többi részét is teljesítsd.", resetPart: "Ez csak ennek a résznek a haladását nullázza le. Biztos vagy benne?" },
    ro: { title: "Pasul ăsta e verde acum!", part: "Partea e gata", set: "Antrenamentul e gata", progress: "Vezi progresul tău", description: "A meritat să exersezi. Pasul ăsta e acum verde în panoul tău.", remaining: "Ai terminat această parte. Continuă ca să termini restul setului.", resetPart: "Asta resetează doar progresul din această parte. Ești sigur?" },
    el: { title: "Αυτό το βήμα είναι τώρα πράσινο!", part: "Το μέρος ολοκληρώθηκε", set: "Η εξάσκηση ολοκληρώθηκε", progress: "Δες την πρόοδό σου", description: "Η εξάσκηση απέδωσε. Αυτό το βήμα είναι τώρα πράσινο στον πίνακά σου.", remaining: "Ολοκλήρωσες αυτό το μέρος. Συνέχισε για να τελειώσεις το σετ.", resetPart: "Έτσι θα μηδενιστεί η πρόοδός σου μόνο σε αυτό το μέρος. Σίγουρα;" },
  }[lang];
  const resetMessage = partInfo ? celebrationCopy.resetPart : t("trainingPage.resetConfirm");

  return (
    <div className="flex-1 bg-gradient-to-br from-brand-light to-brand-gradient-to">
      {/* Fireworks Animation */}
      {showFireworks && (
        <Fireworks duration={3000} onComplete={handleFireworksComplete} />
      )}

      {showSetComplete && isSetMode && (
        <AccessibleOverlay
          aria-label={partInfo ? celebrationCopy.part : celebrationCopy.set}
          onClose={() => router.push(dashboardHref)}
          onOpenAutoFocus={earnedCompletion ? (event) => event.preventDefault() : undefined}
          className="fixed inset-0 z-50 overflow-y-auto bg-gray-950/50 px-4 py-6 backdrop-blur-sm sm:py-10"
        >
          <div className="flex min-h-full items-center">
            <AchievementCelebration
              examId={exam.id}
              eyebrow={partInfo ? celebrationCopy.part : celebrationCopy.set}
              title={celebrationCopy.title}
              description={followingPart ? celebrationCopy.remaining : celebrationCopy.description}
              detail={<><span className="block">{setLabel}</span><span className="block mt-1 font-normal">{progress?.correct}/{progress?.total} {t("trainingPage.questionsCorrect")}</span></>}
              earned={earnedCompletion}
            >
              <DailyRankCard />
              <Button asChild className="h-auto min-h-12 w-full whitespace-normal bg-green-700 px-5 py-3 text-base font-bold text-white hover:bg-green-800">
                <Link href={dashboardHref}>{celebrationCopy.progress}</Link>
              </Button>
              {followingPart && setNumber && (
                <Button asChild variant="outline" className="h-auto min-h-11 w-full whitespace-normal py-3">
                  <Link href={routes.training(setNumber, followingPart.part)}>{ui.nextPart(trainingPartName(followingPart, interfaceLang))}</Link>
                </Button>
              )}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {/* A share image describes a whole set, so never claim it for just one part. */}
                {setNumber && setProgress?.complete && (
                  <ShareButton
                    score={setProgress.total}
                    totalQuestions={setProgress.total}
                    percentage={100}
                    passed={true}
                    setId={setNumber}
                    stateCode={exam.stateCode}
                    className="h-auto min-h-11 whitespace-normal border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                  />
                )}
                {!isGuest && <Button asChild variant="ghost"><Link href={routes.stats} onClick={() => noteStatsSource("done_link")}>{t("results.viewStats")}</Link></Button>}
                <Button ref={retryButtonRef} variant="ghost" onClick={() => setShowResetConfirm(true)}>{t("results.tryAgain")}</Button>
              </div>
              {showResetConfirm && (
                <div ref={resetConfirmRef} role="group" aria-label={resetMessage} className="mt-2 rounded-xl border border-gray-200 bg-white p-4 text-left dark:border-gray-700 dark:bg-gray-900">
                  <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{resetMessage}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={handlePracticeAgain}>{t("trainingPage.resetYes")}</Button>
                    <Button variant="ghost" className="flex-1" onClick={() => { setShowResetConfirm(false); retryButtonRef.current?.focus(); }}>{t("common.cancel")}</Button>
                  </div>
                </div>
              )}
            </AchievementCelebration>
          </div>
        </AccessibleOverlay>
      )}

      <FocusBar
        rank="replace"
        exitHref={routes.dashboard}
        title={isSetMode ? setLabel : exam.shortName}
        subtitle={isSetMode && progress ? `${progress.correct}/${progress.total} ${t("trainingPage.questionsCorrect")}` : undefined}
        progress={isSetMode && progress && progress.total > 0 ? progress.correct / progress.total : undefined}
        right={
          !isGuest ? (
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
      <div className="relative container mx-auto px-4 py-4 max-w-lg md:max-w-2xl lg:max-w-4xl">

        {/* Question Card */}
        {accessLocked ? null : guestPrompt.showing ? (
          <GuestPromptStep
            signupHref={`/signup?redirect=${encodeURIComponent(`${pathname}${searchParams.size ? `?${searchParams.toString()}` : ""}`)}`}
            where="training"
            onSkip={handleSkipPrompt}
          />
        ) : sharePrompt.showing ? (
          <SharePromptStep onShared={sharePrompt.shared} onSkip={handleSkipShare} />
        ) : currentQuestion ? (
          <TrainingCard
            testLanguage={lang}
            key={currentQuestion.questionId}
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onAnswerSelect={handleAnswerSelect}
            onNext={handleNext}
            reportExamId={exam.id}
          />
        ) : (
          <Card className="w-full">
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t("trainingPage.noMoreQuestions")}</p>
              <Button className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200" onClick={() => router.push(routes.dashboard)}>
                {t("common.back")}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        <div className="mt-4 md:mt-6 text-center">
          {accessLocked ? null : isSetMode && progress ? (
            // Set-based progress
            <>
              <div className="flex items-center justify-center gap-1 text-sm md:text-lg text-gray-700 dark:text-gray-200">
                <span className="font-bold text-xl md:text-2xl text-brand-dark">{progress.correct}</span>
                <span className="text-gray-500 dark:text-gray-400">/{progress.total}</span>
                <span className="text-gray-500 dark:text-gray-400 text-xs md:text-base ml-1">
                  {t("trainingPage.questionsCorrect")}
                </span>
              </div>
              <div className="w-full bg-brand-border-light rounded-full h-2 mt-2 max-w-md mx-auto">
                <div
                  className="bg-brand h-2 rounded-full transition-all"
                  style={{ width: `${(progress.correct / progress.total) * 100}%` }}
                />
              </div>
              {partInfo && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{trainingPartName(partInfo, interfaceLang)}</p>
              )}
            </>
          ) : !isOnboardingComplete() ? (
            // Onboarding progress
            <>
              <div className="flex items-center justify-center gap-1 text-sm md:text-lg text-gray-700 dark:text-gray-200">
                <span className="font-bold text-xl md:text-2xl text-brand-dark">{training.totalCorrectAllTime}</span>
                <span className="text-gray-500 dark:text-gray-400">/10</span>
                <span className="text-gray-500 dark:text-gray-400 text-xs md:text-base ml-1">
                  ({10 - training.totalCorrectAllTime} {t("trainingPage.moreToUnlock")})
                </span>
              </div>
              <div className="w-full bg-brand-border-light rounded-full h-2 mt-2 max-w-md mx-auto">
                <div
                  className="bg-brand h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (training.totalCorrectAllTime / 10) * 100)}%` }}
                />
              </div>
            </>
          ) : (
            // Post-onboarding without set - show current streak
            <div className="flex items-center justify-center gap-1 text-sm md:text-lg text-gray-700 dark:text-gray-200">
              <span className="font-bold text-xl md:text-2xl text-brand-dark">{training.currentStreak}</span>
              <span className="text-gray-500 dark:text-gray-400 text-xs md:text-base ml-1">
                {t("trainingPage.streak")}
              </span>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export function ExamTrainingPage({ exam }: { exam: ExamConfig }) {
  return (
    <Suspense fallback={<div className="flex-1 bg-gradient-to-br from-brand-light to-brand-gradient-to" />}>
      <ExamTrainingContent exam={exam} />
    </Suspense>
  );
}
