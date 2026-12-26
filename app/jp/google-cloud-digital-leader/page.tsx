import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "Google Cloud Digital Leader 日本語模擬試験 2027";
const topics = "Google Cloudを使ったビジネス変革、データ活用、セキュリティと運用";
const description = `${topics}を日本語の解説付き練習問題と60問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/google-cloud-digital-leader" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "gcdl", code: "Google Cloud Digital Leader", topics, count: 60, owner: "Google Cloud",
    source: "https://cloud.google.com/learn/certification/cloud-digital-leader",
  });
}
