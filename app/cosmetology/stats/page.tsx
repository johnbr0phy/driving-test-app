"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function CosmetologyStatsPage() {
  return <FamilyStatsPage exam={getExamById("cosmetology")!} />;
}
