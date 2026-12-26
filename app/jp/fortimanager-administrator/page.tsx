import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "FortiManager Administrator 日本語模擬試験 2027";
const topics = "FortiManagerによるデバイス管理、ポリシーパッケージ、設定の同期";
const description = `${topics}を日本語の解説付き練習問題と40問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/fortimanager-administrator" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "fmgadmin", code: "FortiManager Administrator", topics, count: 40, owner: "Fortinet",
    source: "https://training.fortinet.com/local/staticpage/view.php?page=fortimanager_administrator_exam",
  });
}
