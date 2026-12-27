import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "PRINCE2 7 Foundation 日本語模擬試験 2027";
const topics = "プロジェクト管理の原則、プラクティス、プロセス、人の役割";
const description = `${topics}を日本語の解説付き練習問題と60問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/prince2-foundation" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "prince2", code: "PRINCE2 7 Foundation", topics, count: 60, owner: "PeopleCert",
    source: "https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/prince2-7-foundation-3579",
  });
}
