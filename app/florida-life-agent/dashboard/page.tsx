"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FloridaLifeAgentDashboardPage() {
  return <ExamDashboard exam={getExamById("fllifeonly")!} />;
}
