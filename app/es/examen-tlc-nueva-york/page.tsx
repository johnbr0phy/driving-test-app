import "@/lib/banks/nyctlc";
import content from "@/lib/landings/nyctlc.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nyctlc", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nyctlc" lang="es" content={content} samples />;
}
