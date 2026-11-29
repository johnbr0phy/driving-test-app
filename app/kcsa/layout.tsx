import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("kcsa");

export default function KcsaLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="kcsa" className="flex-1 flex flex-col">{children}</div>;
}
