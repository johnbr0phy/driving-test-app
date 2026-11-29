import type { Metadata } from "next";
import { V2Shell } from "@/components/v2/V2Shell";
import { examV2AppMetadata } from "@/lib/examSeo";
import { FMGADMIN } from "@/lib/v2/exams/fmgadmin";

export const metadata: Metadata = examV2AppMetadata(FMGADMIN);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <V2Shell theme={FMGADMIN.theme}>{children}</V2Shell>;
}
