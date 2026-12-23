"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function PesticideStatsPage() {
  return <FamilyStatsPage exam={getExamById("pesticide")!} />;
}
