"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useIsPremium } from "@/hooks/useIsPremium";
import { fetchQuestionBank, v2BankRequest } from "@/lib/fetchQuestionBank";
import { getExamV2ByPath } from "@/lib/v2/registry";
import { useStore } from "@/store/useStore";

// V2 dashboards need the questions to render. Start the request alongside
// navigation, only after someone has actually chosen a test.
export function useStartDashboard() {
  const { isPremium, ready } = useIsPremium();
  return (href: string) => {
    const [path, query] = href.split("?");
    const exam = ready && getExamV2ByPath(path);
    if (!exam) return;
    const lang = new URLSearchParams(query).get("lang") ?? useStore.getState().testLanguages?.[exam.id];
    void fetchQuestionBank(v2BankRequest(exam.id, lang), isPremium).catch(() => {
      // The dashboard will retry.
    });
  };
}

export function useSearchNavigation(query: string, href?: string) {
  const router = useRouter();
  const start = useStartDashboard();

  // Warm just the highlighted route after a pause, never the full results list.
  useEffect(() => {
    if (!href || query.length < 2) return;
    const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (network?.saveData) return;
    const timer = setTimeout(() => router.prefetch(href), 300);
    return () => clearTimeout(timer);
  }, [query, href, router]);

  return (target: string) => {
    start(target);
    router.push(target);
  };
}
