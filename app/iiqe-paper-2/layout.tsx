import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("hkiiqe2");

export default function IiqePaper2Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="hkiiqe2" className="flex-1 flex flex-col">{children}</div>;
}
