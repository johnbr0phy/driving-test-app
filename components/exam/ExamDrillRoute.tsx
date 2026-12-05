"use client";

import { notFound } from "next/navigation";
import { useSharedExamRoute } from "@/components/exam/useSharedExamRoute";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";

// The client half of app/[slug]/drill: a v1 exam's drill reads saved sessions
// only, never the bank.
export function ExamDrillRoute() {
  const { route } = useSharedExamRoute(() => false);
  if (!route || route.kind !== "v1") notFound();
  return <ExamDrillPage exam={route.exam} />;
}
