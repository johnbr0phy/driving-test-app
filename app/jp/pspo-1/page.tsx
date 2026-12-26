import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "PSPO I 日本語模擬試験 2027";
const topics = "プロダクトの価値、プロダクトバックログの管理、ステークホルダーとの連携";
const description = `${topics}を日本語の解説付き練習問題と80問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/pspo-1" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "pspo", code: "PSPO I", topics, count: 80, owner: "Scrum.org",
    source: "https://www.scrum.org/assessments/professional-scrum-product-owner-i-certification",
  });
}
