"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function BarberStatsPage() {
  return <FamilyStatsPage exam={getExamById("barber")!} />;
}
