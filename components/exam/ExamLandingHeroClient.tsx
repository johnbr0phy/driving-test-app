"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useStartDashboard } from "@/hooks/useDashboardNavigation";
import { useLandingLayoutTest } from "@/hooks/useLandingLayoutTest";
import { LANDING_LAYOUT_SCRIPT } from "@/lib/landingLayoutTest";
import { answerFirstCopy, landingCopyLanguage } from "@/lib/landingAnswerFirstCopy";
import "./landingAnswerFirst.css";
import { landingTigerFraming } from "./landingTigerScale";
import { LandingIntro } from "@/components/exam/LandingIntro";
import { ThemedScreenshot } from "@/components/ThemedScreenshot";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { hasStartedExam, useExamStarted } from "@/hooks/useExamStarted";
import { LANDING_RESUME_SCRIPT } from "@/lib/landingResume";
import { getExamById, getExamByPath, localizeExam } from "@/lib/exams";
import { useLandingState } from "@/hooks/useLandingState";
import { stateNameEs } from "@/lib/stateSpanish";
import { examHasWork } from "@/lib/stateForward";
import { useHydration } from "@/hooks/useHydration";
import { getExamV2ByPath } from "@/lib/v2/registry";
import { selectLandingLanguage } from "@/hooks/useTestLanguage";
import { examForAppPath, pageEnglishLocale } from "@/lib/pageLanguage";
import type { TestLanguage } from "@/i18n";
import { LandingTryQuestion, type TryRichNodes } from "@/components/exam/LandingTryQuestion";
import type { LandingTryQuestion as TryQuestion } from "@/lib/landingTryQuestion";

