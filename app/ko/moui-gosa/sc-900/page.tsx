import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 SC-900 한국어 모의고사";
const description = "Microsoft Entra ID, 클라우드 보안, 규정 준수 관련 SC-900 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("sc900", "Microsoft Entra ID, 클라우드 보안, 규정 준수", "Microsoft", "https://learn.microsoft.com/ko-kr/credentials/certifications/security-compliance-and-identity-fundamentals/");
}
