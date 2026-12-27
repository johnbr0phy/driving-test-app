import "@/lib/banks/auhr";
import type { Metadata } from "next";
import content from "@/lib/landings/auhr.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("auhr", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="auhr" lang="ar" content={c} samples="guest" />;
}
