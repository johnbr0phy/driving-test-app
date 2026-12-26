import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "AWS 云从业者 CLF-C02 简体中文模拟考试 2027";
const description = "用简体中文备考 CLF-C02，练习云概念、安全与合规、云服务和定价等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("aws", "云概念、安全与合规、云服务和定价",
    "https://aws.amazon.com/certification/certified-cloud-practitioner/");
}
