import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("mtlptv");

export default function MaltaLptvLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="mtlptv" className="flex-1 flex flex-col">{children}</div>;
}
