"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown, ChevronRight, MousePointerClick, X, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getExamById } from "@/lib/exams";
import { fetchQuestionBank, v2BankRequest, type BankRequest } from "@/lib/fetchQuestionBank";
import { useIsPremium } from "@/hooks/useIsPremium";
import { selectLandingLanguage, useDmvTestLanguage } from "@/hooks/useTestLanguage";
import { useStore } from "@/store/useStore";
import { useV2Store } from "@/store/useV2Store";
import { inheritedDrillState } from "@/lib/v2/training";
import { useSound } from "@/hooks/useSound";
import { useStartedTests } from "@/hooks/useStartedTests";
import { recordClassAnswer, recordClassAnswerById } from "@/lib/classProgress";
import type { LandingTryQuestion as TryQuestion } from "@/lib/landingTryQuestion";
import { answerFirstCopy, landingCopyLanguage, type LandingCopyLanguage } from "@/lib/landingAnswerFirstCopy";
import type { TestLanguage } from "@/i18n";
import type { Question } from "@/types";

// The playable question in a landing hero (lib/landingTryQuestion.ts). The
// answer is a real training answer: it starts a guest session like the
// Start button. Record the first answer in its actual free set or drill.
// "Keep going" opens the dashboard in C and the same practice step elsewhere.

const LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

/** Rich text drawn on the server (ExamLandingHero) for a question with markup. */
export type TryRichNodes = { stem: ReactNode; options: ReactNode[]; explanation: ReactNode; passage?: ReactNode };

