import "@/lib/banks/nscacpt";
import content from "@/lib/landings/nscacpt.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nscacpt", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nscacpt" lang="es" content={content} samples />;
}
