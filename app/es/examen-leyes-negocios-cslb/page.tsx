import "@/lib/banks/cslblaw";
import content from "@/lib/landings/cslblaw.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cslblaw", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cslblaw" lang="es" content={content} samples />;
}
