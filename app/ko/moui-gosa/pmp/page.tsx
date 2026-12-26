import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 PMP 한국어 모의고사";
const description = "팀 리더십, 일정, 프로젝트 리스크와 거버넌스 관련 PMP 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("pmp", "팀 리더십, 일정, 프로젝트 리스크와 거버넌스", "PMI", "https://www.pmi.org/certifications/project-management-pmp", "실제 PMP 시험은 180문항에 240분입니다. 모의고사는 실제 시험과 같은 속도로 절반 분량을 풉니다.");
}
