import "@/lib/banks/auvic";
import content from "@/lib/landings/auvic.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("auvic", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="auvic" lang="es" content={content} samples />;
}
