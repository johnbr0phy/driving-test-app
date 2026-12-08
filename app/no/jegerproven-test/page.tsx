import "@/lib/banks/nojeger";
import type { Metadata } from "next";
import content from "@/lib/landings/nojeger.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nojeger", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nojeger" lang="nb" content={c} samples related />;
}
