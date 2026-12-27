import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "ITIL 4 Foundation IT 服务管理基础 简体中文模拟考试 2027";
const description = "用简体中文备考 ITIL 4 Foundation，练习服务管理概念、指导原则、服务价值体系和管理实践等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("itil", "服务管理概念、指导原则、服务价值体系和管理实践",
    "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565");
}
