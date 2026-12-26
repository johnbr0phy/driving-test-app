import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CISM 日本語模擬試験 2027";
const topics = "情報セキュリティガバナンス、リスク管理、インシデント管理";
const description = `${topics}を日本語の解説付き練習問題と75問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/cism" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "cism", code: "CISM", topics, count: 75, owner: "ISACA",
    source: "https://www.isaca.org/credentialing/cism",
  });
}
