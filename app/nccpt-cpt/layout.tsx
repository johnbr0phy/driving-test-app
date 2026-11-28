import type { Metadata } from "next";
import { V2Shell } from "@/components/v2/V2Shell";
import { examV2AppMetadata } from "@/lib/examSeo";
import { NCCPTCPT } from "@/lib/v2/exams/nccptcpt";

export const metadata: Metadata = examV2AppMetadata(NCCPTCPT);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <V2Shell theme={NCCPTCPT.theme}>{children}</V2Shell>;
}
