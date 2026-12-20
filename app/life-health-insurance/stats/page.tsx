"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function InsuranceStatsPage() {
  return <FamilyStatsPage exam={getExamById("insurance")!} />;
}