// The homepage hero (components/HomeHero.tsx) for a non-DMV test: short
// subtitle, black pill CTA that turns into "Go to Dashboard" once there is a
// session, then the two product screenshots (hidden while the try card shows).
// Everything here is free to start and needs no account, so the CTA always goes
// straight to the dashboard.
// Fresh visitors become guests on their way in, exactly like the homepage's
// "Try it first": that is what shows the "Sign up to save" prompts and
// protects their progress if they later sign in to an existing account.
// "Go to Dashboard" only once this exam was started: being a guest is
// site-wide, so another exam's start must not count here.
// A translated landing passes `lang`: its copy is in that language and the
// CTA selects it for the test, so /es/examen-practica-cdl opens CDL in Spanish.
const COPY = {
  en: {
    start: "Start practicing",
    dashboard: "Go to Dashboard",
    mobile: "Train on mobile",
    desktop: "Test on desktop",
    mobileAlt: (name: string) => `Tigertest ${name} practice test training mode on mobile`,
    desktopAlt: (name: string) => `Tigertest ${name} practice test on desktop`,
  },
  es: {
    start: "Empezar a practicar",
    dashboard: "Ir a mi panel",
    mobile: "Practica en el celular",
    desktop: "Haz el examen en la computadora",
    mobileAlt: (name: string) => `Práctica por tema del examen ${name} de Tigertest en el celular`,
    desktopAlt: (name: string) => `Examen de práctica ${name} de Tigertest en la computadora`,
  },
  vi: {
    start: "Bắt đầu luyện tập",
    dashboard: "Đến bảng điều khiển",
    mobile: "Luyện tập trên điện thoại",
    desktop: "Thi thử trên máy tính",
    mobileAlt: (name: string) => `Chế độ luyện tập bài thi thử ${name} của Tigertest trên điện thoại`,
    desktopAlt: (name: string) => `Bài thi thử ${name} của Tigertest trên máy tính`,
  },
  ko: {
    start: "연습 시작하기",
    dashboard: "대시보드로 가기",
    mobile: "휴대폰으로 연습",
    desktop: "컴퓨터로 시험",
    mobileAlt: (name: string) => `휴대폰에서 보는 Tigertest ${name} 연습 시험 연습 모드`,
    desktopAlt: (name: string) => `컴퓨터에서 보는 Tigertest ${name} 연습 시험`,
  },
  ru: {
    start: "Начать тренировку",
    dashboard: "Перейти в личный кабинет",
    mobile: "Тренируйтесь на телефоне",
    desktop: "Пройдите тест на компьютере",
    mobileAlt: (name: string) => `Тренировка в Tigertest на телефоне, ${name}`,
    desktopAlt: (name: string) => `Тест в Tigertest на компьютере, ${name}`,
  },
  ar: { start: "ابدأ التدريب", dashboard: "انتقل إلى لوحة التحكم", mobile: "تدرب على هاتفك", desktop: "اختبر نفسك على الكمبيوتر", mobileAlt: (name: string) => `تدريب ${name} على الهاتف`, desktopAlt: (name: string) => `اختبار ${name} على الكمبيوتر` },
  bn: {
    start: "অনুশীলন শুরু করুন",
    dashboard: "ড্যাশবোর্ডে যান",
    mobile: "ফোনে অনুশীলন করুন",
    desktop: "কম্পিউটারে পরীক্ষা দিন",
    mobileAlt: (name: string) => `ফোনে Tigertest-এ ${name} অনুশীলন`,
    desktopAlt: (name: string) => `কম্পিউটারে Tigertest-এ ${name} পরীক্ষা`,
  },
  zh: {
    start: "开始练习",
    dashboard: "前往我的面板",
    mobile: "在手机上练习",
    desktop: "在电脑上考试",
    mobileAlt: (name: string) => `Tigertest ${name} 模拟考试手机练习模式`,
    desktopAlt: (name: string) => `Tigertest ${name} 电脑模拟考试`,
  },
  de: {
    start: "Jetzt üben",
    dashboard: "Zur Übersicht",
    mobile: "Auf dem Handy üben",
    desktop: "Am Computer testen",
    mobileAlt: (name: string) => `Tigertest ${name}: Trainingsmodus auf dem Handy`,
    desktopAlt: (name: string) => `Tigertest ${name}: Übungstest am Computer`,
  },
  fr: {
    start: "Commencer à s'entraîner",
    dashboard: "Aller au tableau de bord",
    mobile: "Entraînez-vous sur mobile",
    desktop: "Passez le test sur ordinateur",
    mobileAlt: (name: string) => `Tigertest ${name}\u00a0: mode entraînement sur mobile`,
    desktopAlt: (name: string) => `Tigertest ${name}\u00a0: test d'entraînement sur ordinateur`,
  },
  it: {
    start: "Inizia a esercitarti",
    dashboard: "Vai alla dashboard",
    mobile: "Esercitati sullo smartphone",
    desktop: "Fai il test al computer",
    mobileAlt: (name: string) => `Tigertest ${name}: modalità allenamento sullo smartphone`,
    desktopAlt: (name: string) => `Tigertest ${name}: test di esercitazione al computer`,
  },
  pl: {
    start: "Zacznij ćwiczyć",
    dashboard: "Przejdź do panelu",
    mobile: "Ćwicz na telefonie",
    desktop: "Rozwiąż test na komputerze",
    mobileAlt: (name: string) => `Tigertest ${name}: tryb treningu na telefonie`,
    desktopAlt: (name: string) => `Tigertest ${name}: test próbny na komputerze`,
  },
  nl: {
    start: "Begin met oefenen",
    dashboard: "Naar je overzicht",
    mobile: "Oefen op je telefoon",
    desktop: "Maak de toets op de computer",
    mobileAlt: (name: string) => `Tigertest ${name}: trainingsmodus op de telefoon`,
    desktopAlt: (name: string) => `Tigertest ${name}: oefentoets op de computer`,
  },
  pt: {
    start: "Começar a praticar",
    dashboard: "Ir para o painel",
    mobile: "Treinar no telemóvel",
    desktop: "Fazer o teste no computador",
    mobileAlt: (name: string) => `Tigertest ${name}: modo de treino no telemóvel`,
    desktopAlt: (name: string) => `Tigertest ${name}: teste de treino no computador`,
  },
  "pt-BR": {
    start: "Começar a praticar",
    dashboard: "Ir para o painel",
    mobile: "Praticar no celular",
    desktop: "Fazer o simulado no computador",
    mobileAlt: (name: string) => `Tigertest ${name} no celular`,
    desktopAlt: (name: string) => `Simulado de ${name} no computador`,
  },
  sv: {
    start: "Börja öva",
    dashboard: "Till översikten",
    mobile: "Öva i mobilen",
    desktop: "Gör provet på datorn",
    mobileAlt: (name: string) => `Tigertest ${name}: träningsläge i mobilen`,
    desktopAlt: (name: string) => `Tigertest ${name}: övningsprov på datorn`,
  },
  ja: {
    start: "練習を始める",
    dashboard: "学習記録を見る",
    mobile: "スマートフォンで練習",
    desktop: "パソコンで練習テストに挑戦",
    mobileAlt: (name: string) => `スマートフォンで見るTigertestの${name}練習問題`,
    desktopAlt: (name: string) => `パソコンで解くTigertestの${name}練習テスト`,
  },
  nb: {
    start: "Begynn å øve",
    dashboard: "Gå til oversikten",
    mobile: "Øv på mobilen",
    desktop: "Ta prøven på datamaskinen",
    mobileAlt: (name: string) => `Tigertest ${name}: øving på mobilen`,
    desktopAlt: (name: string) => `Tigertest ${name}: øvingsprøve på datamaskinen`,
  },
  da: {
    start: "Begynd at øve",
    dashboard: "Til din oversigt",
    mobile: "Øv på din telefon",
    desktop: "Tag prøven på computeren",
    mobileAlt: (name: string) => `Tigertest ${name}: træning på telefonen`,
    desktopAlt: (name: string) => `Tigertest ${name}: øvelsesprøve på computeren`,
  },
  fi: {
    start: "Aloita harjoittelu",
    dashboard: "Yleisnäkymään",
    mobile: "Harjoittele puhelimella",
    desktop: "Tee koe tietokoneella",
    mobileAlt: (name: string) => `Tigertest ${name}: harjoittelutila puhelimessa`,
    desktopAlt: (name: string) => `Tigertest ${name}: harjoituskoe tietokoneella`,
  },
  hu: {
    start: "Gyakorlás indítása",
    dashboard: "Az áttekintéshez",
    mobile: "Gyakorolj a telefonodon",
    desktop: "Írd meg a tesztet számítógépen",
    mobileAlt: (name: string) => `Tigertest ${name}: gyakorló mód telefonon`,
    desktopAlt: (name: string) => `Tigertest ${name}: gyakorló teszt számítógépen`,
  },
  ro: {
    start: "Începe să exersezi",
    dashboard: "Mergi la panou",
    mobile: "Exersează pe telefon",
    desktop: "Dă testul pe computer",
    mobileAlt: (name: string) => `Tigertest ${name}: modul de exersare pe telefon`,
    desktopAlt: (name: string) => `Tigertest ${name}: test de exersare pe computer`,
  },
  el: {
    start: "Ξεκίνα την εξάσκηση",
    dashboard: "Στον πίνακα",
    mobile: "Εξασκήσου στο κινητό",
    desktop: "Κάνε το τεστ στον υπολογιστή",
    mobileAlt: (name: string) => `Tigertest ${name}: εξάσκηση στο κινητό`,
    desktopAlt: (name: string) => `Tigertest ${name}: τεστ εξάσκησης στον υπολογιστή`,
  },
};
type CopyLang = keyof typeof COPY;

