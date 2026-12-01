import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nscacscs");

export default function NscacscsLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nscacscs" className="flex-1 flex flex-col">{children}</div>;
}
