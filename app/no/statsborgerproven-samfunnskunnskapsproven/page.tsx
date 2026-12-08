import "@/lib/banks/nosamfunn";
import type { Metadata } from "next";
import content from "@/lib/landings/nosamfunn.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nosamfunn", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nosamfunn" lang="nb" content={c} samples related />;
}
