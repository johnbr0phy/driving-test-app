"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function CnaStatsPage() {
  return <FamilyStatsPage exam={getExamById("cna")!} />;
}
