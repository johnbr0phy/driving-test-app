import "@/lib/banks/nosamfunn";
import content from "@/lib/landings/nosamfunn.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nosamfunn", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nosamfunn" lang="es" content={content} samples />;
}
