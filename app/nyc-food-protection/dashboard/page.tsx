"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NycFoodDashboardPage() {
  return <ExamDashboard exam={getExamById("nycfood")!} />;
}
