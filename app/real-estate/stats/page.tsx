"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function RealestateStatsPage() {
  return <FamilyStatsPage exam={getExamById("realestate")!} />;
}
