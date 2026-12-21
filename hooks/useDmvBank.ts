"use client";

import { useEffect, useState } from "react";
import { useClassMemberships } from "@/hooks/useClassMemberships";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import type { Language } from "@/i18n";
import { fetchQuestionBank } from "@/lib/fetchQuestionBank";
import { useStore } from "@/store/useStore";
import type { Question } from "@/types";

type Result = { key: string; bank: Question[] | null };

/** Scope the in-memory response to the current viewer, state and translation.
 * Payment and class hints trigger a fresh read, never an authorization grant. */
export function useDmvBank(state: string | null, language: Language, inClass: boolean) {
  const { user, ready } = useAccountNavigation();
  const paid = useStore(s => s.subscription?.isPremium === true);
  const proofs = useClassMemberships().filter(m => m.kind !== "quiz" && m.examId === "dmv")
    .map(m => [m.code, m.memberId]);
  const key = ready && state ? JSON.stringify([user?.uid, state, language, paid, inClass, proofs]) : null;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!key || !state) {
      setResult(null);
      return;
    }
    let active = true;
    fetchQuestionBank<Question[]>({ kind: "dmv", id: "dmv", state, language }, paid)
      .then(({ bank }) => {
        if (active) setResult({ key, bank: Array.isArray(bank) && bank.length ? bank : null });
      })
      .catch(() => {
        if (active) setResult({ key, bank: null });
      });
    return () => { active = false; };
  }, [key, state, language, paid]);

  const current = result?.key === key ? result : null;
  return { bank: current?.bank ?? null, failed: current?.bank === null };
}
