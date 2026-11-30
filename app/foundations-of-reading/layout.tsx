import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("foundreading");

export default function FoundreadingLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="foundreading" className="flex-1 flex flex-col">{children}</div>;
}
