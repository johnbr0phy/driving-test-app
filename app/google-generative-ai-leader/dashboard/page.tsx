"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function GenerativeAiLeaderDashboardPage() {
  return <ExamDashboard exam={getExamById("genaileader")!} />;
}
