import "@/lib/banks/ase";
import content from "@/lib/landings/ase.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("ase", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="ase" lang="es" content={content} samples />;
}
