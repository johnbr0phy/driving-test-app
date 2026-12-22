import "@/lib/banks/abo";
import content from "@/lib/landings/abo.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("abo", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="abo" lang="es" content={content} samples />;
}
