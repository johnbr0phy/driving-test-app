import "@/lib/banks/dp700";
import content from "@/lib/landings/dp700.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("dp700", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="dp700" lang="es" content={content} samples />;
}
