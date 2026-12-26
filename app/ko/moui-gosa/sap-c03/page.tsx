import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 SAP-C03 AWS 공인 솔루션스 아키텍트 프로페셔널 모의고사";
const description = "클라우드 아키텍처, 마이그레이션, 비용 최적화와 자동화 관련 SAP-C03 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("awssap", "클라우드 아키텍처, 마이그레이션, 비용 최적화와 자동화", "AWS", "https://aws.amazon.com/certification/certified-solutions-architect-professional/");
}
