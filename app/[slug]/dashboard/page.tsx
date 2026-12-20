"use client";

import { notFound } from "next/navigation";
import { SharedExamLoading, useSharedExamRoute } from "@/components/exam/useSharedExamRoute";
import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { DashboardV2 } from "@/components/v2/DashboardV2";

// Every v1 and v2 exam's dashboard (lib/examAppRoute.ts). A v1 dashboard reads
// stored progress only; a v2 one needs the bank.
export default function Page() {
  const { route, ready, failed } = useSharedExamRoute((r) => r.kind === "v2");
  if (!route) notFound();
  if (!ready) return <SharedExamLoading failed={failed} v2={route.kind === "v2"} />;
  return route.kind === "v1" ? <ExamDashboard exam={route.exam} /> : <DashboardV2 exam={route.exam} />;
}
