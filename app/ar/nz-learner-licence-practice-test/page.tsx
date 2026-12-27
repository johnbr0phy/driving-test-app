import "@/lib/banks/nzroad";
import type { Metadata } from "next";
import content from "@/lib/landings/nzroad.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nzroad", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="nzroad" lang="ar" content={c} samples="guest" />;
}
