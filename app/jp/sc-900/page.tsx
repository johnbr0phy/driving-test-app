import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "Microsoft SC-900 日本語模擬試験 2027";
const topics = "Microsoftのセキュリティ、コンプライアンス、IDの基礎";
const description = `${topics}を日本語の解説付き練習問題と50問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/sc-900" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "sc900", code: "SC-900", topics, count: 50, owner: "Microsoft",
    source: "https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/",
  });
}
