"use client";

import { use, useLayoutEffect, useMemo, useState } from "react";
import { useClassMemberships } from "@/hooks/useClassMemberships";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import type { Language } from "@/i18n";
import { fetchQuestionBank, peekQuestionBank, pendingQuestionBank } from "@/lib/fetchQuestionBank";
import { useStore } from "@/store/useStore";
import type { Question } from "@/types";

type Result = { key: string; bank: Question[] | null };

/** Scope the in-memory response to the current viewer, state and translation.
 * Payment and class hints trigger a fresh read, never an authorization grant. */
export function useDmvBank(state: string | null, language: Language, preload = false) {
  const { user, ready } = useAccountNavigation();
  const paid = useStore(s => s.subscription?.isPremium === true);
  const proofs = useClassMemberships().filter(m => m.kind !== "quiz" && m.examId === "dmv")
    .map(m => [m.code, m.memberId]);
  const key = ready && state ? JSON.stringify([user?.uid, state, language, paid, proofs]) : null;
  const [result, setResult] = useState<Result | null>(null);

  const request = useMemo(() => state ? { kind: "dmv", id: "dmv", state, language } as const : null, [state, language]);
  const waitingFor = !preload && result?.key !== key ? key : null;
  const pending = useMemo(() => waitingFor && request && pendingQuestionBank(request, paid),
    [waitingFor, request, paid]);
  if (pending) use(pending);

  useLayoutEffect(() => {
    if (!key || !request) {
      setResult(null);
      return;
    }
    let active = true;
    const finish = (bank?: Question[]) => {
      if (active && !preload) setResult({ key, bank: Array.isArray(bank) && bank.length ? bank : null });
    };
    const warm = peekQuestionBank<Question[]>(request, paid);
    if (warm) finish(warm.bank);
    else fetchQuestionBank<Question[]>(request, paid).then(reply => finish(reply.bank), () => finish());
    return () => { active = false; };
  }, [key, request, paid, preload]);

  const current = result?.key === key ? result : null;
  return { bank: current?.bank ?? null, failed: current?.bank === null };
}
