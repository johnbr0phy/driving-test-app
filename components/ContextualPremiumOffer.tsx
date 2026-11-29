"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import { getSiteTigerAsset, getTigerAsset } from "@/lib/tigerAssets";
import { QUIZ_LIMITS } from "@/lib/quizzes";
import { getExamById } from "@/lib/exams";
import type { PremiumOfferSample } from "@/lib/premiumOfferSample";
import { AnswerOption } from "@/components/question/AnswerOption";
import { AnswerFeedback } from "@/components/question/AnswerFeedback";

const RichText = dynamic(() => import("@/components/v2/RichText").then(mod => mod.RichText));

export interface PremiumOfferContext {
  examId?: string;
  title: string;
  kind: "test" | "mock" | "drill" | "stats" | "general" | "quiz";
  detail?: string;
  benefits?: string[];
  /** A v1 category, or a v2 drill key or domain. */
  topic?: string;
  stat?: { label: string; correct: number; total: number; community?: boolean };
}

interface Props {
  context: PremiumOfferContext;
  onUpgrade: () => Promise<void>;
  onClose: () => void;
  closeLabel?: string;
}

const PREVIEW_LABELS: Record<PremiumOfferContext["kind"], string> = {
  test: "Try a free question",
  mock: "Try an untimed sample",
  drill: "Try a worked example",
  stats: "Preview question stats",
  general: "Preview question stats",
  quiz: "Compare quiz limits",
};

const INCLUDED: Record<PremiumOfferContext["kind"], string[]> = {
  test: ["Take the full practice test and see your results.", "Review the questions you missed."],
  mock: ["Rehearse the full timed session.", "Review the questions you missed after the mock."],
  drill: ["Practice at your own pace.", "See the explanation after each answer."],
  stats: ["See your accuracy by question.", "Find your most-missed questions first."],
  general: ["Unlock Premium practice tests and training.", "See your full question stats across Tigertest."],
  quiz: ["Create more quizzes and include more questions in each one."],
};

function QuizLimitsPreview() {
  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">Quiz creator limits by plan</caption>
      <thead><tr className="border-b border-brand-border-light">
        <th scope="col" className="py-2">Limit</th><th scope="col">Free</th><th scope="col" className="text-brand-dark">Premium</th>
      </tr></thead>
      <tbody>
        <tr><th scope="row" className="py-2 font-normal">Quizzes</th><td>{QUIZ_LIMITS.free.quizzes}</td><td>{QUIZ_LIMITS.premium.quizzes}</td></tr>
        <tr><th scope="row" className="py-2 font-normal">Questions per quiz</th><td>{QUIZ_LIMITS.free.questions}</td><td>{QUIZ_LIMITS.premium.questions}</td></tr>
      </tbody>
    </table>
  );
}

function StatPreview({ stat }: Pick<PremiumOfferContext, "stat">) {
  const usable = stat && Number.isFinite(stat.total) && stat.total > 0 &&
    Number.isFinite(stat.correct) && stat.correct >= 0 && stat.correct <= stat.total;
  const row = usable ? stat : { label: "Sample question", correct: 2, total: 5, community: false };
  return (
    <div className="space-y-2 rounded-lg bg-brand-light p-3">
      <p className="text-xs font-semibold text-brand-dark">
        {usable ? row.community ? "Across learners on this exam" : "From your practice" : "Example stats"}
      </p>
      <p className="font-semibold">{row.label}</p>
      <p className="text-sm">{row.correct} of {row.total} answers correct</p>
      <progress className="h-2 w-full appearance-none overflow-hidden rounded-full bg-brand-border-light accent-brand [&::-moz-progress-bar]:bg-brand [&::-webkit-progress-bar]:bg-brand-border-light [&::-webkit-progress-value]:bg-brand" value={row.correct} max={row.total} aria-label="Correct answers" />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        {usable ? "Full stats show the questions missed most often." : "Your own results appear as you answer questions."}
      </p>
    </div>
  );
}

