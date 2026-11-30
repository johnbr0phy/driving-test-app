"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function JourneymanPlumberDashboardPage() {
  return <ExamDashboard exam={getExamById("plumberjourney")!} />;
}
