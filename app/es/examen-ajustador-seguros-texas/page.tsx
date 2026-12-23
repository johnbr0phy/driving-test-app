import "@/lib/banks/txadjuster";
import content from "@/lib/landings/txadjuster.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("txadjuster", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="txadjuster" lang="es" content={content} samples />;
}
