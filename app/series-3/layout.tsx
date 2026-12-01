import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("series3");

export default function Series3Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="series3" className="flex-1 flex flex-col">{children}</div>;
}
