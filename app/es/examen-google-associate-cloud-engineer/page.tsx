import "@/lib/banks/gcpace";
import content from "@/lib/landings/gcpace.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("gcpace", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="gcpace" lang="es" content={content} samples />;
}
