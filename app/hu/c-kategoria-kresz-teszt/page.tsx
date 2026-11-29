import "@/lib/banks/hutruck";
import type { Metadata } from "next";
import content from "@/lib/landings/hutruck.hu.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("hutruck", "hu", c);

export default function Page() {
  return <TranslatedExamLanding examId="hutruck" lang="hu" content={c} samples related />;
}
