import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("mpre");

export default function MpreLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="mpre" className="flex-1 flex flex-col">{children}</div>;
}
