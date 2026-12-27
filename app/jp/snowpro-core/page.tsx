import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "SnowPro Core 日本語模擬試験 2027";
const topics = "Snowflakeのアーキテクチャ、セキュリティ、データの読み込みと処理";
const description = `${topics}を日本語の解説付き練習問題と50問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/snowpro-core" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "snowpro", code: "SnowPro Core", topics, count: 50, owner: "Snowflake",
    source: "https://learn.snowflake.com/en/certifications/snowpro-core-jpn-C03/",
  });
}
