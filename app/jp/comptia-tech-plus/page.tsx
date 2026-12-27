import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CompTIA Tech+ 日本語模擬試験 2027";
const topics = "ITの基礎、機器とソフトウェア、データ管理、セキュリティ";
const description = `${topics}を日本語の解説付き練習問題と70問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/comptia-tech-plus" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "techplus", code: "CompTIA Tech+", topics, count: 70, owner: "CompTIA",
    source: "https://www.comptia.org/en-us/certifications/tech/",
  });
}
