import "@/lib/banks/nodrosje";
import type { Metadata } from "next";
import content from "@/lib/landings/nodrosje.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nodrosje", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nodrosje" lang="nb" content={c} samples related />;
}
