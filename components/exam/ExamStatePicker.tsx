"use client";

// State choice for exam families with state variants (real estate in 15
// states, life & health and P&C insurance in 13, notary in CA and NY, whose
// versions are all state law with no national items; see EXAM_VARIANTS; every
// other state uses the family's national bank). Same "I'm taking the exam in
// [State]" sentence as DMV onboarding, but the dropdown lists only states with
// a variant plus "Other state", so it never implies coverage we don't have.
// Per exam family and never destructive: each state variant keeps its own
// progress, and the choice (examStates[familyId]) never touches the DMV state.
// Until a state is chosen the dashboard shows a prompt card; after that the
// state is one line in the hero with a Change control. Like the DMV (Nov
// 2026), a visitor whose IP state has a variant gets it set as if they had
// chosen it; the prompt shows only when there is no such guess.

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { useAuth } from "@/contexts/AuthContext";
import { useSuggestedState } from "@/components/dashboard/DmvStatePicker";
import { ExamConfig, examFamilyId, getExamById, getExamVariant, getExamVariants, statePoolSize } from "@/lib/exams";

/** Stored for any state without its own variant; it stays on the national bank. */
const OTHER_STATE = "OTHER";
const OTHER_LABEL = "Other state";

/** The dropdown: states with a variant (A to Z), then "Other state". */
function stateOptions(familyId: string) {
  const variants = getExamVariants(familyId)
    .map((v) => ({ code: v.jurisdiction!.code, name: v.jurisdiction!.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return [...variants, { code: OTHER_STATE, name: OTHER_LABEL }];
}

function useExamStateChoice(exam: ExamConfig) {
  const router = useRouter();
  const familyId = examFamilyId(exam);
  const family = getExamById(familyId);
  const chosen = useStore((state) => state.examStates[familyId]);
  const setExamState = useStore((state) => state.setExamState);
  // On a variant page the page itself is the state; elsewhere the saved choice.
  // A state saved before the dropdown narrowed (e.g. "AZ") reads as Other.
  const saved = exam.jurisdiction?.code ?? chosen;
  const code = saved && !getExamVariant(familyId, saved) ? OTHER_STATE : saved;
  const choose = (next: string) => {
    setExamState(familyId, next);
    const target = getExamVariant(familyId, next) ?? family;
    if (target && target.id !== exam.id) router.push(`${target.slug}/dashboard`);
  };
  return { familyId, family, chosen, code, choose };
}

function StateSelect({ familyId, value, onChange, className, placeholder, label }: {
  familyId: string;
  value: string | undefined;
  onChange: (code: string) => void;
  className: string;
  placeholder: string;
  /** Fixed trigger text (e.g. "Change") instead of the selected state's name. */
  label?: string;
}) {
  return (
    <Select onValueChange={onChange} value={value}>
      <SelectTrigger aria-label={label ? `${label} exam state` : "Exam state"} className={className}>
        {label ?? <SelectValue placeholder={placeholder} />}
      </SelectTrigger>
      <SelectContent>
        {stateOptions(familyId).map((s) => (
          <SelectItem key={s.code} value={s.code}>
            {s.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** First-visit card on a family dashboard; renders nothing once a state is chosen. */
export function ExamStatePrompt({ exam }: { exam: ExamConfig }) {
  const hydrated = useHydration();
  const { user } = useAuth();
  const firestoreLoaded = useStore((state) => state.firestoreLoaded);
  const { familyId, chosen, choose } = useExamStateChoice(exam);
  const variants = getExamVariants(familyId);
  // A signed-in account on a new device has its choice in flight from
  // Firestore, so wait for it before guessing.
  const needsState = hydrated && variants.length > 0 && !exam.variantOf && !chosen && (!user || firestoreLoaded);
  const geo = useSuggestedState(needsState);
  const geoVariant = geo.state && getExamVariant(familyId, geo.state) ? geo.state : null;
  const applied = useRef(false);
  useEffect(() => {
    if (!needsState || !geoVariant || applied.current) return;
    applied.current = true;
    choose(geoVariant);
    window.gtag?.("event", "state_selected", { state: geoVariant, via: "geo", exam: familyId });
  }, [needsState, geoVariant, choose, familyId]);
  if (!needsState || !geo.done || geoVariant) return null;
  const names = new Intl.ListFormat("en", { type: "conjunction" }).format(variants.map((v) => v.jurisdiction!.name));

  return (
    <div className="rounded-xl bg-white dark:bg-gray-900 border border-brand-border-light p-4 mb-4">
      <div className="flex flex-wrap items-center gap-x-1.5 text-lg font-medium text-gray-800 dark:text-gray-100">
        <span>I&apos;m taking the exam in</span>
        <StateSelect
          familyId={familyId}
          value={undefined}
          onChange={choose}
          placeholder="choose a state"
          className="w-auto inline-flex text-lg font-semibold text-brand-dark border-none shadow-none focus:ring-0 focus:ring-offset-0 px-1 underline decoration-brand-border decoration-2 underline-offset-4 hover:decoration-brand h-auto"
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {names} have state-specific practice. Other states get the national topics.
      </p>
    </div>
  );
}

/** One line in the dashboard hero: the chosen state, its coverage and a Change control. */
export function ExamStateLine({ exam }: { exam: ExamConfig }) {
  const hydrated = useHydration();
  const { familyId, code, choose } = useExamStateChoice(exam);
  if (!hydrated || getExamVariants(familyId).length === 0 || !code) return null;
  const name = stateOptions(familyId).find((s) => s.code === code)?.name;
  if (!name) return null;

  return (
    <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 text-xs">
      <span className="text-gray-500 dark:text-gray-400 min-w-0">
        <span className="font-semibold text-gray-800 dark:text-gray-100">{name}</span>
        {exam.jurisdiction
          ? exam.statePracticeCount
            ? ` · ${statePoolSize(exam)} questions including ${name} law`
            : ` · every question written from ${name} law`
          : " · national topics only, state law not covered yet"}
      </span>
      <StateSelect
        familyId={familyId}
        value={code}
        onChange={choose}
        placeholder="Change"
        label="Change"
        className="w-auto h-auto px-0 py-1 -my-1 border-none shadow-none focus:ring-0 focus:ring-offset-0 text-brand-dark font-medium text-xs gap-1 flex-shrink-0"
      />
    </div>
  );
}
