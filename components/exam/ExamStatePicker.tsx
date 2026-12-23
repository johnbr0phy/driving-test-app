"use client";

// State choice for exam families with state variants (real estate, life &
// health and P&C insurance, and notary, whose versions are all state law with
// no national items; see EXAM_VARIANTS; a state without a version uses the
// family's national bank). It works the way the DMV picker does: the same "I'm
// taking the exam in [State]" sentence, and a visitor's IP state is set as if
// they had chosen it. The list names only the states that have their own
// version, then one "Other states" choice, so it never names a state we don't
// cover; a new state version shows up in it by itself. A state without a
// version reads as Other states, and the hero line says it gets national
// topics only. The real state code is stored even without a version: the
// family dashboard forwards to the state version once it is built, and
// `state_selected` (covered: false) shows which states people ask for.
// Per exam family and never destructive: each state variant keeps its own
// progress, and the choice (examStates[familyId]) never touches the DMV state.
// Until a state is chosen the dashboard shows a prompt card; after that the
// state is one line in the hero with a Change control.

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { useAuth } from "@/contexts/AuthContext";
import { TestLanguageSettings } from "@/components/TestLanguageChoice";
import { useSuggestedState } from "@/components/dashboard/DmvStatePicker";
import { ExamConfig, examBaseLanguage, examFamilyId, examPracticeLanguages, getExamById, getExamVariant, getExamVariants } from "@/lib/exams";
import { useTestLanguage } from "@/hooks/useTestLanguage";
import { mayForwardToVariant, stateDashboardHref } from "@/lib/stateForward";
import { stateNameEs } from "@/lib/stateSpanish";
import type { TestLanguage } from "@/i18n";
import { states } from "@/data/states";

/** Stored for anyone outside the listed states (and by pickers before Dec 2026); it stays on the national bank. */
const OTHER_STATE = "OTHER";
const OTHER_LABEL = "Other states";

/** What the hero line says for Other states, where the family has a truer line than "not covered yet". */
const OTHER_NOTE: Record<string, string> = {
  adjuster: "General all-lines topics only. Texas and Florida have their own adjuster tests.",
  cosmetology: "National NIC theory practice. Check which exam your state uses.",
  esthetician: "National NIC theory practice. Check which exam your state uses.",
  barber: "National NIC theory practice. Check which exam your state uses.",
  nailtech: "National NIC theory practice. Check which exam your state uses.",
  contractorlaw: "National topics only. Check your own board's license and lien rules too.",
  notary: "Your state has no notary exam. These general questions cover notary basics.",
};

type StateOption = { code: string; name: string };

/** The dropdown: the states with their own version, A to Z, then "Other states". */
export function stateOptions(familyId: string, lang: TestLanguage = "en"): StateOption[] {
  const spanish = lang === "es";
  const covered = states.flatMap(s => {
    const variant = getExamVariant(familyId, s.code);
    if (!variant) return [];
    const name = spanish ? stateNameEs(s) + (variant.translations?.es ? "" : " (en inglés)") : s.name;
    return [{ code: s.code, name }];
  });
  if (spanish) covered.sort((a, b) => a.name.localeCompare(b.name, "es"));
  return [...covered, { code: OTHER_STATE, name: spanish ? "Otros estados" : OTHER_LABEL }];
}

function useExamStateChoice(exam: ExamConfig, lang: TestLanguage) {
  const router = useRouter();
  const familyId = examFamilyId(exam);
  const family = getExamById(familyId);
  const chosen = useStore((state) => state.examStates[familyId]);
  const setExamState = useStore((state) => state.setExamState);
  // On a variant page the page itself is the state; elsewhere the saved choice.
  // A state without its own version (or a code that is not a state) reads as Other.
  const saved = exam.jurisdiction?.code ?? chosen;
  const code = saved && !getExamVariant(familyId, saved) ? OTHER_STATE : saved;
  const choose = (next: string, via: "picker" | "geo" = "picker") => {
    if (next !== chosen) {
      window.gtag?.("event", "state_selected", { state: next, via, exam: familyId, covered: !!getExamVariant(familyId, next) });
    }
    setExamState(familyId, next);
    const target = getExamVariant(familyId, next) ?? family;
    if (target && target.id !== exam.id) router.push(stateDashboardHref(target, lang));
  };
  return { familyId, family, chosen, code, choose };
}

