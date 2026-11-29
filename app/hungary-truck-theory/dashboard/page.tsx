"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function HungaryTruckDashboardPage() {
  return <ExamDashboard exam={getExamById("hutruck")!} />;
}
