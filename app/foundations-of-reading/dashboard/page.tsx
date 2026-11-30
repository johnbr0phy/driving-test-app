"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FoundreadingDashboardPage() {
  return <ExamDashboard exam={getExamById("foundreading")!} />;
}
