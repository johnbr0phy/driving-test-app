"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function BrokerDrillPage() {
  return <ExamDrillPage exam={getExamById("realestatebroker")!} />;
}
