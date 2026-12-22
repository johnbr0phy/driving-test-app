import "@/lib/banks/nycfood";
import content from "@/lib/landings/nycfood.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nycfood", "zh", content);

export default function Page() {
  return <TranslatedExamLanding examId="nycfood" lang="zh" content={content} samples />;
}
