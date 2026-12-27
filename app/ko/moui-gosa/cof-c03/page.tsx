import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 SnowPro Core COF-C03 모의고사";
const description = "Snowflake 아키텍처, 데이터 로드, 쿼리 최적화와 데이터 협업 관련 COF-C03 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("snowpro", "Snowflake 아키텍처, 데이터 로드, 쿼리 최적화와 데이터 협업", "Snowflake", "https://learn.snowflake.com/en/certifications/snowpro-core-c03/", "실제 SnowPro Core 시험은 100문항에 115분입니다. 모의고사는 비슷한 속도로 절반 분량을 풉니다.");
}
