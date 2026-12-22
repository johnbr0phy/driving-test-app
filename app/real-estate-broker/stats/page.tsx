"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function BrokerStatsPage() {
  return <FamilyStatsPage exam={getExamById("realestatebroker")!} />;
}
