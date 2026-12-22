"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function AdjusterStatsPage() {
  return <FamilyStatsPage exam={getExamById("adjuster")!} />;
}
