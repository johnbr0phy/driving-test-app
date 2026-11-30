import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("tsc");

export default function TscLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="tsc" className="flex-1 flex flex-col">{children}</div>;
}
