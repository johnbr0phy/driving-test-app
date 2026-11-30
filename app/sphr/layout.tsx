import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("sphr");

export default function SphrLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="sphr" className="flex-1 flex flex-col">{children}</div>;
}
