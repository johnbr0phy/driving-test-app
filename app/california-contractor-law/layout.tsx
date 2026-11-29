import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cslblaw");

export default function CaliforniaContractorLawAgentLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cslblaw" className="flex-1 flex flex-col">{children}</div>;
}
