import "@/lib/banks/cna";
import content from "@/lib/landings/cna.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cna", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cna" lang="es" content={content} samples />;
}
