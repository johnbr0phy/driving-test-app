"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { examForAppSlug, type ExamAppRoute } from "@/lib/examAppRoute";
import { loadExamBank } from "@/lib/examBankLoader";

/**
 * The exam behind a shared app/[slug] page, and whether its question bank is
 * ready. The bank (one chunk per exam) loads on demand only when needsBank
 * says the page uses it; the per-exam pages used to import it statically.
 * route is undefined for an unknown slug (the shared layout 404s first).
 */
export function useSharedExamRoute(needsBank: (route: ExamAppRoute) => boolean): { route: ExamAppRoute | undefined; ready: boolean } {
  const params = useParams();
  const route = examForAppSlug(String(params.slug ?? ""));
  const wantsBank = !!route && needsBank(route);
  const [ready, setReady] = useState(!wantsBank);

  useEffect(() => {
    if (!route || !wantsBank) return;
    let live = true;
    loadExamBank(route).then(() => live && setReady(true));
    return () => {
      live = false;
    };
    // The route is fixed by the URL; reload only when the slug changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.slug, wantsBank]);

  return { route, ready };
}

export function SharedExamLoading({ v2 }: { v2: boolean }) {
  return <div className={v2 ? "v2-focus items-center justify-center text-gray-600 dark:text-gray-300" : "p-8 text-center text-gray-600 dark:text-gray-300"}>Loading...</div>;
}