function QuestionPreview({ examId, topic }: { examId: string; topic?: string }) {
  const { language } = useLanguage();
  const [sample, setSample] = useState<PremiumOfferSample | null | undefined>();
  const [chosen, setChosen] = useState<number | null>(null);
  useEffect(() => {
    let active = true;
    import("@/lib/premiumOfferSample").then(mod => mod.loadPremiumOfferSample(examId, language, topic))
      .then(value => { if (active) setSample(value); })
      .catch(() => { if (active) setSample(null); });
    return () => { active = false; };
  }, [examId, language, topic]);
  if (sample === undefined) return <p role="status" className="text-sm">Loading your sample...</p>;
  if (!sample) return <p role="status" className="text-sm text-gray-600 dark:text-gray-300">A sample is unavailable for this exam right now.</p>;
  const render = (value: string) => sample.rich ? <RichText text={value} /> : value;
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-brand-dark">Free practice sample</p>
      {sample.passage && (sample.passage.length > 650 ? (
        <details className="rounded-lg border border-brand-border-light bg-brand-light p-3">
          <summary className="cursor-pointer text-sm font-semibold text-brand-dark">Read the full passage</summary>
          <div className="mt-2 text-sm">{render(sample.passage)}</div>
        </details>
      ) : <blockquote className="border-l-2 border-brand pl-3 text-sm">{render(sample.passage)}</blockquote>)}
      <div className="font-semibold">{render(sample.stem)}</div>
      <div className="space-y-2">
        {sample.options.map((option, i) => (
          <AnswerOption key={i} letter={String.fromCharCode(65 + i)} compact
            state={chosen === null ? "idle" : i === sample.correctIndex ? "correct" : i === chosen ? "wrong" : "dim"}
            srLabel={chosen === null ? undefined : i === sample.correctIndex ? "Correct answer" : i === chosen ? "Your answer, incorrect" : undefined}
            interactive={chosen === null} disabled={chosen !== null} onClick={() => setChosen(i)}>
            {render(option)}
          </AnswerOption>
        ))}
      </div>
      {chosen !== null && <div role="status" aria-live="polite">
        <AnswerFeedback correct={chosen === sample.correctIndex}
          title={chosen === sample.correctIndex ? "Correct!" : `Correct answer: ${String.fromCharCode(65 + sample.correctIndex)}`}>
          {render(sample.explanation)}
        </AnswerFeedback>
      </div>}
    </div>
  );
}

/** Both direct locks and the shared paywall dialog use the same offer and existing checkout action. */
export function ContextualPremiumOffer({ context, onUpgrade, onClose, closeLabel = "Not now" }: Props) {
  const price = usePremiumPrice();
  const [open, setOpen] = useState(false);
  const [previewVisited, setPreviewVisited] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const purchasing = useRef(false);
  const contentId = useId();
  const { language } = useLanguage();
  const { kind, examId, title, detail, benefits, topic, stat } = context;
  const tiger = examId ? getTigerAsset(getExamById(examId)?.variantOf ?? examId, 1) : getSiteTigerAsset(1);
  const previewKind = kind === "quiz" ? "quiz" : kind === "general" || kind === "stats" || !examId ? "stats" : kind;

  async function buy() {
    if (purchasing.current) return;
    purchasing.current = true;
    setError(false);
    setBusy(true);
    try { await onUpgrade(); }
    catch { setError(true); }
    finally {
      purchasing.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="flex min-w-0 flex-col text-left text-gray-900 dark:text-gray-50">
      <header className="mx-4 mt-4 flex items-center justify-between gap-3 rounded-xl border border-brand-border-light bg-brand-light p-5 pr-8">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-bold text-brand-dark">Tigertest Premium</p>
          <h2 className="text-2xl font-bold leading-tight [overflow-wrap:anywhere]">{title}</h2>
          {detail && <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{detail}</p>}
        </div>
        <Image src={tiger} alt="" width={80} height={80} className="h-16 w-16 shrink-0 object-contain" />
      </header>
      <div className="space-y-4 px-5 py-4">
        <div className="rounded-xl border border-brand-border">
          <button type="button" aria-expanded={open} aria-controls={contentId} onClick={() => { setPreviewVisited(true); setOpen(!open); }}
            className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-brand-dark hover:bg-brand-light">
            {PREVIEW_LABELS[previewKind]}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 ${open ? "rotate-180" : ""}`} />
          </button>
          <div id={contentId} hidden={!open}>
            <div className="border-t border-brand-border-light p-3">
              {previewKind === "quiz" ? <QuizLimitsPreview /> : previewKind === "stats" ? <StatPreview stat={stat} /> :
                previewVisited && <QuestionPreview key={`${examId}:${topic ?? ""}:${language}`} examId={examId!} topic={topic} />}
            </div>
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          {(benefits ?? INCLUDED[kind]).map((benefit, i) => <li key={i} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" /><span>{benefit}</span>
          </li>)}
        </ul>
      </div>
      <footer className="sticky bottom-0 z-10 border-t border-gray-200 bg-white px-5 pb-3 pt-3 dark:border-gray-800 dark:bg-gray-900">
        <button type="button" onClick={buy} disabled={busy}
          className="min-h-12 w-full rounded-full bg-brand px-4 py-3 text-[1.1875rem] font-bold leading-6 text-brand-foreground hover:bg-brand-hover active:bg-brand-hover disabled:opacity-60">
          {busy ? "Opening checkout..." : `Unlock Premium · ${price} once`}
        </button>
        <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-300">One payment for Premium across Tigertest.</p>
        {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">Checkout could not open. Please try again.</p>}
        <button type="button" className="mt-1 block min-h-11 w-full text-sm font-medium text-brand-dark underline-offset-2 hover:underline" onClick={onClose}>
          {closeLabel}
        </button>
      </footer>
    </div>
  );
}
