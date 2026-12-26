import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "PMI-ACP 日本語模擬試験 2027";
const topics = "アジャイルの考え方、リーダーシップ、プロダクトと価値の提供";
const description = `${topics}を日本語の解説付き練習問題と60問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/pmi-acp" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "pmiacp", code: "PMI-ACP", topics, count: 60, owner: "PMI",
    source: "https://www.pmi.org/certifications/agile-acp",
  });
}
