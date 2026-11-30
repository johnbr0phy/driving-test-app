"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CmsrnDashboardPage() {
  return <ExamDashboard exam={getExamById("cmsrn")!} />;
}
