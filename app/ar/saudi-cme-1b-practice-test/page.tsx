import "@/lib/banks/sacme1b";
import type { Metadata } from "next";
import content from "@/lib/landings/sacme1b.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("sacme1b", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="sacme1b" lang="ar" content={c} samples="guest" />;
}
