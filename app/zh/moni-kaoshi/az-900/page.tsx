import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "AZ-900 Azure 基础知识简体中文模拟考试 2027";
const description = "用简体中文备考 AZ-900，练习云计算、Azure 服务和治理等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("az900", "云计算、Azure 服务和治理",
    "https://learn.microsoft.com/zh-cn/credentials/certifications/azure-fundamentals/");
}
