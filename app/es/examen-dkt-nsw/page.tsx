import "@/lib/banks/aunsw";
import content from "@/lib/landings/aunsw.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("aunsw", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="aunsw" lang="es" content={content} samples />;
}
