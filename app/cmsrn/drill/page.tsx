"use client";

import "@/lib/banks/cmsrn";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CmsrnDrillPage() {
  return <ExamDrillPage exam={getExamById("cmsrn")!} />;
}