// `examId`: the exact exam where the URL resolves to a family (a state version).
function useStartCta(dashboardHref: string, lang?: TestLanguage, examId?: string) {
  const { user, loading } = useAuth();
  const isGuest = useStore((state) => state.isGuest);
  const startGuestSession = useStore((state) => state.startGuestSession);
  const family = examId ? undefined : getExamByPath(dashboardHref);
  const id = examId ?? (family ? examForAppPath(family, dashboardHref).id : getExamV2ByPath(dashboardHref)?.id ?? "");
  const started = useExamStarted(id);
  const variant = getExamById(id);
  const stateWork = useStore(s => !!variant?.variantOf && examHasWork(variant, s));
  const hydrated = useHydration();
  const hasSession = (!!user || isGuest) && (started || (hydrated && stateWork));
  const start = useStartDashboard();
  const onStart = () => {
    start(dashboardHref);
    selectLandingLanguage(id, lang);
    if (!loading && !user && !isGuest) startGuestSession();
  };
  const baseCopy = COPY[landingCopyLanguage(lang, id) as CopyLang] ?? COPY.en;
  const copy = (!lang || lang === "en") && pageEnglishLocale(dashboardHref) === "en-GB"
    ? { ...baseCopy, start: "Start practising" } : baseCopy;
  return { hasSession, user, loading, onStart, copy };
}

