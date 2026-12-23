import "@/lib/banks/nscacscs";
import content from "@/lib/landings/nscacscs.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nscacscs", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nscacscs" lang="es" content={content} samples />;
}
