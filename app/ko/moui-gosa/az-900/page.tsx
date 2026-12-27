import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 AZ-900 한국어 모의고사";
const description = "클라우드 개념, Azure 서비스, 거버넌스 관련 AZ-900 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("az900", "클라우드 개념, Azure 서비스, 거버넌스", "Microsoft", "https://learn.microsoft.com/ko-kr/credentials/certifications/azure-fundamentals/");
}
