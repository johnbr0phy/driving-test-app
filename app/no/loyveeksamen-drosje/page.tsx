import "@/lib/banks/nold";
import type { Metadata } from "next";
import content from "@/lib/landings/nold.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nold", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nold" lang="nb" content={c} samples related />;
}
