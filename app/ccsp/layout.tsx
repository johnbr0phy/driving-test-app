import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ccsp");

export default function CcspLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ccsp" className="flex-1 flex flex-col">{children}</div>;
}
