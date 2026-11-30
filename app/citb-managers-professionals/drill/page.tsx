"use client";

import "@/lib/banks/ukcitbmap";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UkcitbmapDrillPage() {
  return <ExamDrillPage exam={getExamById("ukcitbmap")!} />;
}
