import "@/lib/banks/nycfood";
import content from "@/lib/landings/nycfood.bn.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nycfood", "bn", content);

export default function Page() {
  return <TranslatedExamLanding examId="nycfood" lang="bn" content={content} samples />;
}