const COPY: Partial<Record<LandingCopyLanguage, { label: string; hint: string; right: string; wrong: string; next: string; saved: string; more: string }>> = {
  ja: { label: "1問解いてみましょう", hint: "答えを一つ選んでください", right: "正解です！", wrong: "不正解です", next: "次へ", saved: "練習の記録に反映されます。", more: "下にスクロールして続きをお読みください" },
  nb: { label: "Prøv en oppgave", hint: "Velg et svar", right: "Riktig!", wrong: "Ikke helt.", next: "Fortsett", saved: "Teller med i øvingen din.", more: "Rull ned for å lese hele teksten" },
  en: { label: "Try one now", hint: "Pick an answer", right: "Correct!", wrong: "Not quite.", next: "Keep going", saved: "Counted in your practice.", more: "Scroll for the full passage" },
  es: { label: "Prueba una ahora", hint: "Elige una respuesta", right: "¡Correcto!", wrong: "No exactamente.", next: "Seguir", saved: "Cuenta para tu práctica.", more: "Desliza para ver todo el texto" },
  vi: { label: "Thử một câu ngay", hint: "Chọn một đáp án", right: "Chính xác!", wrong: "Chưa đúng.", next: "Tiếp tục", saved: "Đã tính vào phần luyện tập của bạn.", more: "Cuộn để đọc hết đoạn văn" },
  ko: { label: "지금 한 문제 풀어 보기", hint: "답을 하나 고르세요", right: "정답입니다!", wrong: "아쉽네요.", next: "계속하기", saved: "연습 기록에 반영됐어요.", more: "스크롤해서 지문 전체를 읽으세요" },
  ru: { label: "Попробуйте ответить", hint: "Выберите ответ", right: "Верно!", wrong: "Неверно.", next: "Продолжить", saved: "Ответ учтён в тренировке.", more: "Прокрутите, чтобы прочитать весь текст" },
  ar: { label: "جرب سؤالا", hint: "اختر إجابة", right: "إجابة صحيحة!", wrong: "إجابة خاطئة.", next: "متابعة", saved: "سجلنا إجابتك في التدريب.", more: "مرر لقراءة النص كاملا" },
  bn: { label: "একটি প্রশ্ন চেষ্টা করুন", hint: "একটি উত্তর বেছে নিন", right: "সঠিক!", wrong: "উত্তরটি সঠিক নয়।", next: "এগিয়ে যান", saved: "উত্তরটি অনুশীলনে গণনা করা হয়েছে।", more: "পুরো অনুচ্ছেদটি পড়তে স্ক্রল করুন" },
  zh: { label: "现在试一题", hint: "选一个答案", right: "答对了！", wrong: "不太对。", next: "继续", saved: "已计入你的练习记录。", more: "滚动阅读全文" },
  de: { label: "Probier eine Frage", hint: "Wähle eine Antwort", right: "Richtig!", wrong: "Nicht ganz.", next: "Weiter üben", saved: "Zählt für dein Training.", more: "Scrollen für den ganzen Text" },
  fr: { label: "Essayez une question", hint: "Choisissez une réponse", right: "Correct !", wrong: "Pas tout à fait.", next: "Continuer", saved: "Réponse prise en compte dans votre entraînement.", more: "Faites défiler pour lire tout le texte" },
  it: { label: "Prova una domanda", hint: "Scegli una risposta", right: "Corretto!", wrong: "Non proprio.", next: "Continua", saved: "Conta per la tua pratica.", more: "Scorri per leggere tutto il testo" },
  pl: { label: "Spróbuj jednego pytania", hint: "Wybierz odpowiedź", right: "Dobrze!", wrong: "Nie do końca.", next: "Dalej", saved: "Odpowiedź wliczona do ćwiczeń.", more: "Przewiń, aby przeczytać cały tekst" },
  nl: { label: "Probeer er een", hint: "Kies een antwoord", right: "Goed!", wrong: "Niet helemaal.", next: "Verder oefenen", saved: "Telt mee voor je oefening.", more: "Scroll voor de hele tekst" },
  pt: { label: "Experimente uma", hint: "Escolha uma resposta", right: "Correto!", wrong: "Não exatamente.", next: "Continuar", saved: "Conta para o seu treino.", more: "Role para ler o texto completo" },
  "pt-BR": { label: "Resolva uma questão", hint: "Escolha uma alternativa", right: "Você acertou!", wrong: "Não foi dessa vez.", next: "Continuar", saved: "Sua resposta conta para o treino.", more: "Role para ler o texto completo" },
  sv: { label: "Testa en fråga", hint: "Välj ett svar", right: "Rätt!", wrong: "Inte riktigt.", next: "Fortsätt", saved: "Räknas med i din träning.", more: "Scrolla för hela texten" },
  da: { label: "Prøv et spørgsmål", hint: "Vælg et svar", right: "Rigtigt!", wrong: "Ikke helt.", next: "Fortsæt", saved: "Tæller med i din træning.", more: "Rul for at læse hele teksten" },
  fi: { label: "Kokeile yhtä kysymystä", hint: "Valitse vastaus", right: "Oikein!", wrong: "Ei aivan.", next: "Jatka", saved: "Vastaus lasketaan mukaan harjoitteluun.", more: "Vieritä lukeaksesi koko tekstin" },
  hu: { label: "Próbálj ki egyet", hint: "Válassz egy választ", right: "Helyes!", wrong: "Nem egészen.", next: "Tovább", saved: "A válaszod beleszámít a gyakorlásba.", more: "Görgess a teljes szövegért" },
  ro: { label: "Încearcă o întrebare", hint: "Alege un răspuns", right: "Corect!", wrong: "Nu chiar.", next: "Continuă", saved: "Răspunsul contează la antrenament.", more: "Derulează pentru tot textul" },
  el: { label: "Δοκίμασε μία ερώτηση", hint: "Διάλεξε μια απάντηση", right: "Σωστά!", wrong: "Όχι ακριβώς.", next: "Συνέχισε", saved: "Η απάντησή σου μετράει στην εξάσκηση.", more: "Κύλησε για όλο το κείμενο" },
};

/** Hide on return, but keep the explanation visible after the first answer. */
export function TopicTryCard({ q, rich }: { q: TryQuestion; rich?: TryRichNodes }) {
  const started = useStartedTests();
  const [answered, setAnswered] = useState(false);
  if (!answered && started(q.examId)) return null;
  return (
    <div className="mb-10 print:hidden">
      <LandingTryQuestion q={q} rich={rich} lang="en" savedLabel="Counted in your practice." onAnswer={() => {
        setAnswered(true);
        useStore.getState().markExamStarted(q.examId);
      }} />
    </div>
  );
}

