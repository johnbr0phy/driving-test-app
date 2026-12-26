import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "Microsoft AZ-900 日本語模擬試験 2027";
const topics = "Azureのクラウドの概念、サービス、ガバナンス";
const description = `${topics}を日本語の解説付き練習問題と50問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/az-900" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "az900", code: "AZ-900", topics, count: 50, owner: "Microsoft",
    source: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
  });
}
