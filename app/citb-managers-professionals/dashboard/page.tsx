"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function UkcitbmapDashboardPage() {
  return <ExamDashboard exam={getExamById("ukcitbmap")!} />;
}
