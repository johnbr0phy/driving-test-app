import "@/lib/banks/forklift";
import content from "@/lib/landings/forklift.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("forklift", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="forklift" lang="es" content={content} samples />;
}
