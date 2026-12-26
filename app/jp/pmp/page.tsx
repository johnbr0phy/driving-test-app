import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "PMP 日本語模擬試験 2027";
const topics = "チーム運営、プロジェクトの進め方、ビジネス環境";
const description = `${topics}を日本語の解説付き練習問題と90問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/pmp" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "pmp", code: "PMP", topics, count: 90, owner: "PMI",
    source: "https://www.pmi.org/certifications/project-management-pmp",
  });
}
