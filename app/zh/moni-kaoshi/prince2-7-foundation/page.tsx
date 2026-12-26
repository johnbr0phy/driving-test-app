import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "PRINCE2 7 Foundation 项目管理基础 简体中文模拟考试 2027";
const description = "用简体中文备考 PRINCE2 7 Foundation，练习项目管理原则、人员、实践和流程等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("prince2", "项目管理原则、人员、实践和流程",
    "https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/prince2-7-foundation-3579");
}
