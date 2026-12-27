import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CompTIA Cloud+ 日本語模擬試験 2027";
const topics = "クラウド環境の設計、導入、運用、障害対応";
const description = `${topics}を日本語の解説付き練習問題と90問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/comptia-cloud-plus" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "cloudplus", code: "CompTIA Cloud+", topics, count: 90, owner: "CompTIA",
    source: "https://www.comptia.org/en-us/certifications/cloud/",
  });
}
