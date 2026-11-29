import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("genaileader");

export default function GenerativeAiLeaderLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="genaileader" className="flex-1 flex flex-col">{children}</div>;
}
