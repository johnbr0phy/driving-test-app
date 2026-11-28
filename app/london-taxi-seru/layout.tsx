import type { Metadata } from "next";
import { V2Shell } from "@/components/v2/V2Shell";
import { examV2AppMetadata } from "@/lib/examSeo";
import { UKCABSERU } from "@/lib/v2/exams/ukcabseru";

export const metadata: Metadata = examV2AppMetadata(UKCABSERU);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <V2Shell theme={UKCABSERU.theme}>{children}</V2Shell>;
}
