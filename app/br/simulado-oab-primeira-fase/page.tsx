import "@/lib/banks/brordem";
import type { Metadata } from "next";
import content from "@/lib/landings/brordem.pt.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("brordem", "pt", c);

export default function Page() {
  return <TranslatedExamLanding examId="brordem" lang="pt" content={c} samples related />;
}
