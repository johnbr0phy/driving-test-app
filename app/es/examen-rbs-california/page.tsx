import "@/lib/banks/calrbs";
import content from "@/lib/landings/calrbs.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("calrbs", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="calrbs" lang="es" content={content} samples />;
}
