import "@/lib/banks/nlvca";
import content from "@/lib/landings/nlvca.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nlvca", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nlvca" lang="es" content={content} samples />;
}
