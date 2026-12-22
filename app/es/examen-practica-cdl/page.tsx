import "@/lib/banks/cdl";
import content from "@/lib/landings/cdl.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cdl", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cdl" lang="es" content={content} samples />;
}
