import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CompTIA Data+ 日本語模擬試験 2027";
const topics = "データの収集、分析、可視化、ガバナンス";
const description = `${topics}を日本語の解説付き練習問題と90問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/comptia-data-plus" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "dataplus", code: "CompTIA Data+", topics, count: 90, owner: "CompTIA",
    source: "https://www.comptia.org/en-us/certifications/data/v2/",
  });
}