export function ExamLandingHeroClient({
  dashboardHref,
  subtitle,
  shortName,
  shots,
  lang,
  tryQuestion,
  tryRich,
  first,
  stateOpeners,
}: {
  dashboardHref: string;
  subtitle: string;
  shortName: string;
  shots: { mobile: string; desktop: string };
  lang?: TestLanguage;
  /** A playable question under the Start button (lib/landingTryQuestion.ts). */
  tryQuestion?: TryQuestion | null;
  /** Server-drawn rich text for a v2 question with markup or KaTeX. */
  tryRich?: TryRichNodes;
  first?: { mascot: string; topic?: string; facts: string };
  stateOpeners?: Record<string, TryQuestion>;
}) {
  const original = getExamByPath(dashboardHref);
  const originalId = tryQuestion?.examId ?? (original ? examForAppPath(original, dashboardHref).id : undefined);
  const state = useLandingState(originalId, lang, stateOpeners);
  if (state.target) {
    dashboardHref = state.target.dashboardHref;
    tryQuestion = tryQuestion ? state.target.question ?? undefined : undefined;
    tryRich = undefined;
    const jurisdiction = state.target.exam.jurisdiction!;
    const name = lang === "es" ? stateNameEs(jurisdiction) : jurisdiction.name;
    const topic = tryQuestion && localizeExam(state.target.exam, lang ?? "en").categoryLabels[tryQuestion.category];
    first = first ? { ...first, topic: topic && topic.length <= 26 ? name + " · " + topic : name } : first;
  }
  const { hasSession, user, loading, onStart, copy } = useStartCta(dashboardHref, lang, state.target?.exam.id ?? tryQuestion?.examId);
  // Answering the try card starts a guest session, which would turn
  // "Start practicing" into "Go to Dashboard" and shift the page while the
  // visitor reads. Hold the label it had when they answered.
  const [heldLabel, setHeldLabel] = useState<string | null>(null);
  const [continueToDashboard, setContinueToDashboard] = useState(false);
  const label = heldLabel ?? (hasSession ? copy.dashboard : copy.start);

  // Answering the card counts as starting the exam, so next visit gets "Go to
  // Dashboard" rather than the same question again.
  const markExamStarted = useStore((state) => state.markExamStarted);
  const returning = hasSession && !heldLabel;
  const layoutMarker = useRef<HTMLScriptElement>(null);
  const recordAnswer = useLandingLayoutTest(layoutMarker, !!tryQuestion && !returning && !state.pending, loading);
  const hold = () => {
    state.remember();
    const earnsFirstQuestion = recordAnswer() && !!tryQuestion;
    if (earnsFirstQuestion) setContinueToDashboard(true);
    setHeldLabel((h) => h ?? label);
    const id = tryQuestion?.examId ?? getExamByPath(dashboardHref)?.id;
    if (id) markExamStarted(id);
    return earnsFirstQuestion ? "first-question" as const : undefined;
  };
  const startPill = (offerResume = false) => (
    <Button asChild className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 px-8 py-6 text-lg rounded-full">
      <Link href={dashboardHref} aria-disabled={state.pending || undefined} onClick={(event: MouseEvent) => { if (state.pending) { event.preventDefault(); return; } state.remember(); onStart(); }} prefetch={!state.pending}>
        {offerResume ? <>
          <span className="landing-start-label">{label}</span>
          <span className="landing-resume-label">{copy.dashboard}</span>
        </> : label}
      </Link>
    </Button>
  );
  // Restore the returning visitor's dashboard link before paint, including
  // after hydration or a client-side move to another landing.
  const tryExam = tryQuestion?.examId;
  const marker = useRef<HTMLScriptElement>(null);
  useLayoutEffect(() => {
    if (!tryExam || returning) return;
    if (marker.current && !tryQuestion?.v2) {
      const saved = useStore.getState();
      const session = user || saved.isGuest || (loading && saved.userId);
      const resume = !heldLabel && !!session && hasStartedExam(saved, tryExam);
      marker.current.toggleAttribute("data-resume", resume);
    }
  });
  if (tryQuestion && !returning) {
    const prompt = answerFirstCopy(landingCopyLanguage(lang, tryQuestion.examId));
    return (
      <>
        {!tryQuestion.v2 && <script
          ref={marker}
          suppressHydrationWarning
          data-try-first=""
          data-exam={tryExam}
          dangerouslySetInnerHTML={{ __html: LANDING_RESUME_SCRIPT }}
        />}
        {/* Both layouts use the original server-rendered heading, description,
            question and answer handler. CSS changes the order before paint. */}
        <script
          ref={layoutMarker}
          suppressHydrationWarning
          data-landing-layout="a"
          dangerouslySetInnerHTML={{ __html: LANDING_LAYOUT_SCRIPT }}
        />
        <p className="landing-summary text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">{subtitle}</p>
        <span
          className="answer-first landing-tiger"
          aria-hidden
          style={{ "--portrait": `url("${first?.mascot}")`, ...landingTigerFraming(first?.mascot) } as CSSProperties}
        />
        {!continueToDashboard && <p className="answer-first landing-invite">{heldLabel ? prompt.explanation : prompt.instruction}</p>}
        <div className="landing-try-start flex flex-col items-center gap-3">{startPill(!tryQuestion.v2)}</div>
        <LandingTryQuestion q={tryQuestion} key={tryQuestion.questionId} pending={state.pending} stateName={state.target?.exam.jurisdiction && (lang === "es" ? stateNameEs(state.target.exam.jurisdiction) : state.target.exam.jurisdiction.name)} rich={tryRich} lang={lang} onAnswer={hold} first={first}
          continueHref={continueToDashboard ? dashboardHref : undefined} />
        <a href={first?.facts} className="answer-first landing-explore">
          {prompt.explore} <ChevronDown size={17} aria-hidden />
        </a>
      </>
    );
  }

  if (tryQuestion) return <LandingIntro subtitle={subtitle} action={startPill()} />;

  if (state.target) return <LandingIntro subtitle={subtitle} action={startPill()} />;

  return (
    <LandingIntro subtitle={subtitle} action={startPill()}>
      {/* Pages with no question keep the screenshots. */}
      {(
      <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
        <div className="relative">
          <div className="rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <ThemedScreenshot
              src={shots.mobile}
              alt={copy.mobileAlt(shortName)}
              width={384}
              height={640}
              className="w-[200px] md:w-[240px]"
              sizes="(min-width: 768px) 240px, 200px"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">{copy.mobile}</p>
        </div>

        <div className="relative">
          <div className="rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <ThemedScreenshot
              src={shots.desktop}
              alt={copy.desktopAlt(shortName)}
              width={1215}
              height={790}
              className="w-[320px] md:w-[500px]"
              sizes="(min-width: 768px) 500px, 320px"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">{copy.desktop}</p>
        </div>
      </div>
      )}
    </LandingIntro>
  );
}

export function ExamLandingCTA({ dashboardHref, lang }: { dashboardHref: string; lang?: TestLanguage }) {
  const family = getExamByPath(dashboardHref);
  const id = family ? examForAppPath(family, dashboardHref).id : undefined;
  const state = useLandingState(id, lang);
  const href = state.target?.dashboardHref ?? dashboardHref;
  const { hasSession, onStart, copy } = useStartCta(href, lang, state.target?.exam.id);

  return (
    <Button asChild className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 px-8 py-6 text-lg rounded-full">
      <Link href={href} aria-disabled={state.pending || undefined} onClick={(event: MouseEvent) => { if (state.pending) { event.preventDefault(); return; } state.remember(); onStart(); }} prefetch={!state.pending}>
        {hasSession ? copy.dashboard : copy.start}
      </Link>
    </Button>
  );
}
