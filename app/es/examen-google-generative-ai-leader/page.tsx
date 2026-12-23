import "@/lib/banks/genaileader";
import content from "@/lib/landings/genaileader.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("genaileader", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="genaileader" lang="es" content={content} samples />;
}
