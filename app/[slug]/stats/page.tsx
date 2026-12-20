"use client";

import { notFound } from "next/navigation";
import { SharedExamLoading, useSharedExamRoute } from "@/components/exam/useSharedExamRoute";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { StatsV2 } from "@/components/v2/StatsV2";

// Every v1 and v2 exam's stats page (lib/examAppRoute.ts). Both need the bank.
export default function Page() {
  const { route, ready, failed } = useSharedExamRoute(() => true);
  if (!route) notFound();
  if (!ready) return <SharedExamLoading failed={failed} v2={route.kind === "v2"} />;
  return route.kind === "v1" ? <ExamStatsPage exam={route.exam} /> : <StatsV2 exam={route.exam} />;
}
