import "@/lib/banks/cafsc";
import content from "@/lib/landings/cafsc.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cafsc", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cafsc" lang="es" content={content} samples />;
}
