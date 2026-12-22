import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("adjuster");

export default function AdjusterLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="adjuster" className="flex-1 flex flex-col">{children}</div>;
}
