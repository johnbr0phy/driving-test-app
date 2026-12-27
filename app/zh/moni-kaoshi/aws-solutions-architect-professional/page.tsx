import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "AWS 解决方案架构师（专业级） SAP-C03 简体中文模拟考试 2027";
const description = "用简体中文备考 SAP-C03，练习云原生设计、混合架构和灾难恢复等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("awssap", "云原生设计、混合架构和灾难恢复",
    "https://aws.amazon.com/certification/certified-solutions-architect-professional/");
}
