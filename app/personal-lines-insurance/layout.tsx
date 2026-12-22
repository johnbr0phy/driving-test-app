import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("personallines");

export default function PersonalLinesLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="personallines" className="flex-1 flex flex-col">{children}</div>;
}
