import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "SC-900 安全、合规性和标识基础知识简体中文模拟考试 2027";
const description = "用简体中文备考 SC-900，练习标识管理、安全防护和合规性等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("sc900", "标识管理、安全防护和合规性",
    "https://learn.microsoft.com/zh-cn/credentials/certifications/security-compliance-and-identity-fundamentals/");
}
