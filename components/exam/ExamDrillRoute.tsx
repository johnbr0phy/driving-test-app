"use client";

import { notFound } from "next/navigation";
import { useSharedExamRoute } from "@/components/exam/useSharedExamRoute";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";

// The drill reads saved sessions immediately. ExamDrillPage can load
// translated text in the background.
export function ExamDrillRoute() {
  const { route } = useSharedExamRoute(() => false);
  if (!route || route.kind !== "v1") notFound();
  return <ExamDrillPage exam={route.exam} />;
}
