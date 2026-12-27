import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "SSCP 日本語模擬試験 2027";
const topics = "セキュリティ運用、リスクの特定と監視、アクセス制御";
const description = `${topics}を日本語の解説付き練習問題と100問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/isc2-sscp" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "sscp", code: "SSCP", topics, count: 100, owner: "ISC2",
    source: "https://www.isc2.org/Exams/Exam-Language-Availability",
  });
}
