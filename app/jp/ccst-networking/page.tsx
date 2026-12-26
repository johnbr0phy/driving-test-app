import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "Cisco CCST Networking 日本語模擬試験 2027";
const topics = "ネットワークの基礎、機器の接続、トラブルシューティング";
const description = `${topics}を日本語の解説付き練習問題と45問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/ccst-networking" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "ccst", code: "Cisco CCST Networking", topics, count: 45, owner: "Cisco",
    source: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-networking.html",
  });
}
