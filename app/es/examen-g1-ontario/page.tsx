import "@/lib/banks/caon";
import content from "@/lib/landings/caon.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("caon", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="caon" lang="es" content={content} samples />;
}