export function LandingTryQuestion({ q, rich, lang, switchLanguage = true, onAnswer, savedLabel, first, continueHref, pending = false, stateName }: {
  q: TryQuestion;
  rich?: TryRichNodes;
  lang?: TestLanguage;
  /** "Keep going" switches the visitor to `lang` (a landing in its URL's language). */
  switchLanguage?: boolean;
  /** Runs before the answer is recorded; returning false shows the result without recording it. */
  onAnswer?: () => boolean | "first-question" | void;
  savedLabel?: string;
  /** Only the exam landing participates in the layout test. */
  first?: { topic?: string };
  continueHref?: string;
  pending?: boolean;
  stateName?: string;
}) {
  const { user, loading } = useAuth();
  const isGuest = useStore((s) => s.isGuest);
  const startGuestSession = useStore((s) => s.startGuestSession);
  const answerTrainingSetQuestion = useStore((s) => s.answerTrainingSetQuestion);
  const answerDrill = useV2Store((s) => s.answerDrill);
  const { playCorrectSound, playIncorrectSound } = useSound();
  const [picked, setPicked] = useState<number | null>(null);
  // False when onAnswer declined to record it: then the card does not say it was counted.
  const [recorded, setRecorded] = useState(true);
  const copyLang = landingCopyLanguage(lang, q.examId);
  const copy = COPY[copyLang] ?? COPY.en!;
  const prompt = first && answerFirstCopy(copyLang);
  const answered = picked !== null;
  const correct = picked === q.correctIndex;
  const { isPremium } = useIsPremium();
  const state = useStore(s => s.selectedState);
  const { lang: dmvLanguage } = useDmvTestLanguage();

  // Start with an actual answer, not every landing view. This covers both
  // Keep going destinations while the learner reads the explanation.
  useEffect(() => {
    if (!answered || !recorded || loading) return;
    const id = q.examId;
    let request: BankRequest;
    if (id === "dmv") {
      if (!state) return;
      request = { kind: "dmv", id, state, language: dmvLanguage };
    } else if (q.v2) {
      request = v2BankRequest(id, lang);
    } else {
      request = { kind: "v1", id, family: getExamById(id)?.variantOf };
    }
    void fetchQuestionBank(request, isPremium).catch(() => { /* The destination retries. */ });
  }, [answered, recorded, loading, q.examId, q.v2, state, dmvLanguage, isPremium, lang]);

  const feedbackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Pulse the answer letters when the card comes into view, without moving
  // the layout (globals.css, off under reduced motion).
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // A long passage scrolls inside its box, and iOS hides the scrollbar, so a
  // clipped passage looked like the end of the text. While more text sits
  // below, a fade and a "scroll" pill show there is more; both go once the
  // reader reaches the end.
  const passageRef = useRef<HTMLDivElement>(null);
  const [passageMore, setPassageMore] = useState(false);
  const checkPassage = () => {
    const el = passageRef.current;
    if (el) setPassageMore(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
  };
  useEffect(() => {
    const el = passageRef.current;
    if (!el) return;
    checkPassage();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(checkPassage);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scrollPassage = () => {
    const el = passageRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ top: el.clientHeight * 0.75, behavior: reduce ? "auto" : "smooth" });
  };

  // Bring the explanation and Keep going into view without a jump.
  useEffect(() => {
    if (!answered) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    feedbackRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }, [answered]);

  const choose = (i: number) => {
    if (answered || pending) return;
    setPicked(i);
    const ok = i === q.correctIndex;
    if (ok) playCorrectSound();
    else playIncorrectSound();
    // Lets the hero hold its Start button text, so nothing above the card moves.
    const outcome = onAnswer?.();
    if (outcome === false) {
      setRecorded(false);
      return;
    }
    const firstQuestion = outcome === "first-question";
    if (q.v2) {
      const carry = q.v2.carryOver;
      const base = carry && inheritedDrillState(useV2Store.getState().drills[carry.legacyKey], new Set(carry.questionIds));
      answerDrill(q.v2.drillKey, q.questionId, ok, base, firstQuestion ? { uid: user?.uid ?? useStore.getState().userId } : undefined);
      recordClassAnswerById(q.examId, q.questionId, q.v2.domain, ok, q.v2.order[i]);
      return;
    }
    if (!loading && !user && !isGuest) startGuestSession();
    answerTrainingSetQuestion(q.setId, q.questionId, ok, firstQuestion ? q.examId : undefined);
    recordClassAnswer(q.examId, { questionId: q.questionId, category: q.category as Question["category"], optionOrder: q.optionOrder }, ok, LETTERS[i]);
  };

  return (
    <div ref={cardRef} aria-busy={pending || undefined} className={`${inView && !answered ? "try-seen " : ""}try-card mx-auto mt-10 w-full max-w-xl text-left rounded-2xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-lg dark:shadow-black/40 dark:ring-1 dark:ring-white/5 p-5 sm:p-6`}>
      {prompt && (
        <div className="answer-first landing-topic">
          <span>{prompt.question}</span>
          {first?.topic}
        </div>
      )}
      <div className="try-caption flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="-mx-1.5 rounded-md px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-brand">{copy.label}{stateName && " · " + stateName}</p>
        {!answered && (
          <p className="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-1 text-xs font-semibold text-gray-700 dark:text-gray-100">
            <MousePointerClick className="h-3.5 w-3.5" aria-hidden />
            {copy.hint}
          </p>
        )}
      </div>
      {rich?.passage && (
        <div className="relative mt-3 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900">
          <div ref={passageRef} onScroll={checkPassage} className="max-h-64 overflow-y-auto p-4 text-sm text-gray-700 dark:text-gray-200">
            {rich.passage}
          </div>
          {passageMore && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-16 items-end justify-center bg-gradient-to-t from-gray-50 via-gray-50/90 to-transparent pb-2 dark:from-gray-900 dark:via-gray-900/90">
              <button
                type="button"
                onClick={scrollPassage}
                className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1 text-xs font-semibold text-gray-700 dark:text-gray-100 shadow-sm"
              >
                {copy.more}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          )}
        </div>
      )}
      {rich ? (
        <div className="try-stem mt-2 text-base sm:text-lg font-medium text-gray-900 dark:text-gray-50">{rich.stem}</div>
      ) : (
        <p className="try-stem mt-2 text-base sm:text-lg font-medium text-gray-900 dark:text-gray-50">{q.stem}</p>
      )}
      <div className="try-options mt-4 grid gap-2">
        {q.options.map((text, i) => {
          const isKey = i === q.correctIndex;
          if (continueHref && answered && !isKey && i !== picked) return null;
          const state = !answered ? "idle" : isKey ? "right" : i === picked ? "wrong" : "dim";
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={answered || pending}
              aria-pressed={picked === i}
              style={{ "--i": i } as CSSProperties}
              className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm sm:text-base transition ${
                state === "idle"
                  ? "border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-900/60 shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:border-brand dark:hover:border-brand-dark focus-visible:border-brand dark:focus-visible:border-brand-dark active:translate-y-0"
                  : state === "right"
                    ? "border-green-500 bg-green-50 dark:bg-green-950 text-green-900 dark:text-green-100"
                    : state === "wrong"
                      ? "border-red-500 bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100"
                      : "border-gray-200 dark:border-gray-700 text-gray-400"
              }`}
            >
              {/* "A)" like the training card; try-badge carries the pulse. */}
              <span
                className={`try-badge w-6 shrink-0 rounded-md text-base font-bold sm:text-lg ${
                  state === "idle" ? "text-brand dark:text-brand-dark" : ""
                }`}
              >
                {LETTERS[i]}<span className="try-suffix">)</span>
              </span>
              <span className="flex-1 min-w-0">{rich?.options[i] ?? text}</span>
              {prompt && state === "idle" && <ChevronRight className="answer-first shrink-0" size={17} aria-hidden />}
              {state === "right" && <Check className="h-5 w-5 shrink-0 text-green-600 dark:text-green-400" aria-hidden />}
              {state === "wrong" && <X className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden />}
            </button>
          );
        })}
      </div>
      {prompt && !answered && (
        <p className="answer-first landing-promise"><Zap size={16} aria-hidden />{prompt.explanation}</p>
      )}
      {answered && (
        <div ref={feedbackRef} className="mt-4 scroll-mb-6" aria-live="polite">
          <p className={`font-semibold ${correct ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}`}>
            {correct ? copy.right : copy.wrong}
          </p>
          {rich ? (
            <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">{rich.explanation}</div>
          ) : (
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{q.explanation}</p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={continueHref ?? q.practiceHref}
              prefetch={true}
              // Apply the landing language only when continuing into this exam.
              onClick={() => switchLanguage && selectLandingLanguage(q.examId, lang)}
              className={`inline-flex items-center rounded-full bg-gray-900 dark:bg-white px-6 py-3 text-base font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 ${continueHref ? "w-full justify-center" : ""}`}
            >
              {copy.next}
            </Link>
            {recorded && !continueHref && <span className="text-xs text-gray-500 dark:text-gray-400">{savedLabel ?? copy.saved}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
