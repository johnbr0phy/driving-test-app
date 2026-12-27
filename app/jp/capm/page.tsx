import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CAPM 日本語模擬試験 2027";
const topics = "プロジェクト管理の基礎、予測型とアジャイル型の手法、ビジネスアナリシス";
const description = `${topics}を日本語の解説付き練習問題と75問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/capm" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "capm", code: "CAPM", topics, count: 75, owner: "PMI",
    source: "https://www.pmi.org/certifications/certified-associate-capm",
  });
}
