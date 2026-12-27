import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "Google Cloud Professional Data Engineer 日本語模擬試験 2027";
const topics = "データ処理システムの設計、データの取り込みと保存、分析の準備";
const description = `${topics}を日本語の解説付き練習問題と50問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/google-cloud-professional-data-engineer" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "gcppde", code: "Google Cloud Professional Data Engineer", topics, count: 50, owner: "Google Cloud",
    source: "https://cloud.google.com/learn/certification/data-engineer",
  });
}
