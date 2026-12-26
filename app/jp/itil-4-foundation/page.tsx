import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "ITIL 4 Foundation 日本語模擬試験 2027";
const topics = "サービスマネジメントの基本概念、指針、サービスバリューシステムとプラクティス";
const description = `${topics}を日本語の解説付き練習問題と40問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/itil-4-foundation" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "itil", code: "ITIL 4 Foundation", topics, count: 40, owner: "PeopleCert",
    source: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565",
  });
}