function StateSelect({ familyId, lang, value, onChange, className, placeholder, label }: {
  familyId: string;
  lang: TestLanguage;
  value: string | undefined;
  onChange: (code: string) => void;
  className: string;
  placeholder: string;
  /** Fixed trigger text (e.g. "Change") instead of the selected state's name. */
  label?: string;
}) {
  const options = stateOptions(familyId, lang);
  const name = lang === "es" ? (label ? "Cambiar estado del examen" : "Estado del examen") : (label ? `${label} exam state` : "Exam state");
  return (
    <Select onValueChange={onChange} value={value}>
      <SelectTrigger aria-label={name} className={className}>
        {label ?? <SelectValue placeholder={placeholder} />}
      </SelectTrigger>
      <SelectContent>
        {options.map((s) => (
          <SelectItem key={s.code} value={s.code}>
            {s.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** First-visit card on a family dashboard; renders nothing once a state is chosen. */
export function ExamStatePrompt({ exam, lang }: { exam: ExamConfig; lang: TestLanguage }) {
  const hydrated = useHydration();
  const { user } = useAuth();
  const firestoreLoaded = useStore((state) => state.firestoreLoaded);
  const { familyId, chosen, choose } = useExamStateChoice(exam, lang);
  const variants = getExamVariants(familyId);
  // A signed-in account on a new device has its choice in flight from
  // Firestore, so wait for it before guessing.
  const needsState = hydrated && variants.length > 0 && !exam.variantOf && !chosen && (!user || firestoreLoaded);
  const geo = useSuggestedState(needsState);
  // Like the DMV: the visitor's IP state is set as if they had chosen it,
  // whether or not it has a state version yet. The hero line says which.
  const geoState = geo.state;
  // Someone already studying the national exam (or studying it in a language
  // the state version lacks) is not sent to an empty state version on a guess:
  // the card asks instead (lib/stateForward.ts).
  const mayForward = useMayForward(exam);
  const geoVariant = getExamVariant(familyId, geoState);
  const geoHeld = !!geoVariant && !mayForward(geoVariant);
  const applied = useRef(false);
  useEffect(() => {
    if (!needsState || !geoState || geoHeld || applied.current) return;
    applied.current = true;
    choose(geoState, "geo");
  }, [needsState, geoState, geoHeld, choose]);
  if (!needsState || !geo.done || (geoState && !geoHeld)) return null;
  // A short family names its states; a long one counts them.
  const names =
    variants.length <= 6
      ? new Intl.ListFormat("en", { type: "conjunction" }).format(variants.map((v) => v.jurisdiction!.name).sort())
      : `${variants.length} states`;

  return (
    <div className="rounded-xl bg-white dark:bg-gray-900 border border-brand-border-light p-4 mb-4">
      <div className="flex flex-wrap items-center gap-x-1.5 text-lg font-medium text-gray-800 dark:text-gray-100">
        <span>{lang === "es" ? "Voy a presentar el examen en" : "I'm taking the exam in"}</span>
        <StateSelect
          familyId={familyId}
          lang={lang}
          value={undefined}
          onChange={(next) => choose(next)}
          placeholder={lang === "es" ? "elige un estado" : "choose a state"}
          className="w-auto inline-flex text-lg font-semibold text-brand-dark border-none shadow-none focus:ring-0 focus:ring-offset-0 px-1 underline decoration-brand-border decoration-2 underline-offset-4 hover:decoration-brand h-auto"
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {lang === "es"
          ? "Elige la versión de tu estado. Si no aparece, selecciona «Otros estados» para practicar el temario nacional."
          : `${names} ${variants.length === 1 ? "has" : "have"} state-specific practice so far. Other states get the national topics.`}
      </p>
    </div>
  );
}

/** Whether the family dashboard may send this person on to a state version by itself (lib/stateForward.ts). */
function useMayForward(exam: ExamConfig) {
  const family = getExamById(examFamilyId(exam)) ?? exam;
  const { lang } = useTestLanguage(family.id, examPracticeLanguages(family), examBaseLanguage(family));
  const completedTests = useStore((s) => s.completedTests);
  const currentTests = useStore((s) => s.currentTests);
  const trainingSets = useStore((s) => s.trainingSets);
  return (variant: ExamConfig) => mayForwardToVariant(family, variant, lang, { completedTests, currentTests, trainingSets });
}

/** One line in the dashboard hero: the chosen state, its coverage and a Change control. */
export function ExamStateLine({ exam, lang, offered, onLanguageChange }: {
  exam: ExamConfig;
  lang: TestLanguage;
  offered: TestLanguage[];
  onLanguageChange: (lang: TestLanguage) => void;
}) {
  const hydrated = useHydration();
  const { familyId, code, choose } = useExamStateChoice(exam, lang);
  if (!hydrated || getExamVariants(familyId).length === 0 || !code) return <TestLanguageSettings offered={offered} value={lang} onChange={onLanguageChange} />;
  const name = stateOptions(familyId, lang).find((s) => s.code === code)?.name;
  if (!name) return <TestLanguageSettings offered={offered} value={lang} onChange={onLanguageChange} />;
  // On the national dashboard with a state that has its own version (kept
  // here because of national progress): link to it instead of "not covered".
  const ownVersion = exam.jurisdiction ? undefined : getExamVariant(familyId, code);

  const displayName = ownVersion ? (lang === "es" ? "Versión nacional" : "National version") : name;
  const coverage = lang === "es"
          ? exam.jurisdiction
            ? ` · ${exam.testCount * exam.questionsPerTest} preguntas del temario estatal`
            : ownVersion
              ? <>{" · "}<Link href={stateDashboardHref(ownVersion, lang)} className="text-brand-dark font-medium underline underline-offset-2">Cambiar a {name}</Link></>
              : " · temario nacional"
          : exam.jurisdiction
          ? exam.theoryProvider
            ? ` · ${exam.questionsPerTest} questions on the ${exam.theoryProvider} theory outline`
            : exam.statePracticeCount
              ? ` · ${exam.questionsPerTest} questions including ${name} law`
              : ` · every question written from ${name} law`
          : ownVersion
            ? <>{" · "}<Link href={stateDashboardHref(ownVersion, lang)} className="text-brand-dark font-medium underline underline-offset-2">Switch to {name}</Link></>
            : code === OTHER_STATE && OTHER_NOTE[familyId]
              ? ` · ${OTHER_NOTE[familyId]}`
              : " · national topics only, state law not covered yet";

  if (offered.length > 1) {
    return (
      <TestLanguageSettings offered={offered} value={lang} onChange={onLanguageChange} state={displayName}>
        <StateSelect
          familyId={familyId}
          lang={lang}
          value={code}
          onChange={(next) => choose(next)}
          placeholder={lang === "es" ? "Elige un estado" : "Choose a state"}
          className="h-9 w-full text-sm"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {displayName}
          {coverage}
        </p>
      </TestLanguageSettings>
    );
  }

  return (
    <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 text-xs">
      <span className="text-gray-500 dark:text-gray-400 min-w-0">
        <span className="font-semibold text-gray-800 dark:text-gray-100">{displayName}</span>
        {coverage}
      </span>
      <StateSelect
        familyId={familyId}
        lang={lang}
        value={code}
        onChange={(next) => choose(next)}
        placeholder={lang === "es" ? "Cambiar" : "Change"}
        label={lang === "es" ? "Cambiar" : "Change"}
        className="w-auto h-auto px-0 py-1 -my-1 border-none shadow-none focus:ring-0 focus:ring-offset-0 text-brand-dark font-medium text-xs gap-1 flex-shrink-0"
      />
    </div>
  );
}
